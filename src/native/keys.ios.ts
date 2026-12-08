// NFC on iPhone, through react-native-nfc-manager (TECH_STACK). Reads a drop's factory chip UID
// with NFCTagReaderSession (ISO 14443, the TAG format only: nothing is written on keys).
import Constants from 'expo-constants';
import NfcManager, { NfcTech } from 'react-native-nfc-manager';

import { createKeyring, type Keyring } from '@/keys/keyring';
import { appKeyList } from '@/keys/list';
import { openStore } from '@/store/open';

import { hashUid } from './keyHash';
import type { Auth, KeyChangeResult, PairedKey, ScannedKey, ScanPurpose, ScanResult } from './keys.types';

export type { Auth, KeyChangeError, KeyChangeResult, KeyKind, PairedKey, ScannedKey, ScanPurpose, ScanResult } from './keys.types';

const SHEET_TEXT = 'Đặt giọt nước sát mép trên iPhone';
const isDevelopmentBuild = Constants.expoConfig?.extra?.variant === 'development';

let started = false;
let keyring: Promise<Keyring> | null = null;

function ring(): Promise<Keyring> {
  keyring ??= openStore().then((store) => createKeyring(store, appKeyList()));
  return keyring;
}

/** One read: the raw UID stays inside this file unless this is a development build. */
async function readUid(): Promise<string | 'cancelled' | 'read-failed'> {
  try {
    if (!started) {
      await NfcManager.start();
      started = true;
    }
    await NfcManager.requestTechnology(NfcTech.MifareIOS, { alertMessage: SHEET_TEXT });
    const tag = await NfcManager.getTag();
    if (!tag?.id) return 'read-failed';
    await NfcManager.setAlertMessageIOS('Đã đọc');
    return tag.id;
  } catch {
    // The user closed the sheet, or iOS ended the session (timeout, a second tag).
    return 'cancelled';
  } finally {
    NfcManager.cancelTechnologyRequest().catch(() => {});
  }
}

/** One scan: the chip's hash, checked against Lắng's list and then the keys on this phone. */
export async function scan(purpose: ScanPurpose): Promise<ScanResult> {
  const uid = await readUid();
  if (uid === 'cancelled' || uid === 'read-failed') return { status: uid };
  const hash = await hashUid(uid).catch(() => null); // not a chip UID at all
  return (await ring()).classify(hash, purpose);
}

/** The keys on this phone, for Cài đặt › Chìa Lắng. */
export async function list(): Promise<PairedKey[]> {
  return (await openStore()).keys();
}

export async function pair(key: ScannedKey, auth?: Auth): Promise<KeyChangeResult> {
  return (await ring()).pair(key, auth);
}

export async function remove(id: number, auth?: Auth): Promise<KeyChangeResult> {
  return (await ring()).remove(id, auth);
}

export async function readChipDev(): Promise<{ uid: string; hash: string } | null> {
  if (!isDevelopmentBuild) return null;
  const uid = await readUid();
  if (uid === 'cancelled' || uid === 'read-failed') return null;
  return { uid: uid.toUpperCase(), hash: await hashUid(uid) };
}

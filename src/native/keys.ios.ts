// NFC on iPhone, through react-native-nfc-manager (TECH_STACK). Reads a drop's factory chip UID
// with NFCTagReaderSession (ISO 14443, the TAG format only: nothing is written on keys).
import Constants from 'expo-constants';
import NfcManager, { NfcTech } from 'react-native-nfc-manager';

import { hashUid } from './keyHash';
import type { KeyChangeResult, ScannedKey, ScanPurpose, ScanResult } from './keys.types';

export type { KeyChangeError, KeyChangeResult, KeyKind, ScannedKey, ScanPurpose, ScanResult } from './keys.types';

const SHEET_TEXT = 'Đặt giọt nước sát mép trên iPhone';
const isDevelopmentBuild = Constants.expoConfig?.extra?.variant === 'development';

let started = false;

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

/** Step 2 gives the chip's hash; step 4 checks it against the key list and the paired keys. */
export async function scan(_purpose: ScanPurpose): Promise<ScanResult> {
  const uid = await readUid();
  if (uid === 'cancelled' || uid === 'read-failed') return { status: uid };
  try {
    const key: ScannedKey = { hash: await hashUid(uid), kind: 'drop' };
    return { status: 'not-paired', key };
  } catch {
    return { status: 'not-lang' };
  }
}

export async function pair(_key: ScannedKey): Promise<KeyChangeResult> {
  return { ok: false, error: 'blocked' };
}

export async function remove(_id: number): Promise<KeyChangeResult> {
  return { ok: false, error: 'blocked' };
}

export async function readChipDev(): Promise<{ uid: string; hash: string } | null> {
  if (!isDevelopmentBuild) return null;
  const uid = await readUid();
  if (uid === 'cancelled' || uid === 'read-failed') return null;
  return { uid: uid.toUpperCase(), hash: await hashUid(uid) };
}

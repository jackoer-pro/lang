# Only Lắng keys pair

The app pairs a key only if its factory chip ID is on a list of Lắng keys shipped in the app. We read every drop's ID during the packing read test (drops are the only keys since grill Q64) and add each batch in an app update before it ships, so stickers, bus cards and other NFC tags are refused ("Đây không phải chìa Lắng"). Nothing is written on the keys and there is no server.

## Considered Options
- **Any NFC tag pairs** (the v1 plan until 2026-12-05): no supply-chain step, but a 5k sticker replaces the box and App Review needs no key. The user: "prevent any tag to access it".
- **A secret written on each key** (signed NDEF record or NTAG password): survives a new batch without an app update, but it is the "security tag" pattern in Brick's US 12,317,086 and adds a write step per key.
- **Online check against our server:** a new batch needs no app update, but it needs a server and the internet at the moment you unlock.

## Consequences
- Each batch needs an app update that is live before its boxes ship; a buyer on an old version sees the hint to update.
- The 12 test coins sit on a development-only list.
- A clone chip with a writable ID can still copy one key (Brick has the same limit); the registered word mark is the tool against copies.
- App Review has no key: we send a video and offer to mail a set.
- Checking an ID against a list is closer to Brick's claim wording than "any tag", so ask the US attorney before any US sale ([patents and IP](../research/patents-and-ip.md)).
- The list holds hashed IDs, so the app doesn't carry raw chip IDs. The list format is fixed in `BACKEND_STRUCTURE.md`.

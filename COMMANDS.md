# 📋 Panduan Perintah — P-Mobile Pertemuan 15

## STEP 1 — Jalankan Project
```
npm install
npx expo start
```
Scan QR Code dengan aplikasi Expo Go di HP.

---

## STEP 2 — EAS Build (Buat file APK/IPA)
```
npm install -g eas-cli
eas login
eas build:configure
eas build --platform android --profile preview
```

---

## STEP 3 — OTA Update (Kirim patch langsung ke user)
```
eas update --branch production --message "Fix bug login"
eas update --branch staging --message "Testing fitur baru"
```

---

## STEP 4 — Prebuild (Generate folder native)
```
npx expo prebuild
npx expo prebuild --clean
```

---

## Siklus Deployment
Code → Build → Ship → Monitor → Fix → Repeat ✅

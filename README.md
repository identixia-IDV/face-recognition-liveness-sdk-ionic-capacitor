# Face SDK Ionic Capacitor demo (Android + iOS only)

Published Capacitor binder:

```json
"@identixia/facesdk-capacitor": "github:identixia-IDV/facesdk-ionic-capacitor#v1.3.0-beta.7"
```

Native hosts are committed under `android/` and `ios/`.

## Prerequisites

| Platform | Requirements |
| --- | --- |
| Both | Node 18+ |
| Android | Android Studio / SDK, JDK 17, `minSdk 24`, `gpr.user` / `gpr.key` |
| iOS | **macOS** + Xcode 15+, CocoaPods, **physical arm64**, iOS 15+ |

### GitHub Packages (Android)

```properties
# ~/.gradle/gradle.properties
gpr.user=YOUR_GITHUB_USER
gpr.key=ghp_…   # read:packages
```

### License

Uses the same ids and evaluation keys as the native demos:

- Android application id: `com.identixia.facefullsdk`
- iOS bundle id: `com.identixia.facefullsdk.app`

Keys are in `src/data/demoLicense.ts` (override in **Settings** if needed).

## Install + sync

```bash
cd face-recognition-liveness-sdk-ionic-capacitor
npm install
npm run sync
```

## Run — Android

```bash
# If another demo with the same applicationId is installed:
adb uninstall com.identixia.facefullsdk

npm run android
# or:
npx cap run android
# or CLI:
cd android && ./gradlew :app:installDebug
```

## Run — iOS (Mac only)

```bash
npm run ios
# In Xcode: SPM facesdk-ios @ 1.3.0 → IdentixiaFaceEngine, physical arm64 device
```

## Notes

- `npm run dev` is Vite UI only — Face SDK needs the native host.

# Face SDK Ionic Capacitor demo (Android + iOS only)

Deployable demo using the published Capacitor binder (no local `New_SDKs` path).

```json
"@identixia/facesdk-capacitor": "github:identixia-IDV/facesdk-ionic-capacitor#v1.3.0-beta.4"
```

Native hosts live in committed `android/` and `ios/` folders. There is no web-only deploy target for Face SDK.

## Prerequisites

| Platform | Requirements |
| --- | --- |
| Both | Node 18+ |
| Android | Android Studio, JDK 17, `minSdk 24`, `gpr.user` / `gpr.key` |
| iOS | macOS + Xcode 15+, CocoaPods, **physical arm64**, iOS 15+ |

### GitHub Packages (Android)

```properties
# ~/.gradle/gradle.properties
gpr.user=YOUR_GITHUB_USER
gpr.key=ghp_…   # read:packages
```

### License

Open **Settings** in the app, paste a license for `com.identixia.facesdk.demo`, or email the machine code to [contact@identixia.com](mailto:contact@identixia.com).

## Install + sync

```bash
cd face-recognition-liveness-sdk-ionic-capacitor
npm install
npm run sync          # vite build → dist, then cap sync into android/ + ios/
```

## Run — Android

```bash
npm run sync
npx cap open android
# In Android Studio: select a device/emulator (API 24+) → Run
```

Or from the CLI (device connected):

```bash
npx cap run android
```

## Run — iOS

On a Mac:

```bash
npm run sync
npx cap open ios
```

In Xcode:

1. Add SPM package `https://github.com/identixia-IDV/facesdk-ios.git` **1.3.0** → product **IdentixiaFaceEngine** on the **App** target (if not already linked via the plugin).
2. Select a **physical arm64** device and Run.

```bash
npx cap run ios --target <device-udid>
```

## Notes

- Camera / photo-library usage strings and Android permissions are set for `@capacitor/camera`.
- `npm run dev` is Vite-only for UI iteration; Face SDK native APIs require the Android or iOS host.

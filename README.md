# GTA San Miami — Android prototype starter

An original, low-poly Miami-inspired 3D city prototype. It is not an official GTA product and uses no GTA characters, maps, music, logos or other proprietary assets.

## Current playable slice
- Small procedural city block, coastal strip and palm trees
- Third-person on-foot movement
- Follow camera
- Enter/exit one simple car and drive it
- Pink destination marker and mission-complete state
- Touch joystick, jump and action buttons
- Keyboard fallback for desktop preview

## Build in a browser
Requires Node.js 22+.
```bash
npm install
npm run dev
```
Open the local URL shown by Vite.

## Build Android APK using GitHub Actions
1. Upload all files in this project and commit them to the `main` branch.
2. Open the repository's **Actions** tab.
3. Run **Build Android APK** (or push a commit; the workflow also runs on push).
4. Download the `GTA-San-Miami-debug-apk` artifact from the completed workflow.
5. Install the APK on your Android phone. Android may ask you to allow installs from that source.

This workflow creates a **debug APK** for testing, not a Play Store release. A signed release APK/AAB needs a signing key and separate release configuration.

## Phone-only editing
You can edit the source files in a mobile code editor and push them to GitHub. GitHub Actions performs the Android build in the cloud; no Godot or Android Studio is required on the phone.

## Important limits
This is a first vertical slice, not a full open-world game. The city uses procedural placeholder geometry. Vehicle physics, collision, missions, saving, traffic, pedestrians, audio and production art are not implemented yet. The prototype has not been tested on the target phone or packaged into an APK in this workspace.

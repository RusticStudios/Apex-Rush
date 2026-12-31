# Apex Rush

A 3D racing game for Android (landscape): a 60-event story in 6 chapters, 9 career races, 12 cars, rival bots, crashes and fire,
garage upgrades, records, 7-day daily rewards, settings, notifications, 5 music tracks and car sounds.

## Build the APK on GitHub (works from a phone)

### Way 1: upload the zip
1. Create a new repository.
2. Add file > Upload files > choose `ApexRush.zip` > Commit.
3. Add file > Create new file. Type the name exactly: `.github/workflows/build.yml`
   Paste the contents of `build.yml` > Commit.
4. Open **Actions**, wait for **Build APK** to finish (green tick).
5. Open that run, download **ApexRush-apk** under Artifacts, unzip it and install the APK.

GitHub cannot see a workflow that is inside a zip, which is why step 3 is needed.

### Way 2: upload the extracted files
Extract the zip and upload everything, **including the hidden `.github` folder**.
The build starts by itself. Then follow steps 4 and 5.

## Install
Open the APK and allow "Install unknown apps". Needs Android 7 or newer.

## Frame rate and quality
Settings > Graphics. A phone shows 90 or 120 fps only if its screen supports it and the graphics chip
keeps up. If it lags, choose Quality: Low, or Frame rate: 60.

## Signing key
`app/signing/apexrush.keystore` (password `apexrush`) is for installing the game yourself.
It is not private. For Google Play, create your own key and keep it secret.

## Changing the game
| What | Where |
| --- | --- |
| Pages and buttons | `web/src/index.html`, `ui.js`, `styles.css` |
| Music and sounds | `web/src/audio.js` |
| Cars | `web/src/designs.js` |
| Career races | `web/src/levels.js` |
| Story chapters, events and dialogue | `web/src/story.js` |
| Car body builder and paint | `web/src/carlib.js` (from the 3d-car-builder skill) |
| Notification texts and times | `ReminderReceiver.java` |
| Logo and icon | `tools/make_logo.py` (copies in `branding/`) |

    npm install
    npm run models   # after changing car shapes
    npm run build    # puts the game in app/src/main/assets/www

The GitHub build packages what is in `assets/www`, so run `npm run build` before uploading code changes.

## Credits

See [CREDITS.md](CREDITS.md). The car model and two textures need attribution (CC BY 4.0).

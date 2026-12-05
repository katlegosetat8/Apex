# Apex Links website (Matsane project)

Files: `index.html` (public site), `admin.html` (admin only), `css/style.css`, `js/config.js` (your Firebase keys), `js/site.js`, `js/admin.js`, `firestore.rules`. Put `logo.png` in this folder.

## Firebase setup (free Spark plan)
1. Go to console.firebase.google.com, click **Add project**, name it, finish.
2. **Build > Authentication > Get started > Sign-in method > Email/Password > Enable > Save.**
3. **Project settings (gear) > Your apps > Web (</>)**, register an app, then copy `apiKey`, `authDomain`, `projectId`, `appId` into `js/config.js`.
4. **Build > Firestore Database > Create database**, pick a region (e.g. europe-west or the nearest), start in **production mode**.
5. **Firestore > Rules**, replace everything with the contents of `firestore.rules`, click **Publish**.
6. **Authentication > Users > Add user**: your real email and a strong password. Copy the **User UID**.
7. **Firestore > Start collection** named `admins`, Document ID = the UID you copied, add one field `ok` (boolean) = true. Only people with such a record are admins; to remove an admin, delete the record.
8. **Authentication > Settings > Authorized domains**: add your site's domain after hosting it.
9. Host the folder (Firebase Hosting, Netlify or GitHub Pages). Open `/admin.html` and log in. Open **Landing page** and press **Publish changes** once to create the live settings.

## Publish (easiest: Netlify)
1. Put `logo.png` in this folder (next to index.html).
2. Go to app.netlify.com/drop and drag this whole folder in. You get a web address.
3. Firebase > Authentication > Settings > Authorized domains > add that address (without https://).
4. Open `yourAddress/admin.html`, log in, open **Landing page**, press **Publish changes** once.

## If admin login fails
- The admin must exist under **Authentication > Users** (a record in Firestore is NOT a login).
- **Authentication > Sign-in method > Email/Password** must be Enabled.
- Firestore `admins` collection: Document ID = that user's UID exactly, field `ok` = true.
- Use **Forgot password** on the admin page (needs a real email address).
- Keep the folder structure: `css/` and `js/` folders must stay as they are.

## Notes
- Documents stay on WhatsApp. In each application, tick what you have received; customers see it.
- Customers sign up with a cell number (stored as a fake email) so they cannot reset passwords; ask them to message you if they forget.
- Free plan has no automatic backups: use the CSV exports regularly.
- Not legal advice: confirm NCR registration, disclosure and POPIA wording with a professional before going live.

Birthday letters for Miss Yoyo
==============================
index.html  -> the page you send to the students (they write, choose an envelope, add a photo)
gift.html   -> the page you send to Miss Yoyo at the end (window -> music -> gifts -> letters)
fonts.html  -> open it to choose the letter font, then write its name in config.js
config.js   -> the name, the font, YOUR special letter, and your Firebase settings
store.js    -> saving/loading (don't change)
music.mp3   -> the birthday music
img/        -> your designs (window, envelopes, letter)

1) Firebase: open your Firebase project (same one as your teacher app is fine)
   - Project settings > Your apps > copy the firebaseConfig values into config.js
   - Firestore Database > Rules: add this block INSIDE "match /databases/{database}/documents { ... }"
     (keep your existing rules as they are):

    match /yoyo_wishes/{id} {
      allow read: if true;
      allow create: if request.resource.data.name is string
                    && request.resource.data.name.size() > 0
                    && request.resource.data.name.size() <= 40
                    && request.resource.data.message is string
                    && request.resource.data.message.size() > 0
                    && request.resource.data.message.size() <= 600
                    && (!('photo' in request.resource.data)
                        || (request.resource.data.photo is string
                            && request.resource.data.photo.size() < 750000));
      allow update, delete: if false;
    }

   Then press Publish.

2) GitHub: make a new repository (e.g. yoyo-birthday), upload ALL the files and the img folder,
   Settings > Pages > Branch: main > Save.

3) Students link:  https://YOUR-USERNAME.github.io/yoyo-birthday/
   Miss Yoyo link: https://YOUR-USERNAME.github.io/yoyo-birthday/gift.html
   (don't send gift.html to the students)

To remove a message: Firebase > Firestore Database > yoyo_wishes > open it > Delete document.

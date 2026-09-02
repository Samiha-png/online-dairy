# Deploying the Firebase-first rebuild

This package rebuilds the web/PWA diary from a single shared Firestore
document with a fake "identity" switch into a real multi-user Firebase app.
Follow these steps in order — most of them are one-time setup in the
Firebase Console for project **our-little-space-6f128**.

## 1. Enable Email/Password sign-in
Firebase Console → Build → Authentication → Sign-in method → enable
**Email/Password**. (Nothing else to configure.)

## 2. Deploy Firestore security rules
Firebase Console → Build → Firestore Database → Rules → paste the contents
of `firestore.rules` from this package → Publish.

If you have the Firebase CLI installed instead:
```
firebase deploy --only firestore:rules
```

## 3. Deploy Storage security rules
Firebase Console → Build → Storage → Rules → paste the contents of
`storage.rules` → Publish. If Storage isn't enabled yet on this project,
enable it first (Build → Storage → Get started).
```
firebase deploy --only storage
```

## 4. Firestore index for Weekly Progress / mood history
The first time anyone opens the **Week** tab or **Our Corner**, Firestore
will need a composite index for the `progress` collection group
(`spaceId` + `uid` + `date`). If it isn't already there, opening those
views once while signed in will throw a console error containing a direct
"Create index" link — click it, then Save. (Alternatively, add it manually
under Firestore → Indexes → Composite, collection group `progress`, fields
`spaceId` Asc, `uid` Asc, `date` Asc/Asc.)

## 5. Deploy the site
Upload this whole folder to Vercel (or wherever you currently host it) the
same way you did before — it's still a static site, no build step.

## 6. First real accounts
1. Open the deployed site. You'll land on a **Sign up** screen (toggle from
   "Log in" if it defaults to login).
2. Create your account (name, email, password).
3. You'll land on "Let's set up your shared Space" — create the Space and
   name it.
4. Go to Settings → **Our Space** → invite your partner by their email.
5. Your partner signs up with their own email, and will see your invite
   waiting for them on the Space-setup screen — they tap **Join**.
6. As the Space owner, if you had real data under the old `coupleData/shared`
   document, go to Settings → **Import our old data** (only shown once,
   before it's been run) to bring tasks/routines/habits/memories/notes/
   goals/daily-connection history into the new Space.

## What changed, in one paragraph
Every screen now reads and writes Firestore directly through
`onSnapshot` listeners — there is no "save to localStorage, mirror to
Firestore" step anymore. `localStorage` is only used for device-only UI
preferences (theme, sound, animation, reminder times) — never for tasks,
routines, habits, goals, memories, notes, or daily connection. Task/
routine/habit completion for "today" lives in
`spaces/{spaceId}/days/{date}/progress/{uid}` — a fresh document per
person per day, so nothing is destructively reset at midnight and history
is simply always there.

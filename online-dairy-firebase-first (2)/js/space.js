/* =========================================================================
   SPACE — resolves the authenticated user's current Space and handles
   invite-by-email joining. No default_space_id, no hardcoded identity.
   ========================================================================= */
import { db } from "./firebase-init.js";
import {
  doc, getDoc, setDoc, updateDoc, onSnapshot,
  collection, query, where, addDoc, runTransaction,
  serverTimestamp, arrayUnion
} from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";

/** Resolve the Space a user belongs to (or null). Reads users/{uid}.spaceId — never a global default. */
export async function resolveUserSpaceId(uid) {
  const userSnap = await getDoc(doc(db, "users", uid));
  if (!userSnap.exists()) return null;
  return userSnap.data().spaceId || null;
}

export async function createSpace(uid, email, displayName, spaceName) {
  const spaceRef = doc(collection(db, "spaces"));
  await setDoc(spaceRef, {
    name: spaceName || "Our Space",
    memberUids: [uid],
    members: {
      [uid]: { displayName, email: email.toLowerCase(), joinedAt: Date.now() }
    },
    legacyMigrated: false,
    createdBy: uid,
    createdAt: serverTimestamp()
  });
  // The user profile may be missing for older accounts. merge=true creates it safely.
  await setDoc(doc(db, "users", uid), {
    uid,
    email: (email || "").trim().toLowerCase(),
    displayName: displayName || (email || "").split("@")[0] || "You",
    spaceId: spaceRef.id,
    updatedAt: serverTimestamp()
  }, { merge: true });
  return spaceRef.id;
}

export function listenToSpace(spaceId, callback) {
  return onSnapshot(
    doc(db, "spaces", spaceId),
    (snap) => callback(snap.exists() ? { id: snap.id, ...snap.data() } : null),
    (error) => {
      console.error("[Firebase listener] space", error);
      window.dispatchEvent(new CustomEvent("firebase-listener-error", { detail: { label: "space", error } }));
    }
  );
}

export async function sendInvite(spaceId, spaceName, byUid, byName, invitedEmail) {
  invitedEmail = invitedEmail.trim().toLowerCase();
  const inviteRef = await addDoc(collection(db, "invites"), {
    spaceId, spaceName,
    invitedByUid: byUid,
    invitedByName: byName,
    invitedEmail,
    status: "pending",
    createdAt: serverTimestamp()
  });
  return inviteRef.id;
}

/** Invites addressed to this signed-in user's email that are still pending. */
export function listenToMyInvites(email, callback) {
  const q = query(
    collection(db, "invites"),
    where("invitedEmail", "==", email.toLowerCase()),
    where("status", "==", "pending")
  );
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  }, (error) => {
    console.error("[Firebase listener] my invites", error);
  });
}

export async function acceptInvite(inviteId, uid, email, displayName) {
  await runTransaction(db, async (tx) => {
    const inviteRef = doc(db, "invites", inviteId);
    const inviteSnap = await tx.get(inviteRef);
    if (!inviteSnap.exists()) throw new Error("This invite no longer exists.");
    const invite = inviteSnap.data();
    if (invite.status !== "pending") throw new Error("This invite was already used.");
    if (invite.invitedEmail !== email.toLowerCase()) throw new Error("This invite isn't for your account.");

    const spaceRef = doc(db, "spaces", invite.spaceId);
    const spaceSnap = await tx.get(spaceRef);
    if (!spaceSnap.exists()) throw new Error("That Space no longer exists.");

    const userRef = doc(db, "users", uid);

    tx.update(spaceRef, {
      memberUids: arrayUnion(uid),
      [`members.${uid}`]: { displayName, email: email.toLowerCase(), joinedAt: Date.now() },
      lastInviteId: inviteId
    });
    tx.update(inviteRef, { status: "accepted", acceptedAt: Date.now() });
    tx.set(userRef, {
    uid,
    email: (email || "").trim().toLowerCase(),
    displayName: displayName || (email || "").split("@")[0] || "You",
    spaceId: invite.spaceId,
    updatedAt: serverTimestamp()
  }, { merge: true });
  });
}

export async function cancelInvite(inviteId) {
  const { deleteDoc } = await import("https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js");
  await deleteDoc(doc(db, "invites", inviteId));
}

export function listenToMySentInvites(spaceId, byUid, callback) {
  const q = query(
    collection(db, "invites"),
    where("spaceId", "==", spaceId),
    where("invitedByUid", "==", byUid),
    where("status", "==", "pending")
  );
  return onSnapshot(q, (snap) => callback(snap.docs.map((d) => ({ id: d.id, ...d.data() }))), (error) => {
    console.error("[Firebase listener] sent invites", error);
  });
}

/** Other member(s) of the space, excluding me — for display names/greetings. */
export function otherMembers(space, myUid) {
  if (!space || !space.members) return [];
  return Object.entries(space.members)
    .filter(([uid]) => uid !== myUid)
    .map(([uid, m]) => ({ uid, ...m }));
}

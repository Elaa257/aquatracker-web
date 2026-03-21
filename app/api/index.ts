// "use server" is required here so that process.env.USE_FAKE_API is evaluated
// on the server. Without it, client components would see undefined for this
// env var (Next.js only exposes NEXT_PUBLIC_* vars to the client bundle).
"use server";

import * as FakeApi from "./FakeApi";
import * as Api from "./api";

const impl = process.env.USE_FAKE_API === "true" ? FakeApi : Api;

export const getCurrentUserProfile = impl.getCurrentUserProfile;
export const uploadProfileImage = impl.uploadProfileImage;
export const updateProfile = impl.updateProfile;
export const deleteProfile = impl.deleteProfile;
export const createChild = impl.createChild;
export const getGroups = impl.getGroups;
export const joinGroup = impl.joinGroup;
export const leaveGroup = impl.leaveGroup;

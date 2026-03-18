import * as FakeApi from "./FakeApi";
import * as Api from "./api";

const impl = process.env.USE_FAKE_API === "true" ? FakeApi : Api;

export const getCurrentUserProfile = impl.getCurrentUserProfile;
export const uploadProfileImage = impl.uploadProfileImage;
export const updateProfile = impl.updateProfile;
export const deleteProfile = impl.deleteProfile;

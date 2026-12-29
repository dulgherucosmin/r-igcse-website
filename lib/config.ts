export const API_KEY = process.env.GOOGLE_DRIVE_API_KEY;
export const ROOT_FOLDER_ID =
  process.env.GOOGLE_DRIVE_ROOT_FOLDER_ID ??
  "1cZT4w7J5DOuKR06-2GW7NDPx2UZHF9d2";
export const RESOURCE_BANK_ROOT_FOLDER_ID =
  "1D_1ZMstWQNfaNArw4KgpqqtamdDzEdrF";
export const SITE_URL = (
  process.env.SITE_URL ?? "https://rigcse-dev.vercel.app"
).replace(/\/$/, "");

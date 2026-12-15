import { google } from "googleapis";

// Reads Public_View!A2:B8 (key/value rows) and returns an object like
// { farm_name, eggs_available, trays_available, rate_per_egg, rate_per_tray, stock_status, last_updated }
export async function getPublicView() {
  const auth = new google.auth.JWT({
    email: process.env.GOOGLE_CLIENT_EMAIL,
    // Vercel stores newlines in the key as the two characters \n, so convert them back
    key: (process.env.GOOGLE_PRIVATE_KEY || "").replace(/\\n/g, "\n"),
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
  });

  const sheets = google.sheets({ version: "v4", auth });
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: process.env.SHEET_ID,
    range: "Public_View!A2:B8",
    valueRenderOption: "FORMATTED_VALUE",
  });

  const data = {};
  for (const [key, value] of res.data.values || []) {
    data[key] = value;
  }
  return data;
}

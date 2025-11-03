const SHEET_ID = "13y9j1nKAniUVCbQjZbLh4xRb-Auxm4NYp0uzqwJ0rmw";
export async function updatePaymentStatus(email, status) {
  const auth = new google.auth.GoogleAuth({
    keyFile: "credentials.json",
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const sheets = google.sheets({ version: "v4", auth });
  const spreadsheetId = "13y9j1nKAniUVCbQjZbLh4xRb-Auxm4NYp0uzqwJ0rmw";
  const range = "Registrations!A2:F"; // adjust if needed

  const getRows = await sheets.spreadsheets.values.get({ spreadsheetId, range });
  const rows = getRows.data.values;

  // find user by email
  const rowIndex = rows.findIndex((r) => r[1]?.toLowerCase() === email.toLowerCase());
  if (rowIndex === -1) return;

  const updateRange = `Registrations!F${rowIndex + 2}`; // assuming "Status" is column F
  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range: updateRange,
    valueInputOption: "USER_ENTERED",
    requestBody: { values: [[status]] },
  });

  console.log(`✅ Payment status updated in sheet for ${email}: ${status}`);
}

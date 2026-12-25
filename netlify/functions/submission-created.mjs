/**
 * Runs automatically after every verified Netlify Forms submission
 * (Netlify calls a function with this exact name; spam is filtered out first).
 *
 * Forwards /enquiry submissions to the Google Apps Script web app that adds
 * them to the "Portfolio enquiries" sheet. Calling it from here, rather than
 * from a Netlify outgoing webhook, keeps the ?token= in the URL and follows
 * Google's redirect properly.
 *
 * Needs one environment variable in Netlify (Functions scope):
 *   SHEET_WEBHOOK_URL = https://script.google.com/macros/s/…/exec?token=…
 *
 * It always answers 200 so the submission itself is never affected; any
 * problem is written to the function log (Netlify → Logs → Functions).
 */
export const handler = async (event) => {
  const url = process.env.SHEET_WEBHOOK_URL;
  if (!url) {
    console.error('SHEET_WEBHOOK_URL is not set, so the enquiry was not sent to the sheet.');
    return { statusCode: 200, body: 'skipped' };
  }

  let payload;
  try {
    payload = JSON.parse(event.body).payload;
  } catch {
    console.error('Could not read the submission.');
    return { statusCode: 200, body: 'skipped' };
  }

  if (payload?.form_name !== 'enquiry') return { statusCode: 200, body: 'ignored' };

  const reference = payload.data?.reference_id ?? 'no reference';
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ form_name: payload.form_name, created_at: payload.created_at, data: payload.data }),
      redirect: 'follow', // Google answers with a redirect to the result
      signal: AbortSignal.timeout(8000),
    });
    const text = await res.text();
    const ok = res.ok && /"ok":\s*true/.test(text);
    (ok ? console.log : console.error)(`Sheet ${ok ? 'updated' : 'NOT updated'} for ${reference}: HTTP ${res.status} ${text.slice(0, 300)}`);
  } catch (err) {
    console.error(`Sheet request failed for ${reference}: ${err}`);
  }

  return { statusCode: 200, body: 'ok' };
};

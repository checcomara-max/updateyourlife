// Lettura della web app Apps Script.
// Il POST risponde 302 verso script.googleusercontent.com/macros/echo.
// L'echo è un GET: non riesegue doPost. Se doPost è lento (MailApp, lock),
// il primo GET può essere 502 anche se l'email è già partita. Si rilegge solo l'echo.
export const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwrSn79Vrv8rxL6Mw1aymgo4FUdsRxyuYzhfdZCTSzqIRY1RSW7yM-wjaGW0KveCFRI/exec';

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function readJson(response) {
  const text = await response.text();
  const result = JSON.parse(text);
  return { uncertain: false, success: !!(result && result.success === true) };
}

export async function postScript(payload) {
  const posted = await fetch(SCRIPT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
    body: JSON.stringify(payload),
    redirect: 'manual',
    signal: AbortSignal.timeout(8000)
  });
  const location = posted.headers.get('location');
  if (!location) {
    if (!posted.ok) return { uncertain: true, success: false };
    try { return await readJson(posted); } catch (_) { return { uncertain: true, success: false }; }
  }
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt) await wait(600);
    let echo;
    try {
      echo = await fetch(location, {
        method: 'GET',
        redirect: 'follow',
        signal: AbortSignal.timeout(8000)
      });
    } catch (_) {
      continue;
    }
    if (echo.status >= 500) continue;
    if (!echo.ok) return { uncertain: true, success: false };
    try { return await readJson(echo); } catch (_) { return { uncertain: true, success: false }; }
  }
  return { uncertain: true, success: false };
}

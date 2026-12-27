const failed = () => null;

// Stops the download as soon as the server has answered
async function request(url, options) {
  const controller = new AbortController();
  const response = await fetch(url, {
    cache: 'no-store',
    signal: controller.signal,
    ...options,
  }).catch(failed);
  controller.abort();
  return response;
}

// Can our code read a mold, or only open it in a new tab?
export default async function checkAccess(url) {
  const response = await request(url);
  if (response) {
    return response.ok
      ? { ok: true, text: 'Yes, FSH can read the molds.' }
      : { text: `Not sure, the server replied with ${response.status}.` };
  }
  // The browser doesn't say why it failed. This kind of request is always
  // allowed, but the reply can't be read.
  return (await request(url, { mode: 'no-cors' }))
    ? { text: 'No, the server sends no CORS header for this site.' }
    : { text: "Not sure, the server can't be reached." };
}

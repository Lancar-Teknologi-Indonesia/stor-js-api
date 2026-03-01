/**
 * Stor Files API Client — shared helper for all examples
 */

const API_URL = process.env.STOR_API_URL || "https://api.stor.co.id";
const API_KEY = process.env.STOR_API_KEY || "";

if (!API_KEY) {
  console.error("Set STOR_API_KEY env var (e.g. sk_your-api-key)");
  process.exit(1);
}

/**
 * Make an authenticated API request
 * @param {string} path - API path (e.g. /v1/user)
 * @param {object} options - fetch options
 * @returns {Promise<object>} JSON response
 */
export async function api(path, options = {}) {
  const url = `${API_URL}${path}`;
  const resp = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!resp.ok) {
    const text = await resp.text();
    throw new Error(`${resp.status} ${resp.statusText}: ${text}`);
  }

  const contentType = resp.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    return resp.json();
  }
  return resp.text();
}

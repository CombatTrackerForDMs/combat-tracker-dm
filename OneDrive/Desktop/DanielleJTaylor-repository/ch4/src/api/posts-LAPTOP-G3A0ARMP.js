/* // ch4/src/api/posts.js
const BASE = import.meta.env.VITE_BACKEND_URL || "http://localhost:3001/api/v1";

export async function getPosts(query = {}) {
  const qs = new URLSearchParams(query).toString();
  const url = `${BASE}/posts${qs ? `?${qs}` : ""}`;
  const r = await fetch(url);
  if (!r.ok) throw new Error(`GET ${url} -> ${r.status}`);
  return r.json();
} */


// This is an improved version shown in the slide to handle query params correctly
export const getPosts = async (queryParams) => {
  try {
    const url = new URL('posts', import.meta.env.VITE_BACKEND_URL);
    Object.entries(queryParams).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== "") {
        url.searchParams.set(k, v);
      }
    });
    const res = await fetch(url.toString());
    if (!res.ok) throw new Error(`Fetch failed with status ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error('error fetching posts:', err);
  }
};


export const createPost = async (post) => {
  try {
    const url = new URL('posts', import.meta.env.VITE_BACKEND_URL);
    const res = await fetch(url.toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(post),
    });
    if (!res.ok) throw new Error(`Fetch failed with status ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error('error creating posts:', err);
  }
};
import { credentials } from "./client_secret";



// Call this on your redirect page to extract token
export function getAccessTokenFromUrl() {
  const hash = window.location.hash.substring(1); // remove "#"
  const params = new URLSearchParams(hash);
  return params.get("access_token"); // token or null
}
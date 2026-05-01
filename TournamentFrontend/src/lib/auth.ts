import type { User } from "../types/user";

type JwtPayload = {
  "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"?: string;
  "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"?: string;
  "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"?: string;
};

function parseJwt(token?: string): JwtPayload {
  if (!token) {
    throw new Error("Token JWT manquant");
  }

  const parts = token.split(".");
  if (parts.length < 2) {
    throw new Error("Token JWT invalide");
  }

  const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64.padEnd(
    base64.length + ((4 - (base64.length % 4)) % 4),
    "=",
  );
  const json = atob(padded);

  return JSON.parse(json) as JwtPayload;
}

export function userFromAccessToken(token: string): User {
  const payload = parseJwt(token);

  const id =
    payload[
      "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"
    ] ?? "";
  const username =
    payload["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"] ??
    "Utilisateur";
  const role =
    payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"] ??
    "User";

  if (!id) {
    throw new Error("Impossible de lire l'utilisateur depuis le token");
  }

  return { id, username, role };
}

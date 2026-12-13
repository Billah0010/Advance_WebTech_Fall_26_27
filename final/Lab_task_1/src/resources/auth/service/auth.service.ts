import { authSessionSchema, type SignInValues } from "@/lib/auth-schema";

export async function signIn(values: SignInValues) {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.trim().replace(/\/+$/, "");

  if (!baseUrl) {
    throw new Error("API base URL is not configured.");
  }

  const response = await fetch(`${baseUrl}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(values),
  });

  const payload: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const message =
      payload && typeof payload === "object" && "message" in payload
        ? payload.message
        : null;

    throw new Error(
      typeof message === "string"
        ? message
        : "Unable to sign in. Please check your credentials.",
    );
  }

  const parsed = authSessionSchema.safeParse(payload);
  if (!parsed.success) {
    throw new Error("The authentication server returned an invalid response.");
  }

  return parsed.data;
}

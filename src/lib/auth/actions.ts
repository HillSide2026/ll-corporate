"use server"

import { AuthError } from "next-auth"
import { redirect } from "next/navigation"

import { signIn, signOut } from "./auth"
import { isKeycloakConfigured, isPreviewPortalAccessEnabled } from "./config"
import { afterSignInPath } from "./redirects"

export async function signInWithCredentials(formData: FormData) {
  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: afterSignInPath(formData.get("service")),
    })
  } catch (err) {
    if (err instanceof AuthError) {
      redirect("/sign-in?error=CredentialsSignIn")
    }
    throw err
  }
}

export async function signInWithKeycloak() {
  if (!isKeycloakConfigured()) {
    redirect("/sign-in?error=Configuration")
  }

  await signIn("keycloak", { redirectTo: "/auth/after-sign-in" })
}

export async function previewPortalAccess() {
  if (!isPreviewPortalAccessEnabled()) {
    redirect("/sign-in?error=PreviewAccessDisabled")
  }

  redirect("/corporate/preview")
}

/**
 * Signing out lands on the signed-out page of the site the visitor is on (portal or
 * incorporation), not on a fixed address (ML1 2026-12-13).
 */
export async function signOutFromPortal() {
  await signOut({ redirectTo: "/signed-out" })
}

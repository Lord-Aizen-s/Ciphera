"use client"

import { useCallback, useEffect, useState } from "react"
import { listEmailIdentities, type EmailIdentity } from "@/lib/firebase/email-identities"
import { listPasswordMetadata } from "@/lib/firebase/passwords"
import type { PasswordMetadataEntry } from "@/lib/types"
import { useAuth } from "@/components/providers/auth-provider"

function describeLoadFailure(collectionName: string, reason: unknown): string {
  const code = typeof reason === "object" && reason !== null && "code" in reason && typeof reason.code === "string"
    ? reason.code
    : null

  if (code === "permission-denied") {
    return `Firestore denied access to ${collectionName}. Publish the updated firestore.rules in your Firebase project, then reload.`
  }

  return `Could not load ${collectionName}${code ? ` (${code})` : ""}.`
}

export function useVaultData() {
  const { user, key } = useAuth()
  const [passwords, setPasswords] = useState<PasswordMetadataEntry[]>([])
  const [identities, setIdentities] = useState<EmailIdentity[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [revision, setRevision] = useState(0)
  const [loadedUserId, setLoadedUserId] = useState<string | null>(null)
  const [loadedKey, setLoadedKey] = useState<typeof key>(null)

  const reload = useCallback(() => setRevision((value) => value + 1), [])

  useEffect(() => {
    if (!user || !key) {
      setPasswords([])
      setIdentities([])
      setLoadedUserId(null)
      setLoadedKey(null)
      setLoading(false)
      setError(null)
      return
    }

    let active = true
    setPasswords([])
    setIdentities([])
    setLoadedUserId(null)
    setLoadedKey(null)
    setLoading(true)
    setError(null)
    Promise.allSettled([listPasswordMetadata(user.uid, key), listEmailIdentities(user.uid, key)])
      .then(([passwordResult, identityResult]) => {
        if (!active) return

        const failures: string[] = []
        if (passwordResult.status === "fulfilled") {
          setPasswords(passwordResult.value)
        } else {
          failures.push(describeLoadFailure("password records", passwordResult.reason))
        }
        if (identityResult.status === "fulfilled") {
          setIdentities(identityResult.value)
        } else {
          failures.push(describeLoadFailure("email identities", identityResult.reason))
        }

        setError(failures.length ? failures.join(" ") : null)
        setLoadedUserId(user.uid)
        setLoadedKey(key)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [user, key, revision])

  const isCurrentSession = Boolean(user && key && loadedUserId === user.uid && loadedKey === key)

  return {
    passwords: isCurrentSession ? passwords : [],
    identities: isCurrentSession ? identities : [],
    loading: loading || Boolean(user && key && !isCurrentSession),
    error: isCurrentSession && error,
    reload,
  }
}

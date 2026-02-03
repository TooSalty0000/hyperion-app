"use client";

import { useState, useCallback, useEffect } from "react";
import { api } from "@/app/lib/api";
import {
  isPushSupported,
  subscribeToPush,
  subscriptionToJSON,
} from "@/app/lib/push-utils";

export function usePush() {
  const [subscribed, setSubscribed] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);
  const supported = isPushSupported();

  // Check existing subscription on mount
  useEffect(() => {
    if (!supported) {
      setSubscribed(false);
      return;
    }

    async function check() {
      try {
        const reg = await navigator.serviceWorker.ready;
        const sub = await reg.pushManager.getSubscription();
        setSubscribed(sub !== null);
      } catch (err) {
        console.error("Push check failed:", err);
        setSubscribed(false);
      }
    }
    check();
  }, [supported]);

  const subscribe = useCallback(async () => {
    if (!supported) return;
    setLoading(true);
    try {
      // iOS REQUIRES permission request directly in user gesture handler
      // Must be the FIRST await in the click handler
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        setLoading(false);
        return;
      }
      const sub = await subscribeToPush();
      if (!sub) {
        setLoading(false);
        return;
      }
      await api.post("/api/push/subscribe", subscriptionToJSON(sub));
      setSubscribed(true);
    } catch (err) {
      console.error("Push subscribe failed:", err);
    } finally {
      setLoading(false);
    }
  }, [supported]);

  const unsubscribe = useCallback(async () => {
    setLoading(true);
    try {
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.getSubscription();
      if (sub) {
        const json = sub.toJSON();
        await api.post("/api/push/unsubscribe", {
          endpoint: json.endpoint,
          keys: { p256dh: json.keys!.p256dh, auth: json.keys!.auth },
        });
        await sub.unsubscribe();
      }
      setSubscribed(false);
    } catch (err) {
      console.error("Push unsubscribe failed:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  return { supported, subscribed, loading, subscribe, unsubscribe };
}

"use client";

import { useEffect } from "react";
import { onIdTokenChanged } from "firebase/auth";
import { auth } from "@/services/firebase/firebase";
import { removeToken, setToken } from "../../Auth/userCookies";

const AuthListener = () => {
  useEffect(() => {
    const unsubscribe = onIdTokenChanged(auth, async (user) => {
      if (!user) {
        removeToken();
        return;
      }

      const tokenResult = await user.getIdTokenResult();
      const expiryTime = tokenResult?.expirationTime
        ? new Date(tokenResult.expirationTime)
        : new Date(Date.now() + 60 * 60 * 1000);

      const token = await user.getIdToken();
      setToken(token, expiryTime);
    });

    return () => unsubscribe();
  }, []);

  return null;
};

export default AuthListener;

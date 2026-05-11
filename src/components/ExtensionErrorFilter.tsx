"use client";

import { useEffect } from "react";

const isMetaMaskExtensionNoise = (value: unknown): boolean => {
  if (!value) {
    return false;
  }

  const text =
    typeof value === "string"
      ? value
      : value instanceof Error
        ? value.message
        : JSON.stringify(value);

  return (
    text.includes("Failed to connect to MetaMask") ||
    text.includes("chrome-extension://nkbihfbeogaeaoehlefnkodbefgpgknn")
  );
};

export function ExtensionErrorFilter() {
  useEffect(() => {
    const onError = (event: ErrorEvent) => {
      if (
        isMetaMaskExtensionNoise(event.message) ||
        isMetaMaskExtensionNoise(event.filename)
      ) {
        event.preventDefault();
      }
    };

    const onUnhandledRejection = (event: PromiseRejectionEvent) => {
      if (isMetaMaskExtensionNoise(event.reason)) {
        event.preventDefault();
      }
    };

    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onUnhandledRejection);

    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onUnhandledRejection);
    };
  }, []);

  return null;
}

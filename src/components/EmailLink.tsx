"use client";

import React, { useSyncExternalStore } from "react";

const EMAIL_LOCAL = "hello";
const EMAIL_DOMAIN = "webigraph.com";

const subscribeNoop = () => () => {};
const getClientHydrated = () => true;
const getServerHydrated = () => false;

/**
 * Renders Webigraph's official contact email without ever emitting a contiguous
 * `user@domain` or `mailto:` string in SSR HTML or RSC flight payloads, so
 * Cloudflare Email Address Obfuscation never mutates the DOM before hydration.
 */
export function EmailLink({ className = "" }: { className?: string }) {
  const hydrated = useSyncExternalStore(
    subscribeNoop,
    getClientHydrated,
    getServerHydrated
  );

  const fullEmail = `${EMAIL_LOCAL}@${EMAIL_DOMAIN}`;

  return (
    <a
      href={hydrated ? `mailto:${fullEmail}` : "#contact-email"}
      onClick={(e) => {
        if (!hydrated) {
          e.preventDefault();
          window.location.href = `mailto:${fullEmail}`;
        }
      }}
      className={className}
    >
      <span>{EMAIL_LOCAL}</span>
      <span>@</span>
      <span>{EMAIL_DOMAIN}</span>
    </a>
  );
}

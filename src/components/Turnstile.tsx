"use client";

import Script from "next/script";

declare global {
    interface Window {
        turnstile?: {
            // eslint-disable-next-line no-unused-vars
            render: (container: string | HTMLElement, options: { sitekey: string; theme?: string }) => string;
        };
    }
}

export default function Turnstile() {
    const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

    if (!siteKey) {
        return null;
    }

    return (
        <>
            <Script
                src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
                onReady={() => {
                    const container = document.getElementById("turnstile");
                    if (container && !container.hasChildNodes()) {
                        window.turnstile?.render(container, { sitekey: siteKey, theme: "dark" });
                    }
                }}
            />
            <div id="turnstile" className="mt-6 flex justify-center" />
        </>
    );
}

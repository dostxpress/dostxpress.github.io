import React from 'react';

// The App Store and Google Play source PNGs have different amounts of
// transparent padding baked into their canvases, so matching the <img>
// element height alone leaves the visible badges looking mismatched.
// Each badge gets its own height, tuned so the visible pill — not the
// canvas — lines up at the same size.
const StoreBadge = ({ src, alt, href, heightClass }) => (
    <a href={href} aria-label={`${alt} — coming soon`} className="inline-block">
        <img src={src} alt={alt} className={`${heightClass} w-auto`} />
    </a>
);

export default StoreBadge;

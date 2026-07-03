type IconProps = {
  className?: string;
};

export function FacebookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#1877F2" />
      <path
        fill="#fff"
        d="M16.34 12.5h-2.4v7.46a8.05 8.05 0 0 1-1.88.22 8.05 8.05 0 0 1-1.88-.22V12.5H8.2V9.8h1.98V8.1c0-2.2 1.28-3.5 3.5-3.5.98 0 1.98.17 1.98.17v2.4h-1.12c-1.1 0-1.44.68-1.44 1.38V9.8h2.46l-.32 2.7z"
      />
    </svg>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="instagram-gradient" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="url(#instagram-gradient)" />
      <rect x="4.5" y="4.5" width="15" height="15" rx="4.5" fill="none" stroke="#fff" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="3.6" fill="none" stroke="#fff" strokeWidth="1.6" />
      <circle cx="16.9" cy="7.3" r="1.05" fill="#fff" />
    </svg>
  );
}

export function TikTokIcon({ className }: IconProps) {
  const notePath =
    "M16.85 2.5h-3.2v14.1a2.9 2.9 0 1 1-2.05-2.78v-3.2a6.1 6.1 0 1 0 5.25 6.05V9.1a8.15 8.15 0 0 0 4.4 1.3V7.2a4.85 4.85 0 0 1-4.4-4.7z";
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#25F4EE" d={notePath} transform="translate(-0.6,0.6)" />
      <path fill="#FE2C55" d={notePath} transform="translate(0.6,-0.6)" />
      <path fill="#000" d={notePath} />
    </svg>
  );
}

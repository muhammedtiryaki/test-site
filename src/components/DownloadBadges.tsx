interface StoreBadgeProps {
  href: string;
  platform: 'windows' | 'android';
  eyebrow?: string;
  label?: string;
}

export function StoreBadgeButton({ href, platform, eyebrow, label }: StoreBadgeProps) {
  const isWindows = platform === 'windows';
  const topText = eyebrow ?? (isWindows ? 'For Windows' : 'For Android');
  const mainText = label ?? (isWindows ? 'Download Now' : 'Google Play / APK');

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2.5 bg-white hover:bg-[#FFF7F2] text-[#111315] border border-neutral-300 hover:border-[#f37421] rounded-lg px-3.5 py-2 shadow-xs transition-[background-color,border-color,transform] hover:scale-[1.02] active:scale-[0.96] whitespace-nowrap shrink-0"
    >
      {isWindows ? (
        <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#00A4EF"
            d="M2.5 3.6 10.8 2.5v8H2.5V3.6Zm9.4-1.2L21.5 1v9.5h-9.6V2.4ZM2.5 11.6h8.3v8L2.5 18.4v-6.8Zm9.4 0h9.6V21l-9.6-1.3v-8.1Z"
          />
        </svg>
      ) : (
        <svg className="h-5 w-5 shrink-0" viewBox="0 0 512 512" aria-hidden="true">
          <path
            fill="#00e2ff"
            d="M38.8 11.2c-5.8 6.2-9.2 15.3-9.2 26.6v436.4c0 11.3 3.4 20.4 9.2 26.6l1.5 1.4 244.5-244.5v-5.7L38.8 11.2z"
          />
          <path
            fill="#ffb900"
            d="M366.5 329.8l-81.7-81.8v-5.7l81.7-81.8 1.9 1.1 96.9 55.1c27.6 15.7 27.6 41.5 0 57.2l-96.9 55.1-1.9 1z"
          />
          <path
            fill="#ff3333"
            d="M368.4 328.7l-83.6-83.6L38.8 489.6c9.1 9.6 24.1 10.7 41 1.1l288.6-162z"
          />
          <path
            fill="#00d664"
            d="M368.4 183.3L79.8 19.3c-16.9-9.6-31.9-8.5-41 1.1l246 244.5 83.6-81.6z"
          />
        </svg>
      )}
      <span className="leading-tight text-left">
        <span className="text-[10px] block text-neutral-500 font-medium">
          {topText}
        </span>
        <span className="text-[13px] block font-bold text-[#111315]">
          {mainText}
        </span>
      </span>
    </a>
  );
}

import { useEffect, useState } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';

const RELEASES_PAGE = 'https://github.com/muhammedtiryaki/dynadaq-one/releases';
// Public endpoint; a new GitHub release shows up here without a site update.
const RELEASES_API = 'https://api.github.com/repos/muhammedtiryaki/dynadaq-one/releases?per_page=10';

interface ReleaseAsset {
  name: string;
  size: number;
  browser_download_url: string;
}

interface Release {
  id: number;
  tag_name: string;
  name: string | null;
  body: string | null;
  html_url: string;
  published_at: string;
  draft: boolean;
  prerelease: boolean;
  assets: ReleaseAsset[];
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

function assetLabel(name: string) {
  const lower = name.toLowerCase();
  if (lower.endsWith('.exe')) return 'Windows (.exe)';
  if (lower.endsWith('.apk')) return 'Android (.apk)';
  return null;
}

export function DynaDaqOneReleases() {
  const [releases, setReleases] = useState<Release[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(RELEASES_API, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json() as Promise<Release[]>;
      })
      .then((list) => setReleases(list.filter((r) => !r.draft && !r.prerelease)))
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-2xl font-semibold text-[#111315]">Releases</h3>
        <a
          href={RELEASES_PAGE}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#f37421] hover:text-[#dc6314]"
        >
          All releases on GitHub
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>

      <div aria-live="polite">
        {failed || releases?.length === 0 ? (
          <p className="border-t border-neutral-200 py-4 text-sm text-neutral-600">
            The release list is not available right now. The download buttons above still give the
            latest version.
          </p>
        ) : !releases ? (
          <p className="border-t border-neutral-200 py-4 text-sm text-neutral-600">
            Loading releases…
          </p>
        ) : (
          <ul className="divide-y divide-neutral-200 border-t border-neutral-200">
            {releases.map((release, index) => (
              <li key={release.id} className="grid gap-3 py-5 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-4">
                  <p className="flex flex-wrap items-center gap-2 font-semibold text-[#111315] tabular-nums">
                    {release.name || release.tag_name}
                    {index === 0 && (
                      <span className="rounded-full bg-[#f37421]/10 px-2 py-0.5 text-xs font-semibold text-[#b84a0b]">
                        Latest
                      </span>
                    )}
                  </p>
                  <p className="mt-1 text-sm text-neutral-500 tabular-nums">
                    {formatDate(release.published_at)}
                  </p>
                </div>
                <div className="min-w-0 space-y-2 lg:col-span-8">
                  {release.body && (
                    <p className="whitespace-pre-line text-sm leading-relaxed text-neutral-600 [overflow-wrap:anywhere]">
                      {release.body.trim()}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-x-5">
                    {release.assets.map((asset) => {
                      const label = assetLabel(asset.name);
                      return (
                        label && (
                          <a
                            key={asset.name}
                            href={asset.browser_download_url}
                            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#111315] hover:text-[#f37421] tabular-nums"
                          >
                            <Download className="size-4 text-[#f37421]" aria-hidden="true" />
                            {label} · {Math.round(asset.size / 1e6)} MB
                          </a>
                        )
                      );
                    })}
                    <a
                      href={release.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[#111315] hover:text-[#f37421]"
                    >
                      Release details
                      <ArrowUpRight className="size-4 text-[#f37421]" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

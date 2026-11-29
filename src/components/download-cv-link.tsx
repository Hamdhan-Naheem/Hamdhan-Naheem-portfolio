'use client';

import { useState, type MouseEvent } from 'react';

type DownloadStatus = 'idle' | 'loading' | 'error';

export function DownloadCvLink() {
  const [status, setStatus] = useState<DownloadStatus>('idle');
  const isLoading = status === 'loading';

  async function downloadCv(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    event.preventDefault();
    if (isLoading) return;

    const href = event.currentTarget.href;
    setStatus('loading');

    try {
      const response = await fetch(href);
      if (!response.ok || response.headers.get('content-type') !== 'application/pdf') {
        throw new Error('CV download unavailable');
      }

      const filename = response.headers.get('content-disposition')?.match(/filename="([^"\r\n]+)"/i)?.[1];
      const objectUrl = URL.createObjectURL(await response.blob());
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = filename ?? 'Hamdhan-Naheem-CV.pdf';
      document.body.append(link);

      try {
        link.click();
      } finally {
        link.remove();
        // Leave the URL available while the browser starts the download.
        window.setTimeout(() => URL.revokeObjectURL(objectUrl), 30_000);
      }

      setStatus('idle');
    } catch {
      setStatus('error');
    }
  }

  return (
    <>
      <a
        href="/api/cv"
        onClick={downloadCv}
        aria-disabled={isLoading || undefined}
        className="inline-flex min-h-11 items-center justify-center rounded-lg border border-(--color-border) px-5 py-2.5 text-sm font-semibold hover:border-(--color-accent) aria-disabled:cursor-wait"
      >
        {isLoading ? 'Downloading CV…' : 'Download CV'}
      </a>
      <span role="status" className="sr-only">
        {isLoading ? 'Preparing your CV download.' : ''}
      </span>
      <div role="alert" className={status === 'error' ? 'basis-full' : 'sr-only'}>
        {status === 'error' && (
          <p className="w-fit max-w-full rounded-md border border-rose-400/25 bg-rose-400/10 px-3 py-2 text-sm text-rose-200">
            Couldn’t download the CV. Please try again.
          </p>
        )}
      </div>
    </>
  );
}

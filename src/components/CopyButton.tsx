import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

// Share only the feedback sequence. Each write must start in its own user gesture.
const manualFallbackMs = 2000;
type Status = 'idle' | 'copied' | 'manual' | 'retry';
let latest:
  | { value: string; update: React.Dispatch<React.SetStateAction<Status>> }
  | undefined;

export default function CopyButton({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  const [status, setStatus] = useState<Status>('idle');

  async function copy() {
    latest?.update('idle');
    const attempt = { value, update: setStatus };
    latest = attempt;
    // Offer a fallback without discarding the eventual browser response.
    const timer = window.setTimeout(() => {
      if (latest === attempt) setStatus('manual');
    }, manualFallbackMs);
    try {
      await navigator.clipboard.writeText(value);
      if (latest === attempt) {
        setStatus('copied');
      } else if (latest.value !== value) {
        // An older write may have replaced a newer one. Never rewrite the
        // clipboard in the background after the user's gesture has ended.
        latest.update((current) => (current === 'copied' ? 'retry' : current));
      }
    } catch {
      if (latest === attempt) setStatus('manual');
    } finally {
      window.clearTimeout(timer);
    }
  }

  return (
    <>
      <button
        type="button"
        className="copy-action"
        onClick={copy}
        onBlur={() => {
          if (status === 'copied') setStatus('idle');
        }}
      >
        {status === 'copied' ? (
          <Check aria-hidden size={16} />
        ) : (
          <Copy aria-hidden size={16} />
        )}
        <span aria-live="polite">
          {status === 'copied' ? 'Copied' : 'Copy ' + label}
        </span>
      </button>
      {(status === 'manual' || status === 'retry') && (
        <div className="manual-copy">
          <span role="status">
            {status === 'retry'
              ? 'An earlier copy finished late. Copy again before pasting.'
              : 'Copy not confirmed.'}{' '}
            Tab to select the {label}, then copy.
          </span>
          <input
            aria-label={label + ' to copy'}
            readOnly
            value={value}
            onFocus={(event) => event.currentTarget.select()}
            onClick={(event) => event.currentTarget.select()}
          />
        </div>
      )}
    </>
  );
}

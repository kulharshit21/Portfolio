import { useState, type Dispatch } from 'react';
import { Check, Copy } from 'lucide-react';

// Share only the feedback sequence. Each write must start in its own user gesture.
const manualFallbackMs = 2000;
type Status = 'idle' | 'copied' | 'manual' | 'retry';
let latest:
  | { value: string; update: Dispatch<Status>; retry: boolean }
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
    // Carry a conflict warning to the active control until a write settles.
    const retry = latest?.retry ?? false;
    if (latest && latest.update !== setStatus) latest.update('idle');
    setStatus(retry ? 'retry' : 'idle');
    const attempt = { value, update: setStatus, retry };
    latest = attempt;
    function settle(status: 'manual' | 'copied') {
      if (latest !== attempt) return;
      attempt.retry = false;
      setStatus(status);
    }
    // Offer a fallback without discarding the eventual browser response.
    const timer = window.setTimeout(() => {
      settle('manual');
    }, manualFallbackMs);
    try {
      await navigator.clipboard.writeText(value);
      if (latest === attempt) {
        settle('copied');
      } else if (latest.value !== value) {
        // An older write may have replaced a newer one. Never rewrite the
        // clipboard in the background after the user's gesture has ended.
        latest.retry = true;
        latest.update('retry');
      }
    } catch {
      settle('manual');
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
          setStatus((current) => (current === 'copied' ? 'idle' : current));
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

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

// All buttons share one clipboard. A rejected write must not block the next one.
let queue = Promise.resolve();
let latest = 0;

export default function CopyButton({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle');

  function copy() {
    const attempt = ++latest;
    setStatus('idle');
    queue = queue.then(async () => {
      try {
        await navigator.clipboard.writeText(value);
        if (attempt === latest) setStatus('copied');
      } catch {
        if (attempt === latest) setStatus('manual');
      }
    });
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
      {status === 'manual' && (
        <div className="manual-copy">
          <span role="status">
            Automatic copy unavailable. Tab to select the {label}, then copy.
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

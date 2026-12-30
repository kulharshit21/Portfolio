import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

// Share only the feedback sequence. Each write must start in its own user gesture.
const manualFallbackMs = 2000;
let latest = 0;

export default function CopyButton({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle');

  async function copy() {
    const attempt = ++latest;
    setStatus('idle');
    let timer: number | undefined;
    try {
      const write = navigator.clipboard.writeText(value);
      const result = await Promise.race([
        write.then(() => 'copied' as const),
        new Promise<'manual'>((resolve) => {
          timer = window.setTimeout(() => resolve('manual'), manualFallbackMs);
        }),
      ]);
      if (attempt === latest) setStatus(result);
    } catch {
      if (attempt === latest) setStatus('manual');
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
      {status === 'manual' && (
        <div className="manual-copy">
          <span role="status">
            Copy not confirmed. Tab to select the {label}, then copy.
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

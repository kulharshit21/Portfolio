import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export default function CopyButton({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle');
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus('copied');
    } catch {
      setStatus('manual');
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
        <p role="status">
          Select and copy manually <code className="copy-value">{value}</code>
        </p>
      )}
    </>
  );
}

import { useLocale } from './locale';
import type { ChatMessageProps } from './types';

export function ChatMessage({ from, children }: ChatMessageProps) {
  const { t } = useLocale();
  return (
    <div className={`wl-message wl-message-${from}`}>
      <span className="wl-hidden">{from === 'user' ? t.you : t.agent}: </span>
      {children}
    </div>
  );
}

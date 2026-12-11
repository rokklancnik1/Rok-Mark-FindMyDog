import { useEffect, useRef, useState } from 'react';

import { FeedbackType } from '@/components/feedback-message';

type Feedback = { type: FeedbackType; message: string } | null;

/** Prikaže sporočilo, ki po nekaj sekundah samo izgine. */
export function useFeedback(durationMs = 3000) {
  const [feedback, setFeedback] = useState<Feedback>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showFeedback = (type: FeedbackType, message: string) => {
    if (timer.current) clearTimeout(timer.current);
    setFeedback({ type, message });
    timer.current = setTimeout(() => setFeedback(null), durationMs);
  };

  // Ob zapustitvi zaslona počistimo časovnik.
  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  return { feedback, showFeedback };
}

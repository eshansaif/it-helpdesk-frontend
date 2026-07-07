'use client';

import { useCallback, useState } from 'react';

/**
 * Tiny helper for open/close boolean state (modals, dialogs, dropdowns),
 * optionally carrying a payload (e.g. which row triggered the modal).
 */
export function useDisclosure(initial = false) {
  const [isOpen, setIsOpen] = useState(initial);
  const [payload, setPayload] = useState(null);

  const open = useCallback((data = null) => {
    setPayload(data);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setPayload(null);
  }, []);

  return { isOpen, open, close, payload };
}

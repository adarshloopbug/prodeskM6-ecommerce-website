import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const GlobalKeydownHandler = () => {
  const navigate = useNavigate();

  useEffect(() => {
    console.log('[Admin Setup] Global key handler initialized.');
    console.log('To access the hidden Admin Portal, use one of the following shortcuts:');
    console.log('  1. Ctrl + Shift + A (Original - may be intercepted by Chrome search tabs)');
    console.log('  2. Ctrl + Alt + A (Chrome-safe alternative)');
    console.log('  3. Ctrl + Shift + X (User-modified fallback)');

    const handleKeyDown = (e) => {
      const key = e.key.toLowerCase();

      // Check for Admin Portal shortcuts:
      // 1. Ctrl + Shift + A
      // 2. Ctrl + Alt + A (Alternative)
      // 3. Ctrl + Shift + X (Fallback)
      const isCtrlShiftA = e.ctrlKey && e.shiftKey && key === 'a';
      const isCtrlAltA = e.ctrlKey && e.altKey && key === 'a';
      const isCtrlShiftX = e.ctrlKey && e.shiftKey && key === 'x';

      if (isCtrlShiftA || isCtrlAltA || isCtrlShiftX) {
        console.log(`[Admin Setup] Shortcut detected (${isCtrlShiftA ? 'Ctrl+Shift+A' : isCtrlAltA ? 'Ctrl+Alt+A' : 'Ctrl+Shift+X'}). Navigating to /admin...`);
        e.preventDefault();
        e.stopPropagation();
        navigate('/admin');
      }
    };

    // Use capture phase (true) to ensure the event is caught before any component level overrides
    window.addEventListener('keydown', handleKeyDown, true);
    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [navigate]);

  return null;
};

export default GlobalKeydownHandler;

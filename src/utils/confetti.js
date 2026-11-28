import confetti from 'canvas-confetti';

export function fireSuccessConfetti() {
  try {
    // Elegant micro celebration confetti
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6'],
      ticks: 200,
      gravity: 1.2,
      scalar: 0.9,
    });
  } catch {
    // Graceful fallback if canvas is not supported or restricted
  }
}

export function fireBigCelebration() {
  try {
    const end = Date.now() + 600;
    const colors = ['#6366f1', '#10b981', '#3b82f6'];

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  } catch {
    // Graceful fallback
  }
}

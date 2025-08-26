import React, { useEffect, useState } from 'react';

const CursorMove = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [prevPosition, setPrevPosition] = useState({ x: 0, y: 0 });
  const [angle, setAngle] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isCursorHidden, setIsCursorHidden] = useState(false); // NEW STATE

  useEffect(() => {
    const moveCursor = (e) => {
      const newPosition = { x: e.clientX, y: e.clientY };
      const deltaX = newPosition.x - position.x;
      const deltaY = newPosition.y - position.y;
      const newAngle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);

      setAngle(newAngle);
      setPosition(newPosition);
    };

    const handleResize = () => {
      setIsVisible(window.innerWidth >= 768);
    };

    const handlePointerEnter = () => setIsCursorHidden(true);
    const handlePointerLeave = () => setIsCursorHidden(false);

    // Attach event listeners
    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('resize', handleResize);

    // Attach hover listeners to all elements with class 'pointer'
    const pointerElements = document.querySelectorAll('.pointer');
    pointerElements.forEach((el) => {
      el.addEventListener('mouseenter', handlePointerEnter);
      el.addEventListener('mouseleave', handlePointerLeave);
    });

    handleResize();
    document.body.style.cursor = 'none';

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('resize', handleResize);
      pointerElements.forEach((el) => {
        el.removeEventListener('mouseenter', handlePointerEnter);
        el.removeEventListener('mouseleave', handlePointerLeave);
      });
      document.body.style.cursor = 'default';
    };
  }, [position]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPrevPosition((prev) => ({
        x: prev.x + (position.x - prev.x) * 0.2,
        y: prev.y + (position.y - prev.y) * 0.2,
      }));
    }, 16);

    return () => clearInterval(interval);
  }, [position]);

  if (!isVisible || isCursorHidden) return null;

  return (
    <div
      className="fixed top-0 left-0 z-50 pointer-events-none"
      style={{
        transform: `translate3d(${position.x - 16}px, ${position.y - 16}px, 0) rotate(${angle + 90}deg)`,
        transition: 'transform 0.05s linear',
      }}
    >
      <div className="relative w-[32px] h-[32px] flex justify-center items-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="38"
          viewBox="0 0 200 300"
          fill="white"
          strokeWidth="20"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="absolute"
        >
          <path d="M20 260 L100 40 L180 260 L100 210 Z" />
        </svg>
      </div>
    </div>
  );
};

export default CursorMove;

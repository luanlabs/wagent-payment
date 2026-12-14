import React, { useRef } from 'react';

interface CButtonProps {
  text?: string;
  onClick?: () => void;
  className?: string;
  children?: React.ReactNode;
  disabled?: boolean;
}

const ConfirmButton = ({ text, onClick, className, children, disabled }: CButtonProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = buttonRef.current;
    if (button) {
      const { x, y } = button.getBoundingClientRect();
      button.style.setProperty('--x', `${e.clientX - x}`);
      button.style.setProperty('--y', `${e.clientY - y}`);
    }
  };

  return (
    <button
      type="button"
      disabled={disabled}
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`${className ?? ''} relative flex min-h-12 w-full items-center justify-center rounded-[10px] bg-emeraldGreen px-4 py-2 text-center text-white cursor-pointer overflow-hidden !font-medium
      focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emeraldGreen
      disabled:cursor-not-allowed disabled:bg-customGray disabled:text-cadetBlue disabled:after:hidden
      after:content-[''] after:absolute after:w-[300px] after:h-[300px] after:rounded-full after:bg-gradientGlow
      after:top-[calc(var(--y,0)*1px-150px)] after:left-[calc(var(--x,0)*1px-150px)]
      after:transition-opacity after:duration-300 after:opacity-0 enabled:hover:after:opacity-50`}
    >
      <span className="relative z-10"> {text ? text : children}</span>
    </button>
  );
};

export default ConfirmButton;

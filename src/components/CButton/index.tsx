import clsx from 'clsx';
import ConfirmButton from './confirmButton';

export type VariantType = 'simple' | 'bordered' | 'confirm';
interface CButtonProps {
  text?: string;
  onClick?: () => void;
  variant: VariantType;
  className?: string;
  children?: React.ReactNode;
  disabled?: boolean;
}

const CButton = ({ text, onClick, variant, className, children, disabled }: CButtonProps) => {
  if (variant === 'confirm') {
    return (
      <ConfirmButton text={text} children={children} className={className} onClick={onClick} disabled={disabled} />
    );
  }
  return (
    <button
      type="button"
      disabled={disabled}
      className={clsx(
        `w-full px-2 py-2 text-center cursor-pointer rounded-[10px] transition duration-300`,
        className,
        {
          'border border-1 text-darkBlue border-gray text-base font-medium hover:bg-lightestGray active:shadow':
            variant === 'bordered',
        },
      )}
      onClick={onClick}
    >
      {text ? text : children}
    </button>
  );
};

export default CButton;

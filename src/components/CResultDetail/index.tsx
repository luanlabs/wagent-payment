type CResultDetailProps = {
  label: string;
  value: string | React.ReactNode;
  valueColor?: string;
};

const CResultDetail = ({ label, value, valueColor }: CResultDetailProps) => {
  return (
    <div className="between desktop:h-[18%] h-10 text-base font-medium">
      <p className="select-none">{label}:</p>
      <div className={valueColor ?? 'text-cadetBlue'}>{value}</div>
    </div>
  );
};

export default CResultDetail;

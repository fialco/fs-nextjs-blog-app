import { twJoin } from "tailwind-merge";

type Color = "blue" | "green" | "red";

interface Props {
  label: React.ReactNode;
  color?: Color;
  disabled?: boolean;
  dataTestId?: string;
}

const getColorParameters = (color?: Color): string[] => {
  switch (color) {
    case "blue": {
      return ["bg-blue-600", "hover:bg-blue-700"];
    }
    case "green": {
      return ["bg-green-600", "hover:bg-green-700"];
    }
    case "red": {
      return ["bg-red-600", "hover:bg-red-700"];
    }
    default: {
      return ["bg-blue-600", "hover:bg-blue-700"];
    }
  }
};

const Button = ({ label, color, disabled, dataTestId }: Props) => {
  const colorParams = getColorParameters(color);
  const className = twJoin(
    "text-white px-4 py-2 rounded font-semibold disabled:cursor-not-allowed",
    colorParams,
  );
  return (
    <button
      type="submit"
      className={className}
      disabled={disabled}
      data-testid={dataTestId}
    >
      {label}
    </button>
  );
};

export default Button;

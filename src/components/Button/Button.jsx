import { ButtonContainer } from "./styles";
import { Link } from "react-router-dom";

function Button({
  children,
  to,
  variant = "primary",
  full = false,
  type = "button",
  ...rest
}) {
  return (
    <ButtonContainer
      as={Link}
      to={to}
      type={type}
      $variant={variant}
      $full={full}
      {...rest}
    >
      {children}
    </ButtonContainer>
  );
}

export default Button;

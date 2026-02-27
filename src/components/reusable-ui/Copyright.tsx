import styled from "styled-components";
import { theme } from "../../theme/theme";

type CopyrightProps = {
  className?: string;
};

export default function Copyright({ className }: CopyrightProps) {
  return (
    <CopyrightStyled className={className}>
      <span>© 2025 Groovy Burger – Tous droits réservés. </span>
      <span>Made with ❤️ by ViDev</span>
    </CopyrightStyled>
  );
}

const CopyrightStyled = styled.div`
  position: absolute;
  bottom: 0;
  right: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
  margin-bottom: 2%;
  color: ${theme.fonts.family.openSans};
  font-size: ${theme.fonts.size.SM};
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  pointer-events: none;
`;

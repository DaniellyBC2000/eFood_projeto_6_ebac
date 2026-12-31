import { BotaoContainer, BotaoContainerLink } from "./styles";

type ButtonProps = {
  kind: "button" | "link";
  displayMode?: "fullWidth" | "inlineBlock";
  themeMode: "primaria" | "secundaria";
  placeholder: string;
  to?: string;
  onClick?: () => void;
};

const Botao = ({
  kind,
  placeholder,
  displayMode = "fullWidth",
  themeMode = "primaria",
  to,
  onClick,
}: ButtonProps) => {
  if (kind === "link") {
    return (
      <>
        <BotaoContainerLink
          displayMode={displayMode}
          themeMode={themeMode}
          to={to as string}
        >
          {placeholder}
        </BotaoContainerLink>
      </>
    );
  }

  return (
    <>
      <BotaoContainer
        onClick={onClick}
        displayMode={displayMode}
        themeMode={themeMode}
      >
        {placeholder}
      </BotaoContainer>
    </>
  );
};

export default Botao;

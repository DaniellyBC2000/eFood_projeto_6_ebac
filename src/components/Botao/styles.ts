import styled from "styled-components";
import theme from "../../Global/theme";
import { Link } from "react-router-dom";

type ButtonProps = {
  displayMode?: "fullWidth" | "inlineBlock";
  themeMode?: "primaria" | "secundaria";
};

export const BotaoContainer = styled.button<ButtonProps>`
  width: ${(props) => (props.displayMode === "fullWidth" ? "100%" : "auto")};
  display: ${(props) =>
    props.displayMode === "fullWidth" ? "block" : "inline-block"};
  padding: 4px 6px;
  font-size: 14px;
  font-weight: 700;
  text-align: center;
  background-color: ${(props) =>
    props.themeMode === "primaria" ? theme.cores.texto : theme.cores.primaria};
  color: ${(props) =>
    props.themeMode === "primaria"
      ? theme.cores.fundo
      : theme.cores.texto};
  border: none;
  cursor: pointer;
`;

export const BotaoContainerLink = styled(Link)<ButtonProps>`
  width: ${(props) => (props.displayMode === "fullWidth" ? "100%" : "auto")};
  display: ${(props) =>
    props.displayMode === "fullWidth" ? "block" : "inline-block"};
  padding: 4px 6px;
  font-size: 14px;
  font-weight: 700;
  text-align: center;
  background-color: ${(props) =>
    props.themeMode === "primaria" ? theme.cores.texto : theme.cores.primaria};
  color: ${(props) =>
    props.themeMode === "primaria"
      ? theme.cores.fundo
      : theme.cores.texto};
  border: none;
  text-decoration: none;
`;

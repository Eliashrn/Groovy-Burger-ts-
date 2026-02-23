export enum AdminTabValue {
  Edit = "edit",
  ADD = "add",
  CHEVRON = "chevron",
}

export type TabType = {
  index: AdminTabValue;
  label?: string;
  Icon: JSX.Element;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  className?: string;
  Content?: JSX.Element;
};

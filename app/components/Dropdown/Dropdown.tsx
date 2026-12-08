import type { ElementType, ReactNode } from "react";
import "./Dropdown.css";

type Props = {
  open: boolean;
  as?: ElementType;
  className?: string;
  children: ReactNode;
};

export function Dropdown({
  open,
  as: Tag = "div",
  className = "",
  children,
}: Props) {
  return (
    <Tag className={`dropdown${open ? " open" : ""} ${className}`.trim()}>
      {children}
    </Tag>
  );
}

import { GridLegacy } from "@mui/material";
import type { ReactNode } from "react";

type SectionContainerProps = {
  children: ReactNode;
  columnSpacing?: number;
};

function SectionContainer({ children, columnSpacing = 2 }: SectionContainerProps): ReactNode {
  return (
    <GridLegacy
      id="summary-section"
      container
      rowSpacing={2}
      columnSpacing={columnSpacing}
      style={{ marginTop: "20px" }}
    >
      {children}
    </GridLegacy>
  );
}

export default SectionContainer;

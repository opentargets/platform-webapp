import { faFilter } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  Badge,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  FormGroup,
  IconButton,
  Popover,
  Typography,
} from "@mui/material";
import type { Column, Table } from "@tanstack/react-table";
import { useId, useState } from "react";
import Chip from "../Chip/Chip";
import type { Category } from "./types/tableTypes";

function columnLabel<Row>(column: Column<Row>) {
  const label = column.columnDef.label;
  return typeof label === "string" ? label : column.id;
}

function selectedValues<Row>(column: Column<Row>): Category[] {
  const value = column.getFilterValue();
  return Array.isArray(value) ? value : [];
}

function removeValue<Row>(column: Column<Row>, value: Category) {
  column.setFilterValue((previous: Category[]) => previous.filter((item) => item !== value));
}

export function CategoricalFilter<Row>({
  column,
  getOptions,
}: {
  column: Column<Row>;
  getOptions: () => Category[];
}) {
  const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null);
  const id = useId();
  const label = columnLabel(column);
  const selected = selectedValues(column);

  return (
    <>
      <IconButton
        size="small"
        aria-label={`Filter ${label}`}
        aria-haspopup="dialog"
        aria-expanded={!!anchor}
        aria-controls={anchor ? id : undefined}
        onClick={(event) => {
          event.stopPropagation();
          setAnchor(event.currentTarget);
        }}
      >
        <Badge color="primary" variant="dot" invisible={!selected.length}>
          <FontAwesomeIcon icon={faFilter} size="xs" />
        </Badge>
      </IconButton>
      <Popover
        open={!!anchor}
        anchorEl={anchor}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        onClose={() => setAnchor(null)}
        slotProps={{
          paper: {
            id,
            role: "dialog",
            "aria-labelledby": `${id}-label`,
            sx: { p: 2, minWidth: 200 },
          },
        }}
      >
        <Typography variant="subtitle2" id={`${id}-label`}>
          {label}
        </Typography>
        <FormGroup sx={{ my: 1 }}>
          {anchor &&
            getOptions().map((value) => (
              <FormControlLabel
                key={`${typeof value}-${value}`}
                label={String(value)}
                control={
                  <Checkbox
                    size="small"
                    checked={selected.includes(value)}
                    onChange={(_, checked) => {
                      if (checked) {
                        column.setFilterValue((previous: Category[] = []) => [...previous, value]);
                      } else {
                        removeValue(column, value);
                      }
                    }}
                  />
                }
              />
            ))}
        </FormGroup>
        <Button disabled={!selected.length} onClick={() => column.setFilterValue(undefined)}>
          Clear filter
        </Button>
      </Popover>
    </>
  );
}

export function ActiveFilters<Row>({ table }: { table: Table<Row> }) {
  const filters = table
    .getState()
    .columnFilters.filter(({ value }) => Array.isArray(value) && value.length);
  if (!filters.length) return null;

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap", mt: 1 }}>
      {filters.map(({ id }) => {
        const column = table.getColumn(id);
        if (!column) return null;
        return selectedValues(column).map((value) => (
          <Chip
            key={`${id}-${typeof value}-${value}`}
            label={`${columnLabel(column)}: ${value}`}
            onDelete={() => removeValue(column, value)}
          />
        ));
      })}
      <Button onClick={() => table.resetColumnFilters(true)}>Clear all</Button>
    </Box>
  );
}

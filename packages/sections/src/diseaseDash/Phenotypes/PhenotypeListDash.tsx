import { Link as MuiLink } from "@mui/material";
import { useId, useLayoutEffect, useRef, useState } from "react";
import { Box, Chip, Link, Typography } from "ui";

export type PhenotypeListItem = { name: string; diseaseId?: string };

const maxRows = 2;
const listStyles = {
  display: "flex",
  flexWrap: "wrap",
  gap: "4px",
  listStyle: "none",
  m: 0,
  p: 0,
  "& > li, & > li > a, & > li > a > span": {
    display: "flex",
    minWidth: 0,
    maxWidth: "100%",
  },
  "& .MuiChip-root": { m: 0 },
} as const;

function PhenotypeListDash({ items }: { items: readonly PhenotypeListItem[] }) {
  const listId = useId();
  const measurementRef = useRef<HTMLUListElement>(null);
  const [showMore, setShowMore] = useState(false);
  const [collapsedCount, setCollapsedCount] = useState(items.length);

  useLayoutEffect(() => {
    const list = measurementRef.current;
    if (!list) return;
    let active = true;

    function measureRows() {
      if (!active || !list) return;
      let rows = 0;
      let previousTop: number | undefined;

      for (const [index, item] of Array.from(list.children).entries()) {
        const top = (item as HTMLElement).offsetTop;
        if (top === previousTop) continue;

        previousTop = top;
        rows += 1;
        if (rows > maxRows) {
          setCollapsedCount(index);
          return;
        }
      }

      setCollapsedCount(list.children.length);
    }

    measureRows();
    const observer = new ResizeObserver(measureRows);
    observer.observe(list);
    void document.fonts?.ready.then(measureRows);
    return () => {
      active = false;
      observer.disconnect();
    };
  }, [items]);

  if (items.length === 0) {
    return <Typography variant="body2">No phenotypes to display.</Typography>;
  }

  const visibleItems = showMore ? items : items.slice(0, collapsedCount);

  return (
    <Box sx={{ position: "relative" }}>
      <Box
        aria-hidden="true"
        sx={{
          position: "absolute",
          insetInline: 0,
          top: 0,
          height: 0,
          overflow: "hidden",
          visibility: "hidden",
        }}
      >
        <Box component="ul" ref={measurementRef} sx={listStyles}>
          {items.map(({ name }) => (
            <li key={name}>
              <Chip component="span" label={name} />
            </li>
          ))}
        </Box>
      </Box>
      <Box component="ul" id={listId} role="list" sx={listStyles}>
        {visibleItems.map(({ name, diseaseId }) => (
          <li key={name}>
            {diseaseId ? (
              <Link asyncTooltip to={`/disease/${diseaseId}`}>
                <Chip
                  component="span"
                  label={name}
                  sx={{ "& .MuiChip-label": { color: "primary.main" } }}
                />
              </Link>
            ) : (
              <Chip component="span" label={name} />
            )}
          </li>
        ))}
      </Box>
      {items.length > collapsedCount && (
        <Typography variant="body2" sx={{ mt: 0.5, whiteSpace: "nowrap" }}>
          {!showMore && "... "}[{" "}
          <MuiLink
            component="button"
            type="button"
            variant="inherit"
            underline="hover"
            aria-controls={listId}
            aria-expanded={showMore}
            onClick={() => setShowMore(!showMore)}
          >
            {showMore ? "Hide" : "Show more"}
          </MuiLink>{" "}
          ]
        </Typography>
      )}
    </Box>
  );
}

export default PhenotypeListDash;

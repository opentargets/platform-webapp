import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Link as MuiLink,
  Typography,
} from "@mui/material";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { Link as RouterLink } from "react-router";
import { Chip } from "ui";
import { STICKY_HEADER_HEIGHT } from "ui/src/components/Section/scrollOffset";
import HeaderDescription from "./HeaderDescription";

type DashHeaderProps = {
  entity: string;
  title: ReactNode;
  description?: string | null;
  details: ReactNode;
  stickyTitleTestId: string;
  wrapTitle?: boolean;
};

type HeaderLineProps = Omit<DashHeaderProps, "details"> & {
  compact?: boolean;
  onShowDetails: () => void;
};

function HeaderLine({
  entity,
  title,
  description,
  stickyTitleTestId,
  wrapTitle = false,
  compact = false,
  onShowDetails,
}: HeaderLineProps) {
  const text = description?.trim() ?? "";
  const firstSentence = text.match(/^.*?[.!?](?:\s|$)/s)?.[0].trim() || text;

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "last baseline",
        flexWrap: wrapTitle ? "wrap" : { xs: "wrap", md: "nowrap" },
        columnGap: { xs: 0.25, md: 0.75 },
        rowGap: 0.5,
        width: "100%",
        minWidth: 0,
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "last baseline",
          flexShrink: 0,
          minWidth: 0,
          maxWidth: "100%",
        }}
      >
        <Chip
          label={entity.toUpperCase()}
          variant="filled"
          sx={{
            alignSelf: "stretch",
            flexShrink: 0,
            height: "auto",
            fontSize: compact ? "10px" : "11px",
            fontWeight: 600,
            letterSpacing: "0.08em",
            lineHeight: 1.1,
            my: 0.25,
            "& .MuiChip-label": { px: 1.25, py: 0.5 },
          }}
        />
        <Typography
          component={compact ? "div" : "h1"}
          variant={compact ? "subtitle1" : "h4"}
          noWrap={compact || !wrapTitle}
          title={typeof title === "string" ? title : undefined}
          sx={{
            color: "primary.dark",
            fontWeight: compact ? "bold" : 500,
            fontSize: compact ? "0.95rem" : "30px",
            minWidth: 0,
            ...(wrapTitle && { overflowWrap: "anywhere" }),
            px: 1.25,
            py: 0.5,
          }}
          data-testid={compact ? stickyTitleTestId : "profile-page-header-text"}
        >
          {title}
        </Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "last baseline",
          flex: { xs: "1 1 100%", md: "1 1 12rem" },
          gap: 1.5,
          minWidth: 0,
        }}
      >
        <HeaderDescription
          text={firstSentence || "No description available"}
          compact={compact}
          onShowMetadata={onShowDetails}
        />
        {!compact && (
          <MuiLink
            component={RouterLink}
            to=".."
            relative="path"
            variant="body2"
            underline="hover"
            sx={{ flexShrink: 0, whiteSpace: "nowrap", fontWeight: 500 }}
          >
            Full profile <span aria-hidden="true">›</span>
          </MuiLink>
        )}
      </Box>
    </Box>
  );
}

function DashHeader({ details, ...headerProps }: DashHeaderProps) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [sticky, setSticky] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const detailsTitleId = useId();

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(([entry]) => {
      setSticky(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  const lineProps = {
    ...headerProps,
    onShowDetails: () => setDetailsOpen(true),
  };
  const detailsTitle = `${headerProps.entity} details`;

  return (
    <>
      <Box data-testid="profile-page-header-block">
        <HeaderLine {...lineProps} />
      </Box>
      <Box ref={sentinelRef} sx={{ height: "1px" }} />
      {sticky && (
        <Box
          data-testid="sticky-profile-header"
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            boxSizing: "border-box",
            minHeight: STICKY_HEADER_HEIGHT,
            py: 0.5,
            zIndex: (theme) => theme.zIndex.appBar + 1,
            display: "flex",
            alignItems: "center",
            px: 3,
            bgcolor: "background.paper",
            borderBottom: 1,
            borderColor: "divider",
          }}
        >
          <HeaderLine {...lineProps} compact />
        </Box>
      )}
      <Dialog
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        aria-labelledby={detailsTitleId}
        fullWidth
        maxWidth="md"
      >
        <DialogTitle id={detailsTitleId} sx={{ pr: "36px" }}>
          {detailsTitle}
          <IconButton
            aria-label={`Close ${detailsTitle.toLowerCase()}`}
            onClick={() => setDetailsOpen(false)}
            size="small"
            sx={{ position: "absolute", top: "6px", right: "6px" }}
          >
            <FontAwesomeIcon icon={faXmark} />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>{details}</DialogContent>
      </Dialog>
    </>
  );
}

export default DashHeader;

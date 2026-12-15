import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Box, Card, Dialog, GridLegacy, IconButton, Skeleton, Typography } from "@mui/material";
import { VIEW } from "@ot/constants";
import { type ReactNode, useId, useState } from "react";
import { Element } from "react-scroll";
import ErrorBoundary from "../ErrorBoundary";
import PartnerLockIcon from "../PartnerLockIcon";
import SectionError from "./SectionError";
import {
  CardHeaderContainer,
  NoData,
  StyledCardContent,
  StyledChip,
  StyledDescription,
  StyledTitle,
} from "./SectionItem.styles";
import SectionViewToggle from "./SectionViewToggle";

type definitionType = {
  id: string;
  name: string;
  shortName?: string;
  hasData: any;
  isPrivate?: boolean;
};

/** the loading/error/data triple of a query (an Apollo QueryResult or an equivalent object) */
export type SectionRequest = {
  loading?: unknown;
  error?: unknown;
  data?: unknown;
};

export type SectionItemView = {
  title?: string;
  singleLineHeader?: boolean;
  bodyPadding?: string;
  renderDescription?: (() => ReactNode) | null;
  renderBody?: (() => ReactNode) | null;
  renderChart?: (() => ReactNode) | null;
  defaultView?: string;
  request?: SectionRequest | null;
  expand?: boolean;
  expandLabel?: string;
};

type SectionItemProps = {
  definition: definitionType;
  request: SectionRequest;
  renderDescription: () => ReactNode;
  renderChart?: () => ReactNode;
  renderBody: () => ReactNode;
  // check tags
  tags?: string[];
  chipText?: string;
  entity: string;
  showEmptySection?: boolean;
  // check use
  showContentLoading?: boolean;
  loadingMessage?: string;
  defaultView?: string;
  views?: Record<string, SectionItemView>;
  viewName?: string;
};

type SectionContentProps = Omit<SectionItemProps, "views" | "viewName"> & {
  title?: string;
  singleLineHeader?: boolean;
  bodyPadding?: string;
  expanded?: boolean;
  reserveActionSpace?: boolean;
  headerAction?: ReactNode;
  showNoData?: boolean;
  titleId?: string;
};

function shouldShowSection(
  {
    definition,
    entity,
    showEmptySection,
  }: Pick<SectionItemProps, "definition" | "entity" | "showEmptySection">,
  { data, loading }: SectionRequest
): boolean {
  const entityData = (data as Record<string, unknown> | undefined)?.[entity];
  return Boolean(loading || showEmptySection || (entityData && definition.hasData(entityData)));
}

const actionInset = "6px";

const actionPosition = {
  position: "absolute",
  top: actionInset,
  right: actionInset,
  zIndex: 1,
} as const;

function SectionContent({
  definition,
  request,
  renderDescription,
  renderBody,
  chipText,
  entity,
  showEmptySection,
  showContentLoading = false,
  loadingMessage = "Loading data. This may take some time...",
  renderChart,
  defaultView = VIEW.table,
  title,
  singleLineHeader = false,
  bodyPadding,
  expanded = false,
  reserveActionSpace = false,
  headerAction,
  showNoData = false,
  titleId,
}: SectionContentProps): ReactNode {
  const { loading, error } = request;
  const sectionId = definition.id.toLowerCase().replace(/_/g, "-");
  const [tableOrChart, setTableOrChart] = useState(defaultView);
  const [showDelayLoadingMessage] = useState(false);
  const hasContent =
    !showNoData || shouldShowSection({ definition, entity, showEmptySection }, request);

  function renderContent(): ReactNode {
    if (error) return <SectionError error={error} />;
    if (showContentLoading && loading)
      return (
        <>
          <Box sx={{ display: "flex", justifyContent: "center" }}>
            {showDelayLoadingMessage && loadingMessage}
          </Box>
          <Skeleton sx={{ height: 390 }} variant="rectangular" />
        </>
      );
    if (hasContent) {
      if (tableOrChart === VIEW.table) return renderBody();
      if (tableOrChart === VIEW.chart && renderChart) return renderChart();
    }
    return <NoData data-testid="section-no-data"> No data available for this {entity}. </NoData>;
  }

  return (
    <>
      <CardHeaderContainer
        sx={{
          ...(expanded && { bgcolor: "action.hover", pb: "12px" }),
          ...(reserveActionSpace && { pr: expanded ? "36px" : 6, flexWrap: "wrap" }),
          ...(headerAction && { pr: actionInset, gap: 1 }),
        }}
      >
        <Box
          sx={{
            flex: 1,
            ...(!expanded && {
              display: "flex",
              flexWrap: singleLineHeader ? "nowrap" : "wrap",
              alignItems: "baseline",
              gap: 1,
              minWidth: 0,
            }),
          }}
        >
          <StyledTitle
            id={titleId}
            data-testid={`section-${sectionId}-header`}
            error={!!error}
            sx={singleLineHeader ? { flexShrink: 0, whiteSpace: "nowrap" } : undefined}
          >
            {title ?? definition.name}
            {definition.isPrivate && <PartnerLockIcon />}
            {chipText && <StyledChip sx={{ typography: "caption" }}>{chipText}</StyledChip>}
          </StyledTitle>
          <StyledDescription
            data-testid="section-description"
            variant="body2"
            sx={
              !expanded
                ? { flex: "1 1 12rem", ...(singleLineHeader && { minWidth: 0 }) }
                : undefined
            }
          >
            {hasContent && renderDescription()}
          </StyledDescription>
        </Box>
        <Box
          sx={
            headerAction
              ? {
                  alignSelf: "flex-start",
                  mt: "-6px",
                  display: "flex",
                  alignItems: "center",
                  gap: 0.75,
                }
              : undefined
          }
        >
          {headerAction}
          {renderChart && (
            <SectionViewToggle defaultValue={defaultView} viewChange={setTableOrChart} />
          )}
        </Box>
      </CardHeaderContainer>
      <StyledCardContent
        sx={{
          padding: bodyPadding ?? "var(--widget-body-padding, 16px)",
          "&:last-child": {
            padding: bodyPadding ?? "var(--widget-body-padding, 16px 16px 24px)",
          },
        }}
      >
        {renderContent()}
      </StyledCardContent>
    </>
  );
}

function SectionItem({ views, viewName, ...props }: SectionItemProps): ReactNode {
  const { definition } = props;
  const view =
    views && viewName !== undefined && Object.prototype.hasOwnProperty.call(views, viewName)
      ? views[viewName]
      : undefined;
  const request = view?.request ?? props.request;
  const expandable = view !== undefined && (view.expand ?? true);
  const expandLabel = view?.expandLabel;
  const [expanded, setExpanded] = useState(false);
  const titleId = useId();

  if (!shouldShowSection(props, request) && !(view && request.error)) return null;

  const expandButton = expandable && (
    <IconButton
      aria-label={`Expand ${definition.name}`}
      aria-haspopup="dialog"
      onClick={() => setExpanded(true)}
      size="small"
      sx={{
        ...(!expandLabel && actionPosition),
        bgcolor: "background.paper",
        border: 1,
        borderColor: "divider",
        boxShadow: 1,
        "&:hover": { bgcolor: "background.default" },
        "&.Mui-focusVisible": { outline: "2px solid", outlineColor: "primary.main" },
      }}
    >
      <svg
        aria-hidden="true"
        focusable="false"
        width="1em"
        height="1em"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ opacity: 0.6 }}
      >
        <path d="M9 7l4.5-4.5M9.5 2.5h4v4M7 9l-4.5 4.5M6.5 13.5h-4v-4" />
      </svg>
    </IconButton>
  );

  return (
    <GridLegacy item xs={12}>
      <section
        id={definition.id}
        data-testid={`section-${definition.id.toLowerCase().replace(/_/g, "-")}`}
      >
        <Element name={definition.id}>
          <Card
            key={view ? viewName : undefined}
            elevation={0}
            variant="outlined"
            sx={expandable ? { position: "relative" } : undefined}
          >
            {!expandLabel && expandButton}
            <ErrorBoundary>
              <SectionContent
                {...props}
                request={request}
                title={view?.title}
                singleLineHeader={view?.singleLineHeader}
                bodyPadding={view?.bodyPadding}
                renderDescription={view?.renderDescription ?? props.renderDescription}
                renderBody={view?.renderBody ?? props.renderBody}
                renderChart={view ? (view.renderChart ?? undefined) : props.renderChart}
                defaultView={view ? (view.defaultView ?? VIEW.table) : props.defaultView}
                reserveActionSpace={expandable && !expandLabel}
                headerAction={
                  expandLabel && expandable ? (
                    <>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        fontWeight={viewName === "dash" ? 400 : 500}
                        noWrap
                      >
                        {expandLabel}
                      </Typography>
                      {expandButton}
                    </>
                  ) : undefined
                }
              />
            </ErrorBoundary>
          </Card>
        </Element>
      </section>
      {expandable && (
        <Dialog
          open={expanded}
          onClose={() => setExpanded(false)}
          aria-label={definition.name}
          aria-labelledby={titleId}
          fullWidth
          maxWidth="lg"
        >
          <Box sx={{ position: "relative" }}>
            <IconButton
              aria-label="Close dialog"
              onClick={() => setExpanded(false)}
              size="small"
              sx={actionPosition}
            >
              <FontAwesomeIcon icon={faXmark} />
            </IconButton>
            <ErrorBoundary>
              <SectionContent {...props} expanded reserveActionSpace showNoData titleId={titleId} />
            </ErrorBoundary>
          </Box>
        </Dialog>
      )}
    </GridLegacy>
  );
}

export default SectionItem;

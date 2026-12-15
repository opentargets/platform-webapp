import { Box, Link, Typography } from "@mui/material";
import { useLayoutEffect, useRef, useState } from "react";

type HeaderDescriptionProps = {
  text: string;
  compact: boolean;
  onShowMetadata: () => void;
};

function HeaderDescription({ text, compact, onShowMetadata }: HeaderDescriptionProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const metadataRef = useRef<HTMLSpanElement>(null);
  const [visibleText, setVisibleText] = useState(text);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const metadata = metadataRef.current;
    if (!container || !metadata) return;

    // Include the Metadata link when fitting the description into two lines.
    const measure = document.createElement("div");
    measure.setAttribute("aria-hidden", "true");
    Object.assign(measure.style, {
      position: "fixed",
      visibility: "hidden",
      pointerEvents: "none",
      left: "-10000px",
    });
    document.body.appendChild(measure);
    let active = true;

    function updateText() {
      if (!active) return;
      const { width } = container.getBoundingClientRect();
      if (width === 0) return;
      const style = getComputedStyle(container);
      Object.assign(measure.style, {
        width: `${width}px`,
        fontFamily: style.fontFamily,
        fontSize: style.fontSize,
        fontWeight: style.fontWeight,
        fontStyle: style.fontStyle,
        lineHeight: style.lineHeight,
        letterSpacing: style.letterSpacing,
        overflowWrap: style.overflowWrap,
      });
      const maxHeight = Number.parseFloat(style.lineHeight) * 2 + 1;
      const fits = (candidate: string) => {
        measure.replaceChildren(document.createTextNode(`${candidate} `), metadata.cloneNode(true));
        return measure.getBoundingClientRect().height <= maxHeight;
      };

      if (fits(text)) {
        setVisibleText(text);
        return;
      }

      const characters = Array.from(text);
      let low = 0;
      let high = characters.length;
      while (low < high) {
        const middle = Math.ceil((low + high) / 2);
        if (fits(`${characters.slice(0, middle).join("").trimEnd()}…`)) low = middle;
        else high = middle - 1;
      }
      setVisibleText(`${characters.slice(0, low).join("").trimEnd()}…`);
    }

    updateText();
    const observer = new ResizeObserver(updateText);
    observer.observe(container);
    void document.fonts.ready.then(updateText);
    return () => {
      active = false;
      observer.disconnect();
      measure.remove();
    };
  }, [text, compact]);

  return (
    <Typography
      ref={containerRef}
      variant={compact ? "caption" : "body2"}
      component="p"
      sx={{
        flex: 1,
        minWidth: 0,
        overflowWrap: "anywhere",
        ...(compact ? { fontSize: "13px", lineHeight: 1.25 } : { fontSize: "15px" }),
      }}
    >
      {visibleText}{" "}
      <Box component="span" ref={metadataRef} sx={{ whiteSpace: "nowrap" }}>
        [{" "}
        <Link
          component="button"
          type="button"
          variant="inherit"
          underline="hover"
          aria-haspopup="dialog"
          sx={{ verticalAlign: "baseline" }}
          onClick={onShowMetadata}
        >
          Metadata
        </Link>{" "}
        ]
      </Box>
    </Typography>
  );
}

export default HeaderDescription;

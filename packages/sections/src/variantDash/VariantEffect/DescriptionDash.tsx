import { Box } from "ui";

function DescriptionDash() {
  return (
    <Box
      component="span"
      sx={{ display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
    >
      Predicted and curated functional effect
    </Box>
  );
}

export default DescriptionDash;

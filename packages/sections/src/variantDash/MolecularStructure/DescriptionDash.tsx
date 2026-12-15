import { Link } from "ui";

type DescriptionDashProps = {
  targetId?: string;
  targetApprovedSymbol?: string;
};

function DescriptionDash({ targetId, targetApprovedSymbol }: DescriptionDashProps) {
  return (
    <>
      Reference amino acid highlighted in AlphaFold predicted model of{" "}
      {targetId ? (
        <Link to={`/target/${targetId}`}>{targetApprovedSymbol || targetId}</Link>
      ) : (
        targetApprovedSymbol || "gene"
      )}
    </>
  );
}

export default DescriptionDash;

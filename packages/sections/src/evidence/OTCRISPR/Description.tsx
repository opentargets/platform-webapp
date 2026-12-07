import { Fragment } from "react";
import { Link } from "ui";

// projectIds: the unique OTAR projects of the evidence, null while they load
type Props = { symbol: string; name: string; projectIds: string[] | null };

function Description({ symbol, name, projectIds: uniqueProjectIds }: Props) {
  return (
    <>
      Prepublication CRISPR knockout screens from Open Targets (OTAR) experimental projects,
      associating <strong>{symbol}</strong> and <strong>{name}</strong>. Source: Open Targets{" "}
      {uniqueProjectIds && (
        uniqueProjectIds.reduce((acc: JSX.Element[], projectId, index) => {
          acc.push(
            <Fragment key={projectId}>
              {index === 0 ? "" : (index === uniqueProjectIds.length - 1) ? " and " : ", "}
              <Link
                external
                to={`http://home.opentargets.org/ppp-documentation-${projectId}`}
              >
                {projectId}
              </Link>
            </Fragment>
          );
          return acc;
        }, [])
      )}
      .
    </>
  );
}

export default Description;

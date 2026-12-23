import { ApolloClient, ApolloLink, InMemoryCache, Observable } from "@apollo/client";
import { SortDirection } from "@ot/constants";
import { get, orderBy } from "lodash";
import StudyRows from "./StudyRows.gql";
import { studies } from "./studies";

// The playground uses the live API. Omit the source location for this story-only query.
export const studyQuery = { ...StudyRows, loc: undefined };

type StudyVariables = {
  index: number;
  size: number;
  sort: { key: string; direction: SortDirection }[];
  search?: { fields: string[]; text: string };
};

function studyPage({ index, size, sort, search }: StudyVariables) {
  const matches = search
    ? studies.filter((row) =>
        search.fields.some((field) =>
          String(get(row, field)).toLowerCase().includes(search.text.toLowerCase())
        )
      )
    : studies;
  const ordered = orderBy(
    matches,
    sort.map(({ key }) => key),
    sort.map(({ direction }) => (direction === SortDirection.Descending ? "desc" : "asc"))
  );
  const start = index * size;
  return { count: matches.length, rows: ordered.slice(start, start + size) };
}

export function createStudyClient(log: (request: string) => void) {
  return new ApolloClient({
    cache: new InMemoryCache(),
    link: new ApolloLink(({ operationName, variables }) => {
      log(`${operationName} ${JSON.stringify(variables)}`);
      return Observable.of({ data: { studies: studyPage(variables as StudyVariables) } });
    }),
  });
}

import { format } from "d3-format";

const mapStandardKeys = (originalKey) => {
  switch (originalKey) {
    case "studyId":
      return "id";
    case "traitReported":
      return "name";
    case "traitFromSource":
      return "name";
    case "approvedName":
      return "name";
    case "approvedSymbol":
      return "symbol";
    case "functionDescriptions":
      return "description";
    default:
      return originalKey;
  }
};

const flattenObj = (ob) => {
  const result = {};

  Object.entries(ob).forEach(([key, value]) => {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      const temp = flattenObj(value);
      Object.entries(temp).forEach(([nestedKey, nestedValue]) => {
        result[nestedKey] = nestedValue;
      });
    } else if (key === "functionDescriptions") {
      result[mapStandardKeys(key)] = value[0];
    } else {
      result[mapStandardKeys(key)] = value;
    }
  });
  return result;
};

// The search queries select the fields of `object` for every entity. This is the
// fallback for a hit whose object did not resolve (or resolved with no selected
// fields): rebuild the shape the search UI expects from the fields every hit carries.
const hasSelectedFields = (object) =>
  Boolean(object) && Object.keys(object).some((key) => key !== "__typename");

export const getHitObject = (hit) => {
  if (hasSelectedFields(hit.object)) return hit.object;
  const { id, entity, name, description, keywords = [] } = hit;
  switch (entity) {
    case "target":
      return {
        __typename: "Target",
        id,
        approvedSymbol: name,
        approvedName: description,
        functionDescriptions: [],
        proteinIds: [],
      };
    case "drug":
      return {
        __typename: "Drug",
        id,
        name,
        description,
        indications: { rows: [] },
        synonyms: [],
        tradeNames: [],
      };
    case "variant": {
      const [chromosome, position, referenceAllele, alternateAllele] = id.split("_");
      return {
        __typename: "Variant",
        id,
        chromosome,
        position: Number(position),
        referenceAllele,
        alternateAllele,
        variantDescription: description ?? "",
        rsIds: keywords.filter((keyword) => /^rs\d+$/.test(keyword)),
      };
    }
    default:
      return { id, name, description };
  }
};

const exceedsArrayLengthLimit = (array) => {
  const limitLength = 7;
  let exceedsLimit = false;

  if (array.length > limitLength) {
    exceedsLimit = true;
  }
  return exceedsLimit;
};

const stripHighlightTags = (highlight: string): string => highlight.replace(/<\/?em>/g, "");

// Case, spaces and punctuation are ignored: "TNF alpha" equals "TNF-alpha", "IL2" equals "IL-2".
const normaliseText = (text: string): string => text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

const sameText = (a?: string | null, b?: string | null): boolean => {
  if (typeof a !== "string" || typeof b !== "string") return false;
  const normalisedA = normaliseText(a);
  return normalisedA !== "" && normalisedA === normaliseText(b);
};

const toWords = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

// "BRCA1" is in "BRCA1-related cancer predisposition", but "IL2" is not in "IL21 receptor".
const containsWords = (value: string | null | undefined, text: string): boolean => {
  if (typeof value !== "string") return false;
  const words = toWords(text);
  return words !== "" && ` ${toWords(value)} `.includes(` ${words} `);
};

// Long text before the match is cut, so the match stays within the two lines shown.
const MAX_TEXT_BEFORE_MATCH = 30;

const trimBeforeMatch = (highlight: string): string => {
  const matchStart = highlight.indexOf("<em>");
  if (matchStart <= MAX_TEXT_BEFORE_MATCH) return highlight;
  const wordStart = highlight.indexOf(" ", matchStart - MAX_TEXT_BEFORE_MATCH) + 1;
  return `…${highlight.slice(wordStart > 0 && wordStart <= matchStart ? wordStart : matchStart)}`;
};

type MatchableHit = {
  name?: string | null;
  highlights?: string[] | null;
  keywords?: string[] | null;
};

type MatchableItem = {
  symbol?: string | null;
  name?: string | null;
  id?: string | null;
  rsIds?: string[] | null;
};

/**
 * The hit's own synonym that the search term matched, e.g. "<em>Paracetamol</em>" for
 * ACETAMINOPHEN. Only highlights equal to the hit's name or a keyword count: the API also
 * highlights text of other records, e.g. Paracetamol for osteoarthritis (an indication) or for
 * PTGS2 (a target), and description fragments, which would look like synonyms of the hit.
 * Prefers the synonym equal to the search term, then a keyword equal to it (the API can match a
 * keyword without highlighting it, e.g. COX-2 for PTGS2), then the first one. Returns undefined
 * when that match is already visible in the item (its symbol, name, id or rsIds), so a search
 * for a symbol shows nothing extra.
 */
export const getBestMatch = (
  hit: MatchableHit,
  queryString: string | undefined,
  item: MatchableItem
): string | undefined => {
  const keywords = Array.isArray(hit.keywords) ? hit.keywords : [];
  const ownNames = [hit.name, ...keywords];
  // Only exact: "il2" from another record is not IL2RA's own name, though it is in "IL2-RA".
  const highlights = (Array.isArray(hit.highlights) ? hit.highlights : []).filter((highlight) =>
    ownNames.some((value) => sameText(value, stripHighlightTags(highlight)))
  );
  const visible = [item.symbol, item.name, item.id, ...(item.rsIds ?? [])];
  const isVisible = (text: string) =>
    visible.some((value) => sameText(value, text) || containsWords(value, text));
  const exactKeyword = keywords.find((keyword) => sameText(keyword, queryString));
  const best =
    highlights.find((highlight) => sameText(stripHighlightTags(highlight), queryString)) ??
    (exactKeyword ? `<em>${exactKeyword}</em>` : undefined) ??
    highlights[0];
  if (!best || isVisible(stripHighlightTags(best))) return undefined;
  return trimBeforeMatch(best);
};

export const formatSearchData = (unformattedData, queryString?: string) => {
  const formattedData = {};

  Object.entries(unformattedData).forEach(([key, value]) => {
    const typesArray = [];

    value.hits.forEach((i) => {
      const item: MatchableItem & Record<string, unknown> = {
        type: key === "topHit" ? "topHit" : i.entity,
        entity: i.entity,
        ...flattenObj(getHitObject(i)),
      };
      const match = getBestMatch(i, queryString, item);
      typesArray.push(match ? { ...item, match } : item);
    });

    if (typesArray.length > 0) formattedData[key] = typesArray;
  });

  return formattedData;
};

export const containsObject = (obj, list) => {
  for (let i = 0; i < list.length; i++) {
    if (JSON.stringify(list[i]) === JSON.stringify(obj)) {
      return i;
    }
  }

  return -1;
};

export const addSearchToLocalStorage = (item) => {
  const recentItems = JSON.parse(localStorage.getItem("search-history")) || [];
  const newItem = { ...item };
  delete newItem.description;
  // The match depends on the search term, so it would duplicate the same entity in the history.
  delete newItem.match;
  const existingIndex = containsObject(newItem, recentItems);

  if (existingIndex >= 0) {
    recentItems.splice(existingIndex, 1);
  }
  const recentItemsDeepCopy = [...recentItems];
  if (exceedsArrayLengthLimit(recentItemsDeepCopy)) recentItemsDeepCopy.pop();
  if (newItem) {
    recentItemsDeepCopy.unshift(newItem);
    localStorage.setItem("search-history", JSON.stringify(recentItemsDeepCopy));
  }
};

export const clearAllRecent = () => {
  localStorage.removeItem("search-history");
  window.dispatchEvent(new Event("storage"));
};

export const clearRecentItem = (item) => {
  const recentItems = JSON.parse(localStorage.getItem("search-history"));
  const removedItems = [...recentItems];
  const existingIndex = containsObject(item, removedItems);
  removedItems.splice(existingIndex, 1);
  localStorage.setItem("search-history", JSON.stringify(removedItems));
  window.dispatchEvent(new Event("storage"));
  return removedItems;
};

export const getSelectedEntityFilterLength = (obj) => {
  if (!obj) return TOTAL_ENTITIES;
  return Object.values(obj).filter(Boolean).length;
};

export const getSelectedEntityFilter = (obj) => {
  if (!obj) return [];
  return (
    Object.entries(obj)
      .map(([key, value]) => {
        if (value) return key;
      })
      .filter(Boolean) || []
  );
};

export const commaSeparate = format(",");

export const TOTAL_SEARCH_RESULTS = 15;
export const TOTAL_ENTITIES = 5;

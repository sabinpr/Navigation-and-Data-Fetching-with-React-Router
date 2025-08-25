import type { PackageSummary } from "../../api/types/packageSummary";
import { searchPakages } from "../../api/queries/searchPakages";

export interface SearchLoaderResult {
  searchResults: PackageSummary[];
}

export async function searchLoader({
  request,
}: {
  request: Request;
}): Promise<SearchLoaderResult> {
  const { searchParams } = new URL(request.url);
  const term = searchParams.get("term");

  if (!term) {
    throw new Error("Search term must be provided");
  }

  const results = await searchPakages(term);

  return {
    searchResults: results,
  };
}

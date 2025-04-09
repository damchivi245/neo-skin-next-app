/* eslint-disable @typescript-eslint/no-explicit-any */
import aqp from "api-query-params";
import { ProductQuery } from "@/app/types/query";

type PopulateOptions = { path: string };

export function parseQuery(query: ProductQuery) {
  const { filter, sort, skip, limit, population } = aqp(query as any);
  return {
    where: isValidFilter(filter) ? filter : undefined,
    orderBy: sort ? [sort] : undefined,
    skip: typeof skip === "number" ? skip : 0,
    take: typeof limit === "number" ? limit : 20,
    include: parseInclude(population),
  };
}

function isValidFilter(filter: Record<string, any>) {
  return (
    filter && Object.keys(filter).length > 0 && !filter.hasOwnProperty("{}")
  );
}

function parseInclude(population?: string | string[] | PopulateOptions[]) {
  if (!population) return undefined;

  if (Array.isArray(population)) {
    return population.reduce((acc, item) => {
      const key = typeof item === "string" ? item : item.path;
      acc[key] = true;
      return acc;
    }, {} as Record<string, boolean>);
  }

  const key =
    typeof population === "string"
      ? population
      : (population as PopulateOptions).path;

  return { [key]: true };
}

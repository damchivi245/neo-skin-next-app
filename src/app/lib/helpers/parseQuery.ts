/* eslint-disable @typescript-eslint/no-explicit-any */
import aqp from "api-query-params";
import { ProductQuery } from "@/app/types/query";

type PopulateOptions = { path: string };

export function parseQuery(query: ProductQuery) {
  const { filter, sort, skip, limit, population } = aqp(query as any, {
    blacklist: ["skip", "limit", "sort", "population"],
  });

  const fixedFilter = fixNestedFilter(filter);

  return {
    where: isValidFilter(fixedFilter) ? fixedFilter : undefined,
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

function fixNestedFilter(filter: Record<string, any>) {
  if (!filter) return {};

  const fixed: Record<string, any> = {};

  for (const key in filter) {
    let value = filter[key];

    // Bỏ qua nếu value rỗng
    if (value === "" || value === null || value === undefined) {
      continue;
    }
    if (key === "productTitle" && typeof value === "string") {
      fixed[key] = {
        contains: value,
        mode: "insensitive",
      };
      continue;
    }
    // Nếu value là object, replace $in thành in
    if (typeof value === "object" && value !== null) {
      const replaced: Record<string, any> = {};

      for (const subKey in value) {
        if (subKey === "$in") {
          replaced["in"] = value[subKey];
        }
        // ⚡ Bỏ luôn những key như $exists
        else if (subKey === "$exists") {
          continue;
        } else {
          replaced[subKey] = value[subKey];
        }
      }

      value = replaced;
    }

    // Xử lý nested key (relation.field)
    if (key.includes(".")) {
      const [relation, field] = key.split(".");
      fixed[relation] = {
        ...(fixed[relation] || {}),
        [field]: value,
      };
    } else {
      fixed[key] = value;
    }
  }

  return fixed;
}

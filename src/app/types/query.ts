export type ProductQuery = {
  filter?: Record<string, unknown>;
  sort?: string;
  skip?: number;
  limit?: number;
  population?: string | string[];
};

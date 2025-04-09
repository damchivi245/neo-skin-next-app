export type ProductQuery = {
  filter?: Record<string, unknown>;
  sort?: string;
  skip?: number;
  limit?: number;
  population?: string | string[];
};

export type Params = { params: { id: string } };

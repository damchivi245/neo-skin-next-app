export type Address = {
  id?: string | undefined;
  fullName?: string | undefined;
  phone: string;
  postalCode: string;
  street: string;
  state: string;
  city: string;
  country: string;
};

export type AddressesData = {
  data: Address[];
  message: string;
};

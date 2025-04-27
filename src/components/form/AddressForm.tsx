"use client";
import { Box, TextField, Autocomplete } from "@mui/material";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Country,
  State,
  City,
  ICountry,
  IState,
  ICity,
} from "country-state-city";
import { useEffect, useState } from "react";

export const addressSchema = z.object({
  userId: z.string(),
  fullName: z.string().optional(),
  phone: z
    .string()
    .trim()
    .regex(/^\d{10,12}$/, "Invalid phone number"),
  postalCode: z.string().trim().min(5, "Postal code is required"),
  street: z.string().trim().min(1, "Required field"),
  country: z.string().min(1, "Required field"),
  state: z.string().min(1, "Required field"),
  city: z.string().min(1, "Required field"),
});
type AddressForm = z.infer<typeof addressSchema>;

type Props = {
  onCancel?: () => void;
  onSubmitForm: (data: AddressForm) => void;
  loading: boolean;
};

const AddressForm = ({ onCancel, onSubmitForm, loading }: Props) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<AddressForm>({
    resolver: zodResolver(addressSchema),
  });

  const [countries, setCountries] = useState<ICountry[]>([]);
  const [states, setStates] = useState<IState[]>([]);
  const [cities, setCities] = useState<ICity[]>([]);

  const [selectedCountry, setSelectedCountry] = useState<ICountry | null>(null);
  const [selectedState, setSelectedState] = useState<IState | null>(null);
  const [selectedCity, setSelectedCity] = useState<ICity | null>(null);

  // Load all countries
  useEffect(() => {
    setCountries(Country.getAllCountries());
  }, []);

  // Load states of selected country
  useEffect(() => {
    if (selectedCountry) {
      setStates(State.getStatesOfCountry(selectedCountry.isoCode));
    } else {
      setStates([]);
    }
  }, [selectedCountry]);

  // Load cities of selected state
  useEffect(() => {
    if (selectedCountry && selectedState) {
      setCities(
        City.getCitiesOfState(selectedCountry.isoCode, selectedState.isoCode)
      );
    } else {
      setCities([]);
    }
  }, [selectedCountry, selectedState]);

  const onSubmit = async (data: AddressForm) => onSubmitForm(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <TextField
          {...register("userId")}
          error={!!errors.userId}
          helperText={errors.userId?.message}
          hidden
        />

        <Box sx={{ display: "flex", flexDirection: "row", gap: 2 }}>
          <TextField
            fullWidth
            {...register("fullName")}
            error={!!errors.fullName}
            helperText={errors.fullName?.message}
            size="small"
            label="Full Name"
          />
          <TextField
            fullWidth
            {...register("phone")}
            error={!!errors.phone}
            helperText={errors.phone?.message}
            size="small"
            label="Phone"
          />
        </Box>

        <TextField
          {...register("street")}
          error={!!errors.street}
          helperText={errors.street?.message}
          size="small"
          label="Street"
        />
        <TextField
          {...register("postalCode")}
          error={!!errors.postalCode}
          helperText={errors.postalCode?.message}
          size="small"
          label="Postal Code"
        />

        <Box sx={{ display: "flex", flexDirection: "row", gap: 2 }}>
          {" "}
          {/* Country */}
          <Autocomplete
            fullWidth
            options={countries}
            getOptionLabel={(o) => o.name}
            isOptionEqualToValue={(o, v) => o.name === v.name}
            value={selectedCountry}
            onChange={(_, val) => {
              setSelectedCountry(val);
              setSelectedState(null);
              setSelectedCity(null);
              setValue("country", val?.name || "");
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Country"
                size="small"
                error={!!errors.country}
                helperText={errors.country?.message}
              />
            )}
          />
          {/* State */}
          <Autocomplete
            fullWidth
            options={states}
            getOptionLabel={(o) => o.name}
            isOptionEqualToValue={(o, v) => o.name === v.name}
            value={selectedState}
            onChange={(_, val) => {
              setSelectedState(val);
              setSelectedCity(null);
              setValue("state", val?.name || "");
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                label="State"
                size="small"
                error={!!errors.state}
                helperText={errors.state?.message}
              />
            )}
          />
          {/* City */}
          <Autocomplete
            fullWidth
            options={cities}
            getOptionLabel={(o) => o.name}
            isOptionEqualToValue={(o, v) => o.name === v.name}
            value={selectedCity}
            onChange={(_, val) => {
              setSelectedCity(val);
              setValue("city", val?.name || "");
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                label="City / District"
                size="small"
                error={!!errors.city}
                helperText={errors.city?.message}
              />
            )}
          />
        </Box>
      </Box>

      <div className="flex justify-end gap-4 mt-4">
        <button
          className="text-sm text-white rounded-md bg-black px-4 py-2 cursor-pointer transition duration-300 ease-in-out transform hover:bg-gray-800 active:scale-95"
          onClick={onCancel}
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="bg-emerald-500 text-white cursor-pointer px-4 py-2 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed transition duration-300 ease-in-out transform hover:bg-emerald-600 active:scale-95"
        >
          {loading ? " Adding Address..." : " Add Address"}
        </button>
      </div>
    </form>
  );
};

export default AddressForm;

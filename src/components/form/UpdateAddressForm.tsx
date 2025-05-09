"use client";
import { Box, TextField, Autocomplete } from "@mui/material";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Country,
  State,
  City,
  ICountry,
  IState,
  ICity,
} from "country-state-city";
import { useEffect, useState } from "react";
import { Address } from "@/app/types/dataType";
import AddressForm, { addressSchema } from "./AddressForm";

type Props = {
  addressData: Address;
  onCancel: () => void;
  onSubmitForm: (data: AddressForm) => void;
  isSubmitting?: boolean;
};

const UpdateAddressForm = ({ addressData, onCancel, onSubmitForm }: Props) => {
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

  useEffect(() => {
    setCountries(Country.getAllCountries());
  }, []);

  useEffect(() => {
    if (selectedCountry) {
      setStates(State.getStatesOfCountry(selectedCountry.isoCode));
    } else {
      setStates([]);
    }
  }, [selectedCountry]);

  useEffect(() => {
    if (selectedCountry && selectedState) {
      setCities(
        City.getCitiesOfState(selectedCountry.isoCode, selectedState.isoCode)
      );
    } else {
      setCities([]);
    }
  }, [selectedCountry, selectedState]);

  useEffect(() => {
    if (addressData) {
      // Gán giá trị cơ bản
      setValue("userId", addressData.id || "");
      setValue("fullName", addressData.fullName || "");
      setValue("phone", addressData.phone);
      setValue("postalCode", addressData.postalCode);
      setValue("street", addressData.street);
      setValue("country", addressData.country);
      setValue("state", addressData.state);
      setValue("city", addressData.city);

      // Tìm country theo name
      const country = Country.getAllCountries().find(
        (c) => c.name === addressData.country
      );

      setSelectedCountry(country || null);
      if (country) {
        const fetchedStates = State.getStatesOfCountry(country.isoCode);
        setStates(fetchedStates);

        const matchedState = fetchedStates.find(
          (s) => s.name === addressData.state
        );
        setSelectedState(matchedState || null);

        if (matchedState) {
          const fetchedCities = City.getCitiesOfState(
            country.isoCode,
            matchedState.isoCode
          );
          setCities(fetchedCities);

          const matchedCity = fetchedCities.find(
            (c) => c.name === addressData.city
          );
          setSelectedCity(matchedCity || null);
        }
      }
    }
  }, [addressData, setValue]);

  const onSubmit = async (data: AddressForm) => onSubmitForm(data);
  const handleCancel = (e: React.FormEvent) => {
    e.preventDefault();
    onCancel();
  };

  return (
    <div className="space-y-3 font-oxygen">
      <h2 className="text-xl ">Update your address</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <TextField
            {...register("userId")}
            error={!!errors.userId}
            helperText={errors.userId?.message}
            hidden
          />
          <TextField
            {...register("fullName")}
            error={!!errors.fullName}
            helperText={errors.fullName?.message}
            size="small"
            label="Full Name"
          />
          <TextField
            {...register("phone")}
            error={!!errors.phone}
            helperText={errors.phone?.message}
            size="small"
            label="Phone"
          />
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

          {/* Country */}
          <Autocomplete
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

        <div className="flex justify-end gap-4 mt-4">
          <button
            className="text-sm text-white rounded-md bg-black px-4 py-2 cursor-pointer transition duration-300 ease-in-out transform hover:bg-gray-800 active:scale-95"
            onClick={handleCancel}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="bg-emerald-500 text-white cursor-pointer px-4 py-2 rounded-md text-sm disabled:opacity-50 disabled:cursor-not-allowed transition duration-300 ease-in-out transform hover:bg-emerald-600 active:scale-95"
          >
            Edit
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateAddressForm;

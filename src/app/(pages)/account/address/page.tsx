"use client";
import CustomBreadcrumbs from "@/components/Header/Breadcrumbs";
import {
  Box,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Country,
  State,
  City,
  ICity,
  ICountry,
  IState,
} from "country-state-city";
import AddressTable from "@/components/table/AddressTable";

const AddressPage = () => {
  const [openAddAddress, setOpenAddAddress] = useState(false);

  const [countries, setCountries] = useState<ICountry[]>([]);
  const [allStates, setAllStates] = useState<IState[]>([]);
  const [allCities, setAllCities] = useState<ICity[]>([]);

  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  useEffect(() => {
    setCountries(Country.getAllCountries());
    setAllStates(State.getAllStates());
    setAllCities(City.getAllCities());
  }, []);

  const filteredStates = allStates.filter(
    (state) => state.countryCode === selectedCountry
  );

  const filteredCities = allCities.filter(
    (city) =>
      city.countryCode === selectedCountry && city.stateCode === selectedState
  );

  return (
    <div className="h-full p-4 space-y-4 container mx-auto">
      <CustomBreadcrumbs />
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-center">My Addresses</h1>
        <div className="flex items-center justify-between gap-4 font-oxygen">
          <Button
            onClick={() => setOpenAddAddress((prev) => !prev)}
            color="secondary"
            variant="outlined"
          >
            Add a new address
          </Button>
          <Link className="text-xs hover:underline" href={"/account"}>
            Return to account details
          </Link>
        </div>

        <motion.div
          layout="position"
          className="overflow-hidden transition-all duration-300 font-oxygen"
        >
          <AnimatePresence>
            {openAddAddress && (
              <motion.div
                key="add-form"
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 100 }}
                transition={{ duration: 0.3 }}
                className="w-full bg-white p-3"
              >
                <h2 className="text-xl font-bold mb-4">Add New Address</h2>
                <form>
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 2,
                    }}
                  >
                    <TextField size="small" label="Full Name" />
                    <TextField size="small" label="Phone" />
                    <TextField size="small" label="Address" />
                    <TextField size="small" label="Street" />
                    <TextField size="small" label="Postal Code" />

                    {/* Country */}
                    <FormControl size="small" fullWidth>
                      <InputLabel>Country</InputLabel>
                      <Select
                        value={selectedCountry}
                        onChange={(e) => {
                          setSelectedCountry(e.target.value);
                          setSelectedState("");
                          setSelectedCity("");
                        }}
                        label="Country"
                      >
                        {countries.map((c) => (
                          <MenuItem key={c.isoCode} value={c.isoCode}>
                            {c.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>

                    {/* State */}
                    {selectedCountry && (
                      <FormControl size="small" fullWidth>
                        <InputLabel>State</InputLabel>
                        <Select
                          value={selectedState}
                          onChange={(e) => {
                            setSelectedState(e.target.value);
                            setSelectedCity("");
                          }}
                          label="State"
                        >
                          {filteredStates.map((s) => (
                            <MenuItem key={s.isoCode} value={s.isoCode}>
                              {s.name}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    )}

                    {/* City */}
                    {selectedState && (
                      <FormControl size="small" fullWidth>
                        <InputLabel>City</InputLabel>
                        <Select
                          value={selectedCity}
                          onChange={(e) => setSelectedCity(e.target.value)}
                          label="City"
                        >
                          {filteredCities.map((c) => (
                            <MenuItem key={c.name} value={c.name}>
                              {c.name}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    )}
                  </Box>

                  <div className="flex justify-end gap-4 mt-4">
                    <Button
                      variant="contained"
                      color="error"
                      onClick={() => setOpenAddAddress(false)}
                    >
                      Cancel
                    </Button>
                    <Button color="primary" variant="contained">
                      Add Address
                    </Button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <div className="font-oxygen">
          <h1 className="uppercase text-xl">your address</h1>
          <div>
            <AddressTable />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddressPage;

import { useState, useMemo, useEffect } from "react";
import { ChevronLeft, X, Check } from "lucide-react";
import { Checkbox, Input } from "@heroui/react";

export default function LocationDropdown({ onLocationSelect, selectedCities = [], locationData }) {
  const [step, setStep] = useState("countries"); // countries → states → cities
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedState, setSelectedState] = useState(null);
  const [open, setOpen] = useState(false);
  const [tempSelectedCities, setTempSelectedCities] = useState([...selectedCities]);

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    setSearchTerm("");
  }, [step]);

  // Get unique countries from locationData
  const countries = useMemo(() => {
    const all = [...new Set(locationData.map((d) => d.country))].sort();
    return all.filter((c) => c.toLowerCase().includes(searchTerm.toLowerCase())); // 🔹 filter
  }, [locationData, searchTerm]);

  // States
  const states = useMemo(() => {
    if (!selectedCountry) return [];
    const countryData = locationData.find((d) => d.country === selectedCountry);
    if (!countryData) return [];
    const all = [...new Set(countryData.states.map((s) => s.state))].sort();
    return all.filter((s) => s.toLowerCase().includes(searchTerm.toLowerCase())); // 🔹 filter
  }, [selectedCountry, locationData, searchTerm]);

  // Cities
  const cities = useMemo(() => {
    if (!selectedCountry || !selectedState) return [];
    const countryData = locationData.find((d) => d.country === selectedCountry);
    if (!countryData) return [];
    const stateData = countryData.states.find((s) => s.state === selectedState);
    if (!stateData) return [];
    const all = stateData.cities.sort();
    return all.filter((city) => city.toLowerCase().includes(searchTerm.toLowerCase())); // 🔹 filter
  }, [selectedCountry, selectedState, locationData, searchTerm]);

  const handleBack = () => {
    if (step === "cities") {
      setStep("states");
      setSelectedState(null);
    } else if (step === "states") {
      setStep("countries");
      setSelectedCountry(null);
    }
  };

  const handleClose = () => {
    setStep("countries");
    setSelectedCountry(null);
    setSelectedState(null);
    setTempSelectedCities([...selectedCities]); // Reset temp selection to current selection
    setOpen(false);
  };

  const handleCityToggle = (city) => {
    const cityWithLocation = {
      city,
      state: selectedState,
      country: selectedCountry
    };
    
    setTempSelectedCities(prev => {
      const exists = prev.find(c => c.city === city && c.state === selectedState && c.country === selectedCountry);
      if (exists) {
        return prev.filter(c => !(c.city === city && c.state === selectedState && c.country === selectedCountry));
      } else {
        return [...prev, cityWithLocation];
      }
    });
  };

  const handleApplySelection = () => {
    onLocationSelect(tempSelectedCities);
    setOpen(false);
  };

  const handleClearSelection = () => {
    onLocationSelect(tempSelectedCities);
    setOpen(true)
  }

  const isCitySelected = (city) => {
    return tempSelectedCities.some(c => c.city === city && c.state === selectedState && c.country === selectedCountry);
  };

  const getDisplayText = () => {
    const activeList = open ? tempSelectedCities : selectedCities;

    if (activeList.length === 0) return "Select Locations";

    return activeList.map(c => `${c.city}`).join(", ");
  };

  const clearAllSelections = () => {
    setTempSelectedCities([]);
    onLocationSelect([]);
  };

  return (
    <div className="relative flex-1">
      <label className="block text-xs text-gray-500 mb-2">Location</label>
      <div className="relative">
        <button
          className="px-2 w-full sm:px-4 py-2 text-sm font-medium rounded-[14px] 
                     border border-[#D4D4D8] bg-[#F4F4F5] flex items-center justify-between"
          onClick={() => setOpen(!open)}
        >
          <span className="truncate">{getDisplayText()}</span>
          <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
            <path
              d="M4 6l4 4 4-4"
              stroke="#333"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* {selectedCities.length > 0 && (
          <button
            onClick={clearAllSelections}
            className="absolute right-8 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X size={16} />
          </button>
        )} */}
      </div>

      {open && (
        <div className="absolute mt-1 top-full w-full bg-white border border-gray-200 
                        rounded-lg shadow-lg z-50 p-2">
          {/* Header with Back + Close */}
          <div className="flex items-center justify-between border-b pb-2 mb-2">
            <button
              onClick={handleBack}
              disabled={step === "countries"}
              className={`p-1 rounded hover:bg-gray-100 ${
                step === "countries" ? "opacity-30 cursor-not-allowed" : ""
              }`}
            >
              <ChevronLeft size={18} />
            </button>
            <span className="text-sm font-medium capitalize">{step}</span>
            <button onClick={handleClose} className="p-1 rounded hover:bg-gray-100">
              <X size={18}/>
            </button>
          </div>

          {/* Dropdown body */}
          <div className="flex flex-col max-h-64 overflow-y-auto">
            {/* Search bar */}
            <Input
              size="sm"
              radius="md"
              placeholder={`Search ${step}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="mb-2"
              classNames={{
                inputWrapper: "focus:outline-none focus:ring-0 focus:shadow-none",
                input: "focus:outline-none focus:ring-0",
              }}
              endContent={
                searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm("")}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X size={16} />
                  </button>
                )
              }
            />

            <div className="flex flex-col overflow-hidden">
              <div className="space-y-1 mb-3 overflow-y-auto">

                {step === "countries" &&
                  countries.map((c) => (
                    <button
                      key={c}
                      className="flex items-center w-full px-3 py-2 text-sm hover:bg-gray-100 rounded cursor-pointer"
                      onClick={() => {
                        setSelectedCountry(c);
                        setStep("states");
                      }}
                    >
                      {c}
                    </button>
                  ))}
              </div>
            </div>


            <div className="flex flex-col overflow-hidden">
              <div className="space-y-1 mb-3 overflow-y-auto">
                {step === "states" &&
                  states.map((s) => (
                    <button
                      key={s}
                      className="flex items-center w-full px-3 py-2 text-sm hover:bg-gray-100 rounded cursor-pointer"
                      onClick={() => {
                        setSelectedState(s);
                        setStep("cities");
                      }}
                    >
                      {s}
                    </button>
                  ))}
              </div>
            </div>

            {step === "cities" && (
              <div className="flex flex-col overflow-hidden">
                <div className="space-y-1  overflow-y-auto">
                  {cities.map((city) => (
                    <div
                      key={city}
                      className="flex items-center px-3 py-2 text-sm hover:bg-gray-100 rounded cursor-pointer"
                    >
                      <Checkbox
                        radius="md"
                        size="md"
                        isSelected={isCitySelected(city)}
                        onChange={() => handleCityToggle(city)}
                      >
                        <span className="ml-2">{city}</span>
                      </Checkbox>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 🔹 Action buttons: always visible */}
            <div className="flex gap-2">
              <button
                onClick={clearAllSelections}
                className="flex-1 px-3 py-1 rounded-lg border border-[#D4D4D8] bg-[#F4F4F5]"
              >
                Clear All
              </button>
              <button
                onClick={handleApplySelection}
                disabled={tempSelectedCities.length === 0}
                className={`flex-1 px-3 py-1 rounded-lg ${
                  tempSelectedCities.length === 0
                    ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                    : "bg-[#6366F1] text-white"
                }`}
              >
                Apply ({tempSelectedCities.length})
              </button>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}

// import { useState, useMemo } from "react";
// import { ChevronRight, ChevronDown, X } from "lucide-react";
// import { Checkbox, Input } from "@heroui/react";

// export default function LocationDropdown({ onLocationSelect, selectedCities = [], locationData }) {
//   const [open, setOpen] = useState(false);
//   const [tempSelectedCities, setTempSelectedCities] = useState([...selectedCities]);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [expandedCountries, setExpandedCountries] = useState(new Set());
//   const [expandedStates, setExpandedStates] = useState(new Set());

//   // Filter location data based on search
//   const filteredData = useMemo(() => {
//     if (!searchTerm) return locationData;
    
//     const term = searchTerm.toLowerCase();
//     return locationData.map(country => {
//       const matchingStates = country.states
//         .map(state => {
//           const matchingCities = state.cities.filter(city => 
//             city.toLowerCase().includes(term)
//           );
          
//           if (state.state.toLowerCase().includes(term) || matchingCities.length > 0) {
//             return { ...state, cities: matchingCities.length > 0 ? matchingCities : state.cities };
//           }
//           return null;
//         })
//         .filter(Boolean);

//       if (country.country.toLowerCase().includes(term) || matchingStates.length > 0) {
//         return { ...country, states: matchingStates.length > 0 ? matchingStates : country.states };
//       }
//       return null;
//     }).filter(Boolean);
//   }, [locationData, searchTerm]);

//   // Auto-expand when searching
//   useMemo(() => {
//     if (searchTerm) {
//       const countries = new Set(filteredData.map(c => c.country));
//       const states = new Set();
//       filteredData.forEach(country => {
//         country.states.forEach(state => {
//           states.add(`${country.country}-${state.state}`);
//         });
//       });
//       setExpandedCountries(countries);
//       setExpandedStates(states);
//     }
//   }, [searchTerm, filteredData]);

//   const toggleCountry = (country) => {
//     setExpandedCountries(prev => {
//       const next = new Set(prev);
//       if (next.has(country)) {
//         next.delete(country);
//       } else {
//         next.add(country);
//       }
//       return next;
//     });
//   };

//   const toggleState = (country, state) => {
//     const key = `${country}-${state}`;
//     setExpandedStates(prev => {
//       const next = new Set(prev);
//       if (next.has(key)) {
//         next.delete(key);
//       } else {
//         next.add(key);
//       }
//       return next;
//     });
//   };

//   // Check if country/state/city is selected
//   const isCitySelected = (city, state, country) => {
//     return tempSelectedCities.some(c => 
//       c.city === city && c.state === state && c.country === country
//     );
//   };

//   const getStateSelectionState = (stateName, countryName, cities) => {
//     const selectedCount = cities.filter(city => 
//       isCitySelected(city, stateName, countryName)
//     ).length;
    
//     if (selectedCount === 0) return 'none';
//     if (selectedCount === cities.length) return 'all';
//     return 'some';
//   };

//   const getCountrySelectionState = (country) => {
//     const allCities = country.states.flatMap(state => 
//       state.cities.map(city => ({ city, state: state.state, country: country.country }))
//     );
    
//     const selectedCount = allCities.filter(({ city, state }) => 
//       isCitySelected(city, state, country.country)
//     ).length;
    
//     if (selectedCount === 0) return 'none';
//     if (selectedCount === allCities.length) return 'all';
//     return 'some';
//   };

//   // Handle selections
//   const handleCityToggle = (city, state, country) => {
//     const cityObj = { city, state, country };
    
//     setTempSelectedCities(prev => {
//       const exists = prev.find(c => 
//         c.city === city && c.state === state && c.country === country
//       );
      
//       if (exists) {
//         return prev.filter(c => 
//           !(c.city === city && c.state === state && c.country === country)
//         );
//       } else {
//         return [...prev, cityObj];
//       }
//     });
//   };

//   const handleStateToggle = (stateName, countryName, cities) => {
//     const state = getStateSelectionState(stateName, countryName, cities);
    
//     if (state === 'all') {
//       // Deselect all cities in this state
//       setTempSelectedCities(prev => 
//         prev.filter(c => !(c.state === stateName && c.country === countryName))
//       );
//     } else {
//       // Select all cities in this state
//       const newCities = cities.map(city => ({
//         city,
//         state: stateName,
//         country: countryName
//       }));
      
//       setTempSelectedCities(prev => {
//         // Remove existing cities from this state
//         const filtered = prev.filter(c => 
//           !(c.state === stateName && c.country === countryName)
//         );
//         // Add all cities
//         return [...filtered, ...newCities];
//       });
//     }
//   };

//   const handleCountryToggle = (country) => {
//     const state = getCountrySelectionState(country);
    
//     if (state === 'all') {
//       // Deselect all cities in this country
//       setTempSelectedCities(prev => 
//         prev.filter(c => c.country !== country.country)
//       );
//     } else {
//       // Select all cities in this country
//       const allCities = country.states.flatMap(state => 
//         state.cities.map(city => ({
//           city,
//           state: state.state,
//           country: country.country
//         }))
//       );
      
//       setTempSelectedCities(prev => {
//         // Remove existing cities from this country
//         const filtered = prev.filter(c => c.country !== country.country);
//         // Add all cities
//         return [...filtered, ...allCities];
//       });
//     }
//   };

//   const handleApplySelection = () => {
//     onLocationSelect(tempSelectedCities);
//     setOpen(false);
//   };

//   const clearAllSelections = () => {
//     setTempSelectedCities([]);
//   };

//   const handleClose = () => {
//     setTempSelectedCities([...selectedCities]);
//     setOpen(false);
//   };

//   const getSelectedCount = () => {
//     return tempSelectedCities.length;
//   };

//   return (
//     <div className="relative flex-1">
//       <label className="block text-xs text-gray-500 mb-2">Location</label>
//       <div className="relative">
//         <button
//           className="px-2 w-full sm:px-4 py-2 text-sm font-medium rounded-[14px] 
//                      border border-[#D4D4D8] bg-[#F4F4F5] flex items-center justify-between"
//           onClick={() => setOpen(!open)}
//         >
//           <span className="truncate">
//             {selectedCities.length === 0 
//               ? "Select Locations" 
//               : `${selectedCities.length} location${selectedCities.length !== 1 ? 's' : ''} selected`}
//           </span>
//           <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
//             <path
//               d="M4 6l4 4 4-4"
//               stroke="#333"
//               strokeWidth="1.5"
//               strokeLinecap="round"
//               strokeLinejoin="round"
//             />
//           </svg>
//         </button>
//       </div>

//       {open && (
//         <div className="absolute mt-1 top-full w-full bg-white border border-gray-200 
//                         rounded-lg shadow-lg z-20 p-2 max-h-96">
//           {/* Header */}
//           <div className="flex items-center justify-between border-b pb-2 mb-2">
//             <span className="text-sm font-medium">Select Locations</span>
//             <button onClick={handleClose} className="p-1 rounded hover:bg-gray-100">
//               <X size={18}/>
//             </button>
//           </div>

//           {/* Search bar */}
//           <Input
//             size="sm"
//             radius="md"
//             placeholder="Search countries, states, or cities..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="mb-2"
//             classNames={{
//               inputWrapper: "focus:outline-none focus:ring-0 focus:shadow-none",
//               input: "focus:outline-none focus:ring-0",
//             }}
//             endContent={
//               searchTerm && (
//                 <button
//                   type="button"
//                   onClick={() => setSearchTerm("")}
//                   className="text-gray-400 hover:text-gray-600"
//                 >
//                   <X size={16} />
//                 </button>
//               )
//             }
//           />

//           {/* Hierarchical tree */}
//           <div className="max-h-60 overflow-y-auto mb-2">
//             {filteredData.map((country) => {
//               const countryState = getCountrySelectionState(country);
//               const isExpanded = expandedCountries.has(country.country);

//               return (
//                 <div key={country.country} className="mb-1">
//                   {/* Country level */}
//                   <div className="flex items-center hover:bg-gray-50 rounded px-1">
//                     <button
//                       onClick={() => toggleCountry(country.country)}
//                       className="p-1 hover:bg-gray-100 rounded"
//                     >
//                       {isExpanded ? (
//                         <ChevronDown size={16} className="text-gray-600" />
//                       ) : (
//                         <ChevronRight size={16} className="text-gray-600" />
//                       )}
//                     </button>
//                     <Checkbox
//                       radius="md"
//                       size="sm"
//                       isSelected={countryState === 'all'}
//                       isIndeterminate={countryState === 'some'}
//                       onChange={() => handleCountryToggle(country)}
//                     >
//                       <span className="ml-1 font-medium text-sm">{country.country}</span>
//                     </Checkbox>
//                   </div>

//                   {/* States under country */}
//                   {isExpanded && (
//                     <div className="ml-6">
//                       {country.states.map((state) => {
//                         const stateState = getStateSelectionState(
//                           state.state,
//                           country.country,
//                           state.cities
//                         );
//                         const stateKey = `${country.country}-${state.state}`;
//                         const isStateExpanded = expandedStates.has(stateKey);

//                         return (
//                           <div key={state.state} className="mb-1">
//                             {/* State level */}
//                             <div className="flex items-center hover:bg-gray-50 rounded px-1">
//                               <button
//                                 onClick={() => toggleState(country.country, state.state)}
//                                 className="p-1 hover:bg-gray-100 rounded"
//                               >
//                                 {isStateExpanded ? (
//                                   <ChevronDown size={16} className="text-gray-600" />
//                                 ) : (
//                                   <ChevronRight size={16} className="text-gray-600" />
//                                 )}
//                               </button>
//                               <Checkbox
//                                 radius="md"
//                                 size="sm"
//                                 isSelected={stateState === 'all'}
//                                 isIndeterminate={stateState === 'some'}
//                                 onChange={() => handleStateToggle(state.state, country.country, state.cities)}
//                               >
//                                 <span className="ml-1 text-sm">{state.state}</span>
//                               </Checkbox>
//                             </div>

//                             {/* Cities under state */}
//                             {isStateExpanded && (
//                               <div className="ml-6">
//                                 {state.cities.map((city) => (
//                                   <div
//                                     key={city}
//                                     className="flex items-center hover:bg-gray-50 rounded px-1 py-0.5"
//                                   >
//                                     <div className="w-4" /> {/* Spacer for alignment */}
//                                     <Checkbox
//                                       radius="md"
//                                       size="sm"
//                                       isSelected={isCitySelected(city, state.state, country.country)}
//                                       onChange={() => handleCityToggle(city, state.state, country.country)}
//                                     >
//                                       <span className="ml-1 text-sm text-gray-700">{city}</span>
//                                     </Checkbox>
//                                   </div>
//                                 ))}
//                               </div>
//                             )}
//                           </div>
//                         );
//                       })}
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>

//           {/* Action buttons */}
//           <div className="flex gap-2 pt-2 border-t">
//             <button
//               onClick={clearAllSelections}
//               className="flex-1 px-3 py-1.5 text-sm rounded-lg border border-[#D4D4D8] bg-[#F4F4F5] hover:bg-gray-200"
//             >
//               Clear All
//             </button>
//             <button
//               onClick={handleApplySelection}
//               disabled={tempSelectedCities.length === 0}
//               className={`flex-1 px-3 py-1.5 text-sm rounded-lg ${
//                 tempSelectedCities.length === 0
//                   ? "bg-gray-300 text-gray-600 cursor-not-allowed"
//                   : "bg-[#6366F1] text-white hover:bg-[#5558E3]"
//               }`}
//             >
//               Apply ({getSelectedCount()})
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
import React, { useMemo, useState } from 'react';
import { MapPin, Home, IndianRupee, Filter, Bed } from 'lucide-react';
import CheckboxMultiSelect, { Option } from './inputs/CheckboxMultiSelect';
import SingleSelect from './inputs/SingleSelect';

interface FilterProps {
  onFilterChange: (filters: any) => void;
  currentType?: 'buy' | 'rent';
  locations?: string[];
}

type Filters = {
  location: string[];
  propertyType: '' | 'Type' | 'Residential' | 'Commercial';
  subType: string[];
  priceRange: string[];
  bedrooms: string[];
  furnishing: string[];         // rent
  constructionStatus: string[]; // sale
};

const PropertyFilters: React.FC<FilterProps> = ({ onFilterChange, currentType = 'buy', locations: locationsProp = [] }) => {
  const [filters, setFilters] = useState<Filters>({
    location: [],
    propertyType: 'Type',
    subType: [],
    priceRange: [],
    bedrooms: [],
    furnishing: [],
    constructionStatus: [],
  });

  const locations: Option[] = useMemo(() => {
    return locationsProp.map((l) => ({ value: l, label: l }));
  }, [locationsProp]);

  const propertyTypes: { value: Filters['propertyType']; label: string }[] = [
    { value: 'Type', label: 'Type' },
    { value: 'Residential', label: 'Residential' },
    { value: 'Commercial', label: 'Commercial' },
  ];

  const residentialSubTypes = [
    'Apartment/Flat',
    'Independent House/Villa',
    'Builder Floor',
    'Penthouse',
    'Studio Apartment',
    'Service Apartment',
    'Residential Plot',
    'Boys PG',
    'Girls PG',
    'Co-ed PG',
    'Family PG',
    'Working Professional PG',
    'Student PG',
  ].map((s) => ({ value: s, label: s }));

  const commercialSubTypes = [
    'Office Space',
    'Shop/Showroom',
    'Warehouse/Godown',
    'Commercial Plot',
    'Retail Space',
    'Industrial Space',
  ].map((s) => ({ value: s, label: s }));

  const bedroomOptions = ['1 BHK', '2 BHK', '3 BHK', '4 BHK', '5+ BHK'].map((s) => ({ value: s, label: s }));

  const furnishingOptions = ['Fully Furnished', 'Semi Furnished', 'Unfurnished'].map((s) => ({ value: s, label: s }));

  const constructionOptions = ['Ready to move', 'New launch', 'Under construction'].map((s) => ({ value: s, label: s }));

  const buyPriceRanges = [
    'Under ₹50 Lakhs',
    '₹50L - ₹1 Cr',
    '₹1 Cr - ₹2 Cr',
    '₹2 Cr - ₹5 Cr',
    'Above ₹5 Cr',
  ].map((s) => ({ value: s, label: s }));

  const rentPriceRanges = [
    'Under ₹10,000',
    '₹10,000 - ₹20,000',
    '₹20,000 - ₹30,000',
    '₹30,000 - ₹50,000',
    '₹50,000 - ₹80,000',
    '₹80,000 - ₹1,50,000',
    'Above ₹1,50,000',
  ].map((s) => ({ value: s, label: s }));

  const priceRanges = currentType === 'rent' ? rentPriceRanges : buyPriceRanges;

  const propagate = (next: Partial<Filters>) => {
    const updated = { ...filters, ...next };
    setFilters(updated);
    onFilterChange(updated);
  };

  const handlePropertyTypeChange = (value: Filters['propertyType']) => {
    const reset: Partial<Filters> = { propertyType: value, subType: [] };
    if (value === 'Commercial') {
      reset.bedrooms = [];
    }
    propagate(reset);
  };

  return (
    <div className="bg-white shadow-lg rounded-lg p-4 md:p-6 -mt-4 md:-mt-8 relative z-10 mx-2 md:mx-8">
      <div className="flex items-center mb-4">
        <Filter className="w-5 h-5 text-purple-900 mr-2" />
        <h3 className="text-base md:text-lg font-semibold text-gray-800">Find Your Dream Property</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
        {/* Location multi-select with search */}
        <CheckboxMultiSelect
          icon={<MapPin className="w-4 h-4" />}
          options={locations}
          selectedValues={filters.location}
          onChange={(vals) => propagate({ location: vals })}
          placeholder="All Locations"
          className=""
        />

        {/* Property Type single-select */}
        <SingleSelect
          icon={<Home className="w-4 h-4" />}
          options={propertyTypes}
          value={filters.propertyType}
          onChange={(v) => handlePropertyTypeChange(v as Filters['propertyType'])}
          placeholder="Type"
        />

        {/* Sub Type multi-select */}
        <CheckboxMultiSelect
          icon={<Home className="w-4 h-4" />}
          options={filters.propertyType === 'Residential' ? residentialSubTypes : filters.propertyType === 'Commercial' ? commercialSubTypes : []}
          selectedValues={filters.subType}
          onChange={(vals) => propagate({ subType: vals })}
          placeholder="Sub Type"
          disabled={!filters.propertyType || filters.propertyType === 'Type'}
        />

        {/* Price Range multi-select */}
        <CheckboxMultiSelect
          icon={<IndianRupee className="w-4 h-4" />}
          options={priceRanges}
          selectedValues={filters.priceRange}
          onChange={(vals) => propagate({ priceRange: vals })}
          placeholder={currentType === 'rent' ? 'All Rent Prices' : 'All Prices'}
        />

        {/* Bedrooms multi-select - hidden for Commercial */}
        {filters.propertyType !== 'Commercial' && (
          <CheckboxMultiSelect
            icon={<Bed className="w-4 h-4" />}
            options={bedroomOptions}
            selectedValues={filters.bedrooms}
            onChange={(vals) => propagate({ bedrooms: vals })}
            placeholder="Any Bedrooms"
            disabled={!filters.propertyType || filters.propertyType === 'Type'}
          />
        )}

        {/* Conditional: Construction (sale) or Furnishing (rent) multi-select */}
        {currentType === 'buy' ? (
          <CheckboxMultiSelect
            icon={<Home className="w-4 h-4" />}
            options={constructionOptions}
            selectedValues={filters.constructionStatus}
            onChange={(vals) => propagate({ constructionStatus: vals })}
            placeholder="All Construction Status"
            disabled={!filters.propertyType || filters.propertyType === 'Type'}
          />
        ) : (
          <CheckboxMultiSelect
            icon={<Home className="w-4 h-4" />}
            options={furnishingOptions}
            selectedValues={filters.furnishing}
            onChange={(vals) => propagate({ furnishing: vals })}
            placeholder="All Furnishing"
            disabled={!filters.propertyType || filters.propertyType === 'Type'}
          />
        )}

        {/* Search Button */}
        <button
          type="button"
          onClick={() => onFilterChange(filters)}
          className="bg-purple-900 hover:bg-purple-800 text-white px-4 md:px-6 py-2.5 md:py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2 col-span-full sm:col-span-2 lg:col-span-1 text-sm md:text-base"
        >
          <Filter className="w-4 h-4" />
          <span>Search</span>
        </button>
      </div>
    </div>
  );
};

export default PropertyFilters;


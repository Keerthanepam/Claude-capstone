export function filterAccommodations(accommodations, selectedAmenities = [], selectedPropertyTypes = []) {
  const amenities = Array.isArray(selectedAmenities) ? selectedAmenities : [];
  const propertyTypes = Array.isArray(selectedPropertyTypes) ? selectedPropertyTypes : [];

  return accommodations.filter((accommodation) => {
    const matchesAmenities = amenities.every((amenity) =>
      accommodation.amenities.includes(amenity)
    );
    const matchesPropertyType = propertyTypes.length === 0 ||
      propertyTypes.includes(accommodation.propertyType);

    return matchesAmenities && matchesPropertyType;
  });
}

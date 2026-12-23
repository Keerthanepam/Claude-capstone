import { accommodations, AMENITIES, PROPERTY_TYPES } from './data/accommodations.js';
import { filterAccommodations } from './domain/filter.js';
import { renderFilterPanel } from './ui/filterPanel.js';
import { renderResults } from './ui/resultsList.js';

const filterPanel = document.querySelector('#filter-panel');
const resultsList = document.querySelector('#results-list');

let selectedAmenities = [];
let selectedPropertyTypes = [];

function updateResults() {
  const matches = filterAccommodations(accommodations, selectedAmenities, selectedPropertyTypes);
  renderResults(resultsList, matches);
}

renderFilterPanel(filterPanel, AMENITIES, PROPERTY_TYPES, ({ selectedAmenities: amenities, selectedPropertyTypes: types }) => {
  selectedAmenities = amenities;
  selectedPropertyTypes = types;
  updateResults();
});

updateResults();

export function renderFilterPanel(container, amenities, propertyTypes, onChange) {
  container.replaceChildren();

  const fields = [
    { legend: 'Amenities', name: 'amenities', options: amenities },
    { legend: 'Property Type', name: 'propertyTypes', options: propertyTypes }
  ];

  fields.forEach(({ legend, name, options }) => {
    const fieldset = document.createElement('fieldset');
    const legendElement = document.createElement('legend');
    legendElement.textContent = legend;
    fieldset.append(legendElement);

    options.forEach((option) => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.name = name;
      input.value = option;
      label.append(input, document.createTextNode(option));
      fieldset.append(label);
    });

    container.append(fieldset);
  });

  const resetButton = document.createElement('button');
  resetButton.type = 'button';
  resetButton.id = 'reset-filters';
  resetButton.textContent = 'Reset filters';
  container.append(resetButton);

  container.addEventListener('change', (event) => {
    if (event.target.matches('input[type="checkbox"]')) onChange(readSelections(container));
  });
  resetButton.addEventListener('click', () => {
    container.querySelectorAll('input[type="checkbox"]').forEach((input) => { input.checked = false; });
    onChange({ selectedAmenities: [], selectedPropertyTypes: [] });
  });
}

function readSelections(container) {
  return {
    selectedAmenities: [...container.querySelectorAll('input[name="amenities"]:checked')].map((input) => input.value),
    selectedPropertyTypes: [...container.querySelectorAll('input[name="propertyTypes"]:checked')].map((input) => input.value)
  };
}

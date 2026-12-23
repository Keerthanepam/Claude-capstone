export function renderResults(container, results) {
  container.replaceChildren();

  if (results.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = 'No accommodations match your selected filters.';
    empty.setAttribute('role', 'status');
    container.append(empty);
    return;
  }

  results.forEach((accommodation) => {
    const card = document.createElement('article');
    card.className = 'accommodation-card';

    const title = document.createElement('h2');
    title.textContent = accommodation.name;
    const type = document.createElement('p');
    type.textContent = accommodation.propertyType;
    const location = document.createElement('p');
    location.textContent = accommodation.location;
    const amenities = document.createElement('p');
    amenities.textContent = accommodation.amenities.join(', ');

    card.append(title, type, location, amenities);
    container.append(card);
  });
}

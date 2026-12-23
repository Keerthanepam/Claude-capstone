export const AMENITIES = ['Free Wi-Fi', 'Breakfast Included'];
export const PROPERTY_TYPES = ['Hotel', 'Villa'];

export const accommodations = Object.freeze([
  Object.freeze({ id: 'h1', name: 'Harbor Hotel', propertyType: 'Hotel', amenities: Object.freeze(['Free Wi-Fi', 'Breakfast Included']), location: 'Seattle' }),
  Object.freeze({ id: 'h2', name: 'City Center Hotel', propertyType: 'Hotel', amenities: Object.freeze(['Free Wi-Fi']), location: 'Boston' }),
  Object.freeze({ id: 'v1', name: 'Seaside Villa', propertyType: 'Villa', amenities: Object.freeze(['Breakfast Included']), location: 'San Diego' }),
  Object.freeze({ id: 'h3', name: 'Lakeside Hotel', propertyType: 'Hotel', amenities: Object.freeze(['Breakfast Included']), location: 'Chicago' })
]);

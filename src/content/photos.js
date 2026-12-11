export const photos = {
  arrival: { file: 'mandap-hall', category: 'Weddings', title: 'A mandap in the wedding hall', alt: 'A chandelier-lit Indian wedding hall with a carved wooden mandap draped in jasmine, marigolds and red roses.' },
  aisle: { file: 'north-indian-entrance', category: 'Weddings', title: 'North Indian entrance', alt: 'Carved heritage wedding entrance with marigold torans, drapes, and brass urlis.' },
  chhatri: { file: 'haldi-chhatri', category: 'Haldi & mehendi', title: 'Chhatris in the courtyard', alt: 'Embroidered parasols frame a yellow gadda, marigold strings and vivid pink and green drapes.' },
  mandap: { file: 'mandap-courtyard', category: 'Weddings', title: 'The palace mandap', alt: 'An ivory and blush floral mandap framed by carved sandstone arches.' },
  birthday: { file: 'birthday-aangan', category: 'Birthdays', title: 'A courtyard birthday', alt: 'A birthday cake sits under a pink and saffron canopy beside balloons, wrapped gifts and a play tent.' },
  sangeet: { file: 'sangeet-night', category: 'Weddings', title: 'A night of music', alt: 'A sangeet stage beneath a golden chandelier, surrounded by candlelight.' },
  lawn: { file: 'mehendi-lawn', category: 'Haldi & mehendi', title: 'Marigolds on the lawn', alt: 'Marigold garlands, yellow drapes and polished brass around a sunlit mehendi lounge.' },
  dining: { file: 'dining-reception', category: 'Weddings', title: 'Dinner in the garden', alt: 'Crystal glasses and garden roses along an outdoor reception table.' },
};
export const photoUrl = photo => '/assets/images/' + photo.file + '.jpg';
export const sceneNumber = index => String(index + 1).padStart(2, '0');

export const properties = [
  {
    id: 1,
    title: "Modern Luxury Villa",
    price: "$1,250,000",
    location: "Beverly Hills, CA",
    bedrooms: 5,
    bathrooms: 4,
    area: "4,200 sqft",
    image: "/assets/images/property1.jpg",
    type: "For Sale",
    featured: true,
    description: "Stunning modern villa with panoramic views, pool, and premium finishes throughout."
  },
  {
    id: 2,
    title: "Downtown Penthouse",
    price: "$850,000",
    location: "Downtown, LA",
    bedrooms: 3,
    bathrooms: 2,
    area: "2,100 sqft",
    image: "/assets/images/property2.jpg",
    type: "For Sale",
    featured: false,
    description: "Contemporary penthouse with city views, open concept living, and premium amenities."
  },
  {
    id: 3,
    title: "Beachfront Paradise",
    price: "$2,100,000",
    location: "Malibu, CA",
    bedrooms: 4,
    bathrooms: 3,
    area: "3,200 sqft",
    image: "/assets/images/property3.jpg",
    type: "For Sale",
    featured: true,
    description: "Direct beach access with stunning ocean views, private pool, and modern design."
  },
  {
    id: 4,
    title: "Family Dream Home",
    price: "$625,000",
    location: "Pasadena, CA",
    bedrooms: 4,
    bathrooms: 2,
    area: "2,400 sqft",
    image: "/assets/images/property4.jpg",
    type: "For Sale",
    featured: false,
    description: "Perfect family home with large backyard, great schools, and quiet neighborhood."
  },
  {
    id: 5,
    title: "Luxury Sky Penthouse",
    price: "$1,800,000",
    location: "Downtown, LA",
    bedrooms: 3,
    bathrooms: 3,
    area: "3,500 sqft",
    image: "/assets/images/property5.jpg",
    type: "For Sale",
    featured: true,
    description: "Spectacular 360-degree views, premium finishes, and exclusive rooftop terrace."
  },
  {
    id: 6,
    title: "Suburban Estate",
    price: "$550,000",
    location: "Irvine, CA",
    bedrooms: 4,
    bathrooms: 3,
    area: "2,800 sqft",
    image: "/assets/images/property6.jpg",
    type: "For Sale",
    featured: false,
    description: "Beautiful estate in a peaceful neighborhood with top-rated schools and parks."
  }
];

export const featuredProperties = properties.filter(p => p.featured);

export const propertyTypes = [
  { label: 'All Properties', value: 'all' },
  { label: 'For Sale', value: 'For Sale' },
  { label: 'For Rent', value: 'For Rent' }
];
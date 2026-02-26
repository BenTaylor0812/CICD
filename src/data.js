import tour1 from './images/tour-1.jpeg'
import tour2 from './images/tour-2.jpeg'
import tour3 from './images/tour-3.jpeg'
import tour4 from './images/tour-4.jpeg'

export const pagelinks = [
  { id: 0, href: '#home', text: 'home' },
  { id: 1, href: '#about', text: 'about' },
  { id: 2, href: '#services', text: 'services' },
  { id: 3, href: '#tours', text: 'tours' },
]

export const navIcons = [
  {
    id: 0,
    href: 'https://www.facebook.com',
    target: '_blank',
    icon_name: 'fa-facebook',
  },
  {
    id: 1,
    href: 'https://www.twitter.com',
    target: '_blank',
    icon_name: 'fa-twitter',
  },
  {
    id: 2,
    href: 'https://www.squarespace.com',
    target: '_blank',
    icon_name: 'fa-squarespace',
  },
]

export const ToursData = [
  {
    id: 0,
    title: 'Tibet Adventure',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.',
    date: 'august 26th, 2020',
    country: 'china',
    duration: 6,
    price: 2100,
    img: tour1,
  },
  {
    id: 1,
    title: 'Best of Java',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.',
    date: 'october 1st, 2020',
    country: 'indonesia',
    duration: 11,
    price: 1400,
    img: tour2,
  },
  {
    id: 2,
    title: 'Explore Hong Kong',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.',
    date: 'september 15th, 2020',
    country: 'hong kong',
    duration: 8,
    price: 2100,
    img: tour3,
  },
  {
    id: 3,
    title: 'Kenya Highlights',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cumque vitae tempore voluptatum maxime reprehenderit eum quod exercitationem fugit, qui corporis.',
    date: 'december 5th, 2020',
    country: 'kenya',
    duration: 20,
    price: 3300,
    img: tour4,
  },
]

export const servicesData = [
  {
    id: 0,
    title: 'saving money',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, officia.',
    icon_name: 'fa-wallet',
  },
  {
    id: 1,
    title: 'endless hiking',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, officia.',
    icon_name: 'fa-tree',
  },
  {
    id: 2,
    title: 'amazing comfort',
    text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, officia.',
    icon_name: 'fa-socks',
  },
]

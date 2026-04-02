import img1 from "../assets/secondevent2.jpg"
import img2 from "../assets/secondevent3.jpg"
import img3 from "../assets/secondevent4.jpg"
import img4 from "../assets/group1.jpg"
import img5 from "../assets/group2.jpg"
import img6 from "../assets/group3.jpg"
import vid1 from "../assets/group1.MP4"

export const galleryCategories = [
  { id: 'all', label: 'All Archives' },
  { id: 'dj', label: 'DJ Sets' },
  { id: 'crowd', label: 'Crowd' },
  { id: 'bts', label: 'Behind the Scenes' },
]

export const galleryItems = [
  {
    id: 'g1',
    category: 'dj',
    type: 'image',
    src: img1,
    alt: 'DJ mixer close-up',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'g2',
    category: 'crowd',
    type: 'image',
    src: img2,
    alt: 'Festival crowd',
    span: 'md:col-span-1',
  },
  {
    id: 'g3',
    category: 'crowd',
    type: 'image',
    src: img3,
    alt: 'Headphones',
    span: 'md:col-span-1',
  },
  {
    id: 'g4',
    category: 'crowd',
    type: 'image',
    src: img4,
    alt: 'DJ performing',
    span: 'md:col-span-1',
  },
  {
    id: 'g5',
    category: 'crowd',
    type: 'image',
    src: img5,
    alt: 'Vinyl record',
    span: 'md:col-span-1',
  },
  {
    id: 'g7',
    category: 'bts',
    type: 'video',
    src: vid1,
    poster: img6,
    alt: 'Session clip',
    span: 'md:col-span-3',
  },
]

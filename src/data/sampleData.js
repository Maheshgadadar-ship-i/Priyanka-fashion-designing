// ===== Sample Data for the Fashion Design Website =====

export const designTypes = [
  { value: 'Bridal Gown', label: '👗 Bridal Gown', icon: '👗' },
  { value: 'Evening Dress', label: '✨ Evening Dress', icon: '✨' },
  { value: 'Casual Wear', label: '👕 Casual Wear', icon: '👕' },
  { value: 'Traditional Outfit', label: '🪷 Traditional / Ethnic', icon: '🪷' },
  { value: 'Formal Suit', label: '🤵 Formal Suit', icon: '🤵' },
  { value: 'Lehenga', label: '💃 Lehenga', icon: '💃' },
  { value: 'Saree Blouse', label: '🧵 Saree Blouse', icon: '🧵' },
  { value: 'Kids Wear', label: '👶 Kids Wear', icon: '👶' },
  { value: 'Accessories', label: '👜 Accessories', icon: '👜' },
  { value: 'Other', label: '🎨 Custom / Other', icon: '🎨' },
];

export const fabricTypes = [
  'Silk', 'Satin', 'Chiffon', 'Georgette', 'Cotton', 'Linen',
  'Velvet', 'Organza', 'Crepe', 'Tulle', 'Lace', 'Denim',
  'Brocade', 'Net', 'Rayon', 'Polyester', 'Other'
];

export const sizes = [
  'XS (Extra Small)', 'S (Small)', 'M (Medium)', 'L (Large)',
  'XL (Extra Large)', 'XXL (2XL)', 'XXXL (3XL)', 'Custom Measurements'
];

export const budgetRanges = [
  '₹400 - ₹1,000',
  '₹1,000 - ₹3,000',
  '₹3,000 - ₹5,000',
  '₹5,000 - ₹10,000',
  '₹10,000 - ₹20,000',
  '₹20,000 - ₹50,000',
  '₹50,000+',
  'Flexible / Open Budget'
];

export const referenceStyles = [
  'Minimalist & Clean',
  'Bohemian & Flowy',
  'Glamorous & Bold',
  'Vintage & Retro',
  'Contemporary & Modern',
  'Traditional & Classic',
  'Avant‑Garde & Experimental',
  'Streetwear & Urban',
  'Romantic & Delicate',
  'Other'
];

export const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Bride',
    text: 'Priyanka Fashion Designing turned my dream bridal lehenga into reality. The attention to detail was extraordinary — every stitch was perfect.',
    rating: 5,
    avatar: '👰'
  },
  {
    id: 2,
    name: 'Ananya Reddy',
    role: 'Fashion Blogger',
    text: 'I\'ve worked with many designers, but the team at Priyanka Fashion Designing truly understands modern fashion. My custom evening gown was a showstopper!',
    rating: 5,
    avatar: '💅'
  },
  {
    id: 3,
    name: 'Rahul Kapoor',
    role: 'Entrepreneur',
    text: 'Got a bespoke suit crafted for my company launch event. The fit, fabric, and finish were all world-class. Highly recommend!',
    rating: 5,
    avatar: '🤵'
  },
  {
    id: 4,
    name: 'Meera Patel',
    role: 'Art Director',
    text: 'The online design request process was seamless. I sent my ideas, and they delivered something even better than I imagined.',
    rating: 4,
    avatar: '🎨'
  },
];

export const features = [
  {
    icon: '✂️',
    title: 'Custom Designs',
    description: 'Every piece is uniquely crafted to match your vision, body type, and personal style.'
  },
  {
    icon: '🧵',
    title: 'Premium Fabrics',
    description: 'We source the finest fabrics from around the world — silk, chiffon, brocade, and more.'
  },
  {
    icon: '📐',
    title: 'Perfect Fit',
    description: 'Precision measurements and multiple fittings ensure your outfit fits like a glove.'
  },
  {
    icon: '🚚',
    title: 'Doorstep Delivery',
    description: 'Your custom creation is carefully packaged and delivered right to your doorstep.'
  },
  {
    icon: '💬',
    title: 'Design Consultations',
    description: 'Free one-on-one consultations with our expert designers to refine your vision.'
  },
  {
    icon: '🔄',
    title: 'Alterations Included',
    description: 'Post-delivery alterations included at no extra cost for the perfect finish.'
  },
];

export const galleryImages = [
  { id: 1, category: 'Bridal', title: 'Royal Bridal Lehenga', color: '#c8956c', image: '/images/gallery/bridal_lehenga_1773232595033.png' },
  { id: 2, category: 'Evening', title: 'Midnight Elegance Gown', color: '#8b6f5c', image: '/images/gallery/evening_gown_1773232618135.png' },
  { id: 3, category: 'Traditional', title: 'Heritage Silk Saree', color: '#a0714e', image: '/images/gallery/traditional_saree_1773232640920.png' },
  { id: 4, category: 'Formal', title: 'Classic Tailored Suit', color: '#6b6560', image: '/images/gallery/formal_suit_1773232660133.png' },
  { id: 5, category: 'Casual', title: 'Boho Chic Collection', color: '#dbb59a', image: '/images/gallery/casual_boho_1773232680816.png' },
  { id: 6, category: 'Evening', title: 'Golden Hour Dress', color: '#d4a574', image: '/images/gallery/golden_hour_dress_1773232696516.png' },
];

export const stats = [
  { number: '5000+', label: 'Designs Delivered' },
  { number: '98%', label: 'Client Satisfaction' },
  { number: '15+', label: 'Years Experience' },
  { number: '50+', label: 'Expert Designers' },
];

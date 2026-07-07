export const navItems = [
  { label: 'Home', path: '/' },
  {
    label: 'Dog Supplies UK',
    path: '/category/dog-supplies',
    children: [
      { label: 'Best Dog Toys UK', path: '/category/dog-toys' },
      { label: 'Best Dog Beds UK', path: '/category/dog-beds' },
      { label: 'Best Dog Collars and Leashes UK', path: '/category/dog-collars' },
      { label: 'Best Dog Bowls UK', path: '/category/dog-bowls' },
      { label: 'Best Dog Grooming UK', path: '/category/dog-grooming' },
      { label: 'Dog Training UK', path: '/category/dog-training' },
      { label: 'Dog Health Care UK', path: '/category/dog-health' },
      { label: 'Best Dog Food', path: '/category/dog-food' },
    ],
  },
  {
    label: 'Cat Supplies UK',
    path: '/category/cat-supplies',
    children: [
      { label: 'Best Cat Toys UK', path: '/category/cat-toys' },
      { label: 'Best Cat Beds UK', path: '/category/cat-beds' },
      { label: 'Best Cat Collars UK', path: '/category/cat-collars' },
      { label: 'Best Cat Scratching Posts UK', path: '/category/cat-scratching-posts' },
      { label: 'Best Cat Litter Trays UK', path: '/category/cat-litter-trays' },
      { label: 'Best Cat Grooming UK', path: '/category/cat-grooming' },
      { label: 'Best Cat Food UK', path: '/category/cat-food' },
      { label: 'Cat Health Care UK', path: '/category/cat-health' },
      { label: 'Kitten Care UK Guide', path: '/category/kitten-care' },
    ],
  },
  {
    label: 'Fish Supplies UK',
    path: '/category/fish-supplies',
    children: [
      { label: 'Fish Tanks and Aquariums', path: '/category/fish-tanks' },
      { label: 'Best Aquarium Decorations UK', path: '/category/aquarium-decor' },
      { label: 'Aquarium Heaters and Lights', path: '/category/aquarium-lighting' },
      { label: 'Fish Tank Filters and Pumps', path: '/category/aquarium-filters' },
      { label: 'Aquarium Water Treatment and Testing', path: '/category/aquarium-water' },
      { label: 'Best Fish Food UK', path: '/category/fish-food' },
      { label: 'Aquarium Setup Guide', path: '/category/aquarium-setup' },
      { label: 'Fish Health UK Guide', path: '/category/fish-health' },
      { label: 'Fish Species Guide UK', path: '/category/fish-species' },
    ],
  },
  {
    label: 'Small Pet Supplies UK',
    path: '/category/small-pet-supplies',
    children: [
      { label: 'Best Rabbit Food UK', path: '/category/rabbit-food' },
      { label: 'Best Small Pet Bedding UK', path: '/category/small-pet-bedding' },
      { label: 'Best Rabbit Hutches & Small Pet Cages UK', path: '/category/rabbit-hutches' },
      { label: 'Best Small Pet Toys & Chews UK', path: '/category/small-pet-toys' },
      { label: 'Small Pet Health & Grooming Guide UK', path: '/category/small-pet-health' },
    ],
  },
  { label: 'Pet Food Calculator', path: '/pet-food-calculator' },
  { label: 'UK Pet Statistics', path: '/uk-pet-statistics' },
  { label: 'Dog Breed Quiz', path: '/dog-breed-quiz' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
];

export const socialLinks = [
  { label: 'Facebook', url: 'https://facebook.com', icon: 'f' },
  { label: 'Twitter', url: 'https://twitter.com', icon: '𝕏' },
  { label: 'Pinterest', url: 'https://pinterest.com', icon: 'P' },
  { label: 'Instagram', url: 'https://instagram.com', icon: '◎' },
  { label: 'YouTube', url: 'https://youtube.com', icon: '▶' },
  { label: 'TikTok', url: 'https://tiktok.com', icon: '♪' },
];

export const footerColumns = {
  company: {
    title: 'Company',
    links: [
      { label: 'Blog', path: '/blog' },
      { label: 'Contact Us', path: '/contact' },
      { label: 'About Us', path: '/about' },
      { label: 'Affiliate Disclosure', path: '/affiliate-disclosure' },
      { label: 'Our Editorial Mission', path: '/editorial-mission' },
      { label: 'How We Evaluate Pet Products', path: '/how-we-evaluate' },
      { label: 'How We Research Pet Products', path: '/how-we-research' },
      { label: 'How We Create and Verify Content', path: '/how-we-verify' },
    ],
  },
  shop: {
    title: 'Shop by Pet',
    links: [
      { label: 'Dog Supplies UK', path: '/category/dog-supplies' },
      { label: 'Cat Supplies UK', path: '/category/cat-supplies' },
      { label: 'Fish Supplies UK', path: '/category/fish-supplies' },
      { label: 'Small Pet Supplies UK', path: '/category/small-pet-supplies' },
    ],
  },
  policies: {
    title: 'Policies',
    links: [
      { label: 'Privacy Policy', path: '/privacy-policy' },
      { label: 'Cookie Policy', path: '/cookie-policy' },
      { label: 'Terms & Conditions', path: '/terms' },
      { label: 'Fact-Checking Policy', path: '/fact-checking-policy' },
      { label: 'Our Editorial Process', path: '/editorial-process' },
      { label: 'Corrections and Updates Policy', path: '/corrections-policy' },
    ],
  },
};

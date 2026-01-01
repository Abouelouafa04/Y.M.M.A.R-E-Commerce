/**
 * @typedef {Object} Product
 * @property {number} id
 * @property {string} title
 * @property {number} price
 * @property {string} category
 * @property {string} image
 * @property {number} rating
 * @property {number} reviews
 * @property {string} [description] - AI generated description
 */

/**
 * @typedef {Object} NavItem
 * @property {string} label
 * @property {string} href
 * @property {string} slug - Added for routing
 */

/**
 * @type {NavItem[]}
 */
export const CATEGORIES = [
  { label: 'Électronique', href: '/category/electronics', slug: 'electronics' },
  { label: 'Vêtements', href: '/category/fashion', slug: 'fashion' },
  { label: 'Maison', href: '/category/home', slug: 'home' },
  { label: 'Sports', href: '/category/sports', slug: 'sports' },
  { label: 'Beauté', href: '/category/beauty', slug: 'beauty' },
];

export const Product = {};
export const NavItem = {};

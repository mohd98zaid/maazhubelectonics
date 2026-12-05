import { siteMeta } from '@/lib/siteMeta';

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface FooterLinkGroup {
  title: string;
  links: NavLinkItem[];
}

const rawSellerWhatsApp = import.meta.env.VITE_SELLER_WHATSAPP?.trim();
export const SELLER_WHATSAPP =
  rawSellerWhatsApp && rawSellerWhatsApp.length > 0
    ? rawSellerWhatsApp.replace(/[\s+()-]/g, '')
    : '91XXXXXXXXXX';

const rawAdminPasscode = import.meta.env.VITE_ADMIN_PASSCODE?.trim();
export const ADMIN_PASSCODE =
  rawAdminPasscode && rawAdminPasscode.length > 0 ? rawAdminPasscode : 'changeme';

export const isDefaultAdminPasscode = ADMIN_PASSCODE === 'changeme';
export const isPlaceholderWhatsApp =
  SELLER_WHATSAPP.includes('X') || !/^\d{8,15}$/.test(SELLER_WHATSAPP);
export const isDemoMode = isPlaceholderWhatsApp;

export const siteConfig = {
  ...siteMeta,
  currency: {
    code: 'INR',
    locale: 'en-IN',
  },
  navLinks: [
    { label: 'New Arrivals', href: '/products?sort=newest' },
    { label: 'Cameras', href: '/products?category=Cameras' },
    { label: 'Lenses', href: '/products?category=Lenses' },
    { label: 'Consoles', href: '/products?category=Consoles' },
    { label: 'Games', href: '/products?category=Games' },
    { label: 'Accessories', href: '/products?category=Accessories' },
    { label: 'Wholesale', href: '/contact?topic=wholesale' },
  ] satisfies NavLinkItem[],
  footerGroups: [
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Wholesale & Trade', href: '/contact?topic=wholesale' },
        { label: 'Seller Admin', href: '/admin' },
      ],
    },
    {
      title: 'Shop',
      links: [
        { label: 'All Products', href: '/products' },
        { label: 'Cameras', href: '/products?category=Cameras' },
        { label: 'Lenses', href: '/products?category=Lenses' },
        { label: 'Consoles', href: '/products?category=Consoles' },
        { label: 'Games & Accessories', href: '/products?category=Games' },
      ],
    },
    {
      title: 'Support',
      links: [
        { label: 'Contact Us', href: '/contact' },
        { label: 'Terms of Service', href: '/terms' },
        { label: 'Return Policy', href: '/returns' },
        { label: 'UI Kit Preview', href: '/kit' },
      ],
    },
    {
      title: 'Follow Us',
      links: [
        { label: 'Instagram', href: 'https://instagram.com' },
        { label: 'YouTube', href: 'https://youtube.com' },
        { label: 'X / Twitter', href: 'https://x.com' },
        { label: 'Discord', href: 'https://discord.com' },
      ],
    },
  ] satisfies FooterLinkGroup[],
} as const;

const inrFormatter = new Intl.NumberFormat(siteConfig.currency.locale, {
  style: 'currency',
  currency: siteConfig.currency.code,
  maximumFractionDigits: 0,
});

export function formatINR(amount: number): string {
  return inrFormatter.format(amount);
}

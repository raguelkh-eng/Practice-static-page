import type { BrandSection } from '../types'

export const brandSections: BrandSection[] = [
  {
    id: 'monster',
    brandName: 'MONSTER ENERGY',
    tagline: '#MONSTERULTRA',
    description:
      'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Veniam quas dolorum, molestiae a atque provident, magni consequuntur, incidunt totam aliquid harum tempore similique quo repellendus alias? Distinctio eligendi aperiam rerum!',
    products: [
      {
        id: 'monster-black',
        name: 'Monster Black',
        description:
          'Completely unstyled, fully accessible UI components, designed to integrate beautifully with Tailwind CSS.',
        image: '/images/products/MonsterBlack.jpg',
        accentText: 'text-neutral-900',
        accentBg: 'bg-neutral-900',
      },
      {
        id: 'monster-blue',
        name: 'Monster Blue',
        description:
          'Completely unstyled, fully accessible UI components, designed to integrate beautifully with Tailwind CSS.',
        image: '/images/products/Monsterblue.jpg',
        accentText: 'text-sky-500',
        accentBg: 'bg-sky-500',
      },
      {
        id: 'monster-orange',
        name: 'Monster Black',
        description:
          'Completely unstyled, fully accessible UI components, designed to integrate beautifully with Tailwind CSS.',
        image: '/images/products/monsterpeach.jpg',
        accentText: 'text-orange-500',
        accentBg: 'bg-orange-500',
      },
      {
        id: 'monster-pink',
        name: 'Monster Pink',
        description:
          'Completely unstyled, fully accessible UI components, designed to integrate beautifully with Tailwind CSS.',
        image: '/images/products/monsterpink.jpg',
        accentText: 'text-pink-500',
        accentBg: 'bg-pink-500',
      },
      {
        id: 'monster-white',
        name: 'Monster White',
        description:
          'Completely unstyled, fully accessible UI components, designed to integrate beautifully with Tailwind CSS.',
        image: '/images/products/monsterwhite.jpg',
        accentText: 'text-neutral-900',
        accentBg: 'bg-neutral-900',
      },
    ],
  },
  {
    id: 'prime',
    brandName: 'PRIME',
    stats: [
      { label: 'CAFFEINE', value: '200mg' },
      { label: 'SUGAR', value: 'ZERO' },
      { label: 'ELECTROLYTES', value: '300mg' },
      { label: 'VEGAN', value: 'Nature' },
    ],
    products: [
      {
        id: 'prime-orange',
        name: 'prime-orange',
        description:
          'Completely unstyled, fully accessible UI components, designed to integrate beautifully with Tailwind CSS.',
        image: '/images/products/dreampop.jpg',
        accentText: 'text-orange-500',
        accentBg: 'bg-orange-500',
      },
      {
        id: 'prime-green',
        name: 'prime-green',
        description:
          'Completely unstyled, fully accessible UI components, designed to integrate beautifully with Tailwind CSS.',
        image: '/images/products/lemonlime.jpg',
        accentText: 'text-green-600',
        accentBg: 'bg-green-600',
      },
      {
        id: 'prime-red',
        name: 'Prime-Red',
        description:
          'Completely unstyled, fully accessible UI components, designed to integrate beautifully with Tailwind CSS.',
        image: '/images/products/redprime.jpg',
        accentText: 'text-red-500',
        accentBg: 'bg-red-500',
      },
      {
        id: 'prime-cyan',
        name: 'prime-cyan',
        description:
          'Completely unstyled, fully accessible UI components, designed to integrate beautifully with Tailwind CSS.',
        image: '/images/products/primeblue.jpg',
        accentText: 'text-cyan-500',
        accentBg: 'bg-cyan-500',
      },
      {
        id: 'prime-pink',
        name: 'prime-pink',
        description:
          'Completely unstyled, fully accessible UI components, designed to integrate beautifully with Tailwind CSS.',
        image: '/images/products/primepink.jpg',
        accentText: 'text-pink-500',
        accentBg: 'bg-pink-500',
      },
    ],
  },
  {
    id: 'redbull',
    brandName: 'Red Bull',
    tagline: 'Drink For Your Energy',
    products: [
      {
        id: 'redbull-classic',
        name: 'Red bull EnergyDrink',
        description:
          'Completely unstyled, fully accessible UI components, designed to integrate beautifully with Tailwind CSS.',
        image: '/images/products/redbull.jpg',
        accentText: 'text-red-600',
        accentBg: 'bg-red-600',
      },
    ],
  },
  {
    id: 'burn',
    brandName: 'BURN',
    tagline: 'You May Like',
    description:
      "With Burn, we created a unique energy drink with a smooth, refreshing flavour that will fuel your fire. DJ's, artists, producers and festival goers know what it takes to Light It Up. Crack open a can of BURN Energy, and you will too!",
    products: [
      {
        id: 'burn-blue',
        name: 'Burn Blue',
        description:
          'Completely unstyled, fully accessible UI components, designed to integrate beautifully with Tailwind CSS.',
        image: '/images/products/burnblue.jpg',
        accentText: 'text-blue-600',
        accentBg: 'bg-blue-600',
      },
      {
        id: 'burn-green',
        name: 'prime-green',
        description:
          'Completely unstyled, fully accessible UI components, designed to integrate beautifully with Tailwind CSS.',
        image: '/images/products/greenburn.jpg',
        accentText: 'text-green-600',
        accentBg: 'bg-green-600',
      },
      {
        id: 'burn-purple',
        name: 'Burn Purple',
        description:
          'Completely unstyled, fully accessible UI components, designed to integrate beautifully with Tailwind CSS.',
        image: '/images/products/purpleburn.jpg',
        accentText: 'text-purple-600',
        accentBg: 'bg-purple-600',
      },
      {
        id: 'burn-red',
        name: 'Burn Red',
        description:
          'Completely unstyled, fully accessible UI components, designed to integrate beautifully with Tailwind CSS.',
        image: '/images/products/burnred.jpg',
        accentText: 'text-red-600',
        accentBg: 'bg-red-600',
      },
      {
        id: 'burn-gold',
        name: 'Burn Purple',
        description:
          'Completely unstyled, fully accessible UI components, designed to integrate beautifully with Tailwind CSS.',
        image: '/images/products/yellowburn.jpg',
        accentText: 'text-amber-600',
        accentBg: 'bg-amber-600',
      },
    ],
  },
  {
    id: 'sting',
    brandName: 'Sting',
    tagline: 'Sting Fill Your Energy',
    products: [
      {
        id: 'sting-red',
        name: 'Sting Red',
        description:
          'Completely unstyled, fully accessible UI components, designed to integrate beautifully with Tailwind CSS.',
        image: '/images/products/stingred.jpg',
        accentText: 'text-red-600',
        accentBg: 'bg-red-600',
      },
      {
        id: 'sting-gold',
        name: 'Burn Purple',
        description:
          'Completely unstyled, fully accessible UI components, designed to integrate beautifully with Tailwind CSS.',
        image: '/images/products/stingyellow.jpg',
        accentText: 'text-amber-600',
        accentBg: 'bg-amber-600',
      },
    ],
  },
]

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products', dropdown: true },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
]
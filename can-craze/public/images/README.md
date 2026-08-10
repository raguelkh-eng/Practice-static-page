# Product images

Drop your can photos in this folder, for example:

  monster-black.png
  monster-blue.png
  prime-orange.png
  redbull-classic.png

Then in src/data/products.ts, add an `image` field to that product:

  {
    id: 'monster-black',
    name: 'Monster Black',
    ...
    image: '/images/monster-black.png',
  }

Any product WITHOUT an `image` field keeps using the CSS gradient can as a placeholder,
so you can replace them one at a time.

Recommended: transparent PNG, at least 400px tall, can centered in frame.

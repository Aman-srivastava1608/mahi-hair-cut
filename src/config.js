const photo = (id, width = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
export const config = {
  name: 'Mahi Hair Saloon', tagline: 'Style. Confidence. Perfection.',
  address: 'Nakulba Chowk, Near Bangla Mukhi Mandir', phone: '+919708027246', whatsapp: '919708027246',
  hours: { label: '9:00 AM - 9:00 PM', open: '09:00', close: '21:00' },
  googleMaps: 'https://maps.app.goo.gl/BpKfPj4tk1FNgxPn8', googleMapsEmbed: 'https://www.google.com/maps?q=26.1194333,85.3986368&z=17&output=embed', instagram: '', facebook: '',
  images: {
    hero: photo('photo-1503951914875-452162b0f3f1', 2200),
    about: photo('photo-1621605815971-fbc98d665033'),
    gallery: [
      {src: photo('photo-1621605815971-fbc98d665033',900),alt:'Barber carefully shaping a men\'s haircut',category:'Hair'},
      {src: photo('photo-1503951914875-452162b0f3f1',900),alt:'Classic barbershop interior with leather chairs',category:'Space'},
      {src: photo('photo-1622296089863-eb7fc530daa8',900),alt:'Men\'s haircut and grooming inspiration',category:'Hair'},
      {src: photo('photo-1599351431202-1e0f0137899a',900),alt:'Precision barber grooming and beard styling',category:'Beard'},
    ],
  },
  services: [
    {name:'Classic Haircut',detail:'Timeless cuts. Considered details.',icon:'scissors',price:100},
    {name:'Modern Hair Styling',detail:'A fresh shape. Your own signature.',icon:'comb',price:150},
    {name:'Beard Styling',detail:'Clean lines. A sharper impression.',icon:'razor',price:70},
    {name:'Premium Shaving',detail:'A clean finish to your grooming ritual.',icon:'razor',price:60},
    {name:'Hair Colour',detail:'Subtle refresh or a bold new direction.',icon:'colour',price:300},
    {name:'Hair Spa',detail:'Give your hair a moment to recharge.',icon:'spa',price:250},
    {name:'Facial & Cleanup',detail:'Fresh skin. A renewed feeling.',icon:'spa',price:300},
    {name:'Groom Makeover',detail:'Look your best for your big moment.',icon:'comb',price:1200},
  ],
  offers:[{name:'The Everyday Edit',items:'Classic haircut + beard styling',detail:'Your essentials, brought together.',price:150},{name:'The Complete Ritual',items:'Hair styling + hair spa + facial',detail:'Make a little more time for yourself.',price:600},{name:'The Groom Edit',items:'Haircut + beard styling + facial + groom styling',detail:'A considered look for the occasion.',price:1500}],
};
export const validPhone = value => /^\+?[1-9]\d{7,14}$/.test(value);
export const whatsappUrl = message => validPhone(config.whatsapp) ? `https://wa.me/${config.whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent(message)}` : null;


export const formatPrice = price => Number.isFinite(price) ? new Intl.NumberFormat('en-IN', {style:'currency', currency:'INR', maximumFractionDigits:0}).format(price) : 'Contact for Pricing';

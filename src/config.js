// Le numéro de la responsable. Change-le ici et tout le site suit.
export const NUMERO = '2250506407567'
export const NUMERO_AFFICHE = '+225 05 06 40 75 67'

// Mets false pour cacher la section Équipe tant que tu n'as pas les photos.
export const AFFICHER_EQUIPE = true

export function lienWhatsApp(message = '') {
  const base = `https://wa.me/${NUMERO}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

// Ce que Google Maps va chercher pour afficher la carte.
export const LIEU_CARTE = 'IIPEA Riviera 2, Abidjan'

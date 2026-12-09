import haircut from './assets/catalog/haircut-blowdry.jpg'
import rootTouchUp from './assets/catalog/root-touch-up.jpg'
import keratin from './assets/catalog/keratin-smoothing.jpg'
import creambath from './assets/catalog/creambath.jpg'
import manicure from './assets/catalog/gel-manicure.jpg'
import pedicure from './assets/catalog/spa-pedicure.jpg'
import facial from './assets/catalog/signature-facial.jpg'
import massage from './assets/catalog/balinese-massage.jpg'
import lash from './assets/catalog/lash-lift-tint.jpg'
import brow from './assets/catalog/brow-shaping.jpg'
import bridal from './assets/catalog/bridal-makeup-hair.jpg'
import argan from './assets/catalog/argan-shampoo.jpg'
import gelPolish from './assets/catalog/gel-polish-nude-rose.jpg'
import oil from './assets/catalog/frangipani-oil.jpg'
import mask from './assets/catalog/hydrating-face-mask.jpg'
import type { Category } from './data'

export const serviceImg: Record<string, string> = {
  s1: haircut, s2: rootTouchUp, s3: keratin, s4: creambath, s5: manicure, s6: pedicure,
  s7: facial, s8: massage, s9: lash, s10: brow, s11: bridal,
}

export const productImg: Record<string, string> = {
  p1: argan, p5: gelPolish, p6: oil, p7: mask,
}

export const categoryImg: Record<Category, string> = {
  Hair: haircut, Nails: manicure, Face: facial, Spa: massage, 'Lashes & Brows': lash, Bridal: bridal,
}

/** Rewards that map to a free service show that service's illustration. */
export const rewardImg: Record<string, string | undefined> = {
  r1: brow, r3: creambath, r4: facial,
}

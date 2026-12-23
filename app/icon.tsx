import { monogram } from '@/lib/social-image'

export const size = { width: 48, height: 48 }
export const contentType = 'image/png'

export default function Icon() {
  return monogram(48)
}

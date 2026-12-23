import { socialImage, socialSize } from '@/lib/social-image'

export const alt = 'N’Famara Dabo, machine learning and data engineer at Brown'
export const size = socialSize
export const contentType = 'image/png'

export default function Image() {
  return socialImage('N’Famara Dabo', 'Machine learning and data. Brown 2027.')
}

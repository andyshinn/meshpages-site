import Image from 'next/image'
import Link from 'next/link'

import googlePlayBadge from '@/images/google-play-badge.svg'

export function GooglePlayLink() {
  return (
    <Link href="#" aria-label="Get it on Google Play">
      <Image
        src={googlePlayBadge}
        alt=""
        className="h-10 w-auto"
        unoptimized
      />
    </Link>
  )
}

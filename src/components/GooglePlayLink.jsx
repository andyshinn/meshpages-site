import Image from 'next/image'
import Link from 'next/link'

import googlePlayBadge from '@/images/google-play-badge.svg'

export function GooglePlayLink() {
  return (
    <Link href="https://play.google.com/store/apps/details?id=app.meshpages.android" aria-label="Get it on Google Play">
      <Image
        src={googlePlayBadge}
        alt=""
        className="h-10 w-auto"
        unoptimized
      />
    </Link>
  )
}

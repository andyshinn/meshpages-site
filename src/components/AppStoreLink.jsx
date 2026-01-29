import Image from 'next/image'
import Link from 'next/link'

import appStoreBadge from '@/images/apple-app-store-badge.svg'

export function AppStoreLink() {
  return (
    <Link href="https://testflight.apple.com/join/tjedza4m" aria-label="Download on the App Store">
      <Image
        src={appStoreBadge}
        alt=""
        className="h-10 w-auto"
        unoptimized
      />
    </Link>
  )
}

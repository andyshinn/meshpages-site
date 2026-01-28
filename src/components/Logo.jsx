import Image from 'next/image'
import clsx from 'clsx'

import meshpagesLogo from '@/images/meshpages-logo.svg'

export function Logomark({ className, ...props }) {
  return (
    <Image
      src={meshpagesLogo}
      alt="Mesh Pages"
      className={clsx('h-10 w-10', className)}
      unoptimized
      {...props}
    />
  )
}

export function Logo({ className, ...props }) {
  return (
    <div className={clsx('flex items-center gap-2', className)} {...props}>
      <Logomark className="h-10 w-10" />
      <span className="text-lg font-semibold text-gray-900">Mesh Pages</span>
    </div>
  )
}

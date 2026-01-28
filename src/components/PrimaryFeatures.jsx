import Image from 'next/image'

import { Container } from '@/components/Container'
import { AppStoreLink } from '@/components/AppStoreLink'
import { GooglePlayLink } from '@/components/GooglePlayLink'

import screenshotRegions from '@/images/screenshots/1_home_regions.png'
import screenshotNetworks from '@/images/screenshots/2_home_networks.png'
import screenshotMapSelected from '@/images/screenshots/4_map_selected.png'
import screenshotMeshDetail from '@/images/screenshots/5_mesh_detail.png'

const features = [
  {
    name: 'Regions at a Glance',
    description:
      'Browse mesh network regions and see their status at a glance. All data is available offline, bundled directly with the app.',
    screenshot: screenshotRegions,
  },
  {
    name: 'Network Details',
    description:
      'Explore individual networks with detailed information about nodes, frequency, and coverage area.',
    screenshot: screenshotNetworks,
  },
  {
    name: 'Offline Maps',
    description:
      'View mesh network locations on fully offline map tiles. Tap any location for detailed information, all without needing an Internet connection.',
    screenshot: screenshotMapSelected,
  },
  {
    name: 'Mesh Details',
    description:
      'Dive into detailed mesh network information including nodes, hardware, and connectivity status.',
    screenshot: screenshotMeshDetail,
  },
]

export function PrimaryFeatures() {
  return (
    <section
      id="features"
      aria-label="Features of Mesh Pages"
      className="bg-gray-900 py-20 sm:py-32"
    >
      <Container>
        <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-3xl">
          <h2 className="text-3xl font-medium tracking-tight text-white">
            Mesh network maps and data, available offline.
          </h2>
          <p className="mt-2 text-lg text-gray-400">
            Mesh Pages brings offline-first mesh network data to your phone.
            Browse regions, explore networks, and view locations on a map — all
            without an Internet connection. Open source and powered by community
            contributions.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-4">
            <AppStoreLink />
            <GooglePlayLink />
          </div>
        </div>
        <div className="mx-auto mt-16 grid grid-cols-1 gap-x-6 gap-y-16 sm:mt-20 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.name} className="flex flex-col items-center">
              <Image
                src={feature.screenshot}
                alt={feature.name}
                className="w-full max-w-[220px]"
                sizes="(min-width: 1280px) 190px, (min-width: 768px) 230px, 100vw"
              />
              <h3 className="mt-6 text-lg font-semibold text-white">
                {feature.name}
              </h3>
              <p className="mt-2 max-w-sm text-center text-sm text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

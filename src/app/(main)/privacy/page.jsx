import { Container } from '@/components/Container'

export const metadata = {
  title: 'Privacy Policy',
}

export default function Privacy() {
  return (
    <section className="py-20 sm:py-32">
      <Container>
        <div className="mx-auto max-w-2xl">
          <h1 className="text-3xl font-medium tracking-tight text-gray-900">
            Privacy Policy
          </h1>
          <div className="mt-8 space-y-8 text-base text-gray-700">
            <p>
              Mesh Pages is committed to protecting your privacy. This policy
              explains how we handle your data.
            </p>

            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                No Data Collection
              </h2>
              <p className="mt-2">
                Mesh Pages does not collect, store, or transmit any personal
                data. We do not require account creation, and the app functions
                entirely offline.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                No Trackers
              </h2>
              <p className="mt-2">
                The app contains no analytics, tracking pixels, or third-party
                tracking code of any kind. Your usage of Mesh Pages is
                completely private.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900">No Ads</h2>
              <p className="mt-2">
                Mesh Pages is entirely ad-free. We do not display advertisements
                or share any information with advertising networks.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                Open Source
              </h2>
              <p className="mt-2">
                Mesh Pages is open source. You can inspect the source code
                yourself to verify these privacy practices at{' '}
                <a
                  href="https://github.com/andyshinn/meshpages"
                  className="text-gray-900 underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  github.com/andyshinn/meshpages
                </a>
                .
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900">Contact</h2>
              <p className="mt-2">
                If you have any questions about this privacy policy, please
                contact us at{' '}
                <a
                  href="mailto:meshpages@atxlan.com"
                  className="text-gray-900 underline"
                >
                  meshpages@atxlan.com
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

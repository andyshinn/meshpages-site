import { Container } from '@/components/Container'

const faqs = [
  [
    {
      question: 'What is Mesh Pages?',
      answer:
        'Mesh Pages is a free, open-source app that provides offline maps and data about mesh network locations. It helps you find and explore mesh networks in your area without needing an Internet connection.',
    },
    {
      question: 'Do I need an Internet connection?',
      answer:
        'No. Mesh Pages is designed offline-first. All map tiles and network data are bundled with the app and available without any Internet connection.',
    },
    {
      question: 'What platforms is it available on?',
      answer:
        'Mesh Pages is available for both iOS and Android. You can download it from the Apple App Store or Google Play Store.',
    },
  ],
  [
    {
      question: 'Is the app really free?',
      answer:
        'Yes, Mesh Pages is completely free with no in-app purchases, subscriptions, or ads.',
    },
    {
      question: 'Is Mesh Pages open source?',
      answer:
        'Yes. The source code is publicly available on GitHub and we welcome contributions from the community.',
    },
    {
      question: 'How is the data collected?',
      answer:
        'Network location data is contributed by community members and verified through open data sources. The data is refreshed with each app update.',
    },
  ],
  [
    {
      question: 'Does Mesh Pages track me?',
      answer:
        'No. Mesh Pages does not collect any personal data, does not include trackers or analytics, and does not serve ads. Your privacy is fully respected.',
    },
    {
      question: 'How do I contribute data?',
      answer:
        'You can contribute network location data through our open-source project. Visit our GitHub repository for guidelines on submitting data.',
    },
    {
      question: 'How often is the data updated?',
      answer:
        'Map data and network information are updated with each app release. We aim to keep the data as current as possible through community contributions.',
    },
  ],
]

export function Faqs() {
  return (
    <section
      id="faqs"
      aria-labelledby="faqs-title"
      className="border-t border-gray-800 py-20 sm:py-32"
    >
      <Container>
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2
            id="faqs-title"
            className="text-3xl font-medium tracking-tight text-gray-900"
          >
            Frequently asked questions
          </h2>
          <p className="mt-2 text-lg text-gray-600">
            If you have anything else you want to ask,{' '}
            <a
              href="mailto:meshpages@atxlan.com"
              className="text-gray-900 underline"
            >
              reach out to us
            </a>
            .
          </p>
        </div>
        <ul
          role="list"
          className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:mt-20 lg:max-w-none lg:grid-cols-3"
        >
          {faqs.map((column, columnIndex) => (
            <li key={columnIndex}>
              <ul role="list" className="space-y-10">
                {column.map((faq, faqIndex) => (
                  <li key={faqIndex}>
                    <h3 className="text-lg/6 font-semibold text-gray-900">
                      {faq.question}
                    </h3>
                    <p className="mt-4 text-sm text-gray-700">{faq.answer}</p>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

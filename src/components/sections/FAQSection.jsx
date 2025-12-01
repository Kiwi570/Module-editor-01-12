import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { SectionWrapper } from './_SectionWrapper'

export function FAQSection({ section }) {
  const { content, items, variant } = section
  const [openId, setOpenId] = useState(null)

  const toggle = (id) => {
    setOpenId(openId === id ? null : id)
  }

  if (variant === 'simple') {
    return (
      <SectionWrapper section={section}>
        <div className="py-20 px-6 bg-background">
          <div className="max-w-3xl mx-auto">
            {content.title && <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-12 text-center">{content.title}</h2>}
            <div className="space-y-8">
              {items.map((item) => (
                <div key={item.id}>
                  <h3 className="font-semibold text-text mb-2">{item.question}</h3>
                  <p className="text-text-muted">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>
    )
  }

  if (variant === 'grid') {
    return (
      <SectionWrapper section={section}>
        <div className="py-20 px-6 bg-surface">
          <div className="max-w-6xl mx-auto">
            {content.title && <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-12 text-center">{content.title}</h2>}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {items.map((item) => (
                <div key={item.id} className="bg-white p-6 rounded-2xl shadow-sm">
                  <h3 className="font-semibold text-text mb-2">{item.question}</h3>
                  <p className="text-text-muted text-sm">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>
    )
  }

  return (
    <SectionWrapper section={section}>
      <div className="py-20 px-6 bg-background">
        <div className="max-w-3xl mx-auto">
          {content.title && <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-4 text-center">{content.title}</h2>}
          {content.subtitle && <p className="text-text-muted text-center mb-12">{content.subtitle}</p>}
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
                <button
                  onClick={() => toggle(item.id)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-semibold text-text">{item.question}</span>
                  <ChevronDown
                    size={20}
                    className={`text-text-muted transition-transform ${openId === item.id ? 'rotate-180' : ''}`}
                  />
                </button>
                {openId === item.id && (
                  <div className="px-6 pb-6">
                    <p className="text-text-muted">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

export default FAQSection

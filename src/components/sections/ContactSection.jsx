import { Mail, Phone, MapPin, Clock } from 'lucide-react'
import { SectionWrapper } from './_SectionWrapper'

export function ContactSection({ section }) {
  const { content, variant } = section

  if (variant === 'centered') {
    return (
      <SectionWrapper section={section}>
        <div className="py-20 px-6 bg-background">
          <div className="max-w-2xl mx-auto text-center">
            {content.title && <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-4">{content.title}</h2>}
            {content.subtitle && <p className="text-text-muted mb-12">{content.subtitle}</p>}
            <div className="space-y-4">
              {content.email && (
                <a href={`mailto:${content.email}`} className="flex items-center justify-center gap-3 text-text-muted hover:text-primary transition-colors">
                  <Mail size={20} />
                  {content.email}
                </a>
              )}
              {content.phone && (
                <a href={`tel:${content.phone}`} className="flex items-center justify-center gap-3 text-text-muted hover:text-primary transition-colors">
                  <Phone size={20} />
                  {content.phone}
                </a>
              )}
              {content.address && (
                <p className="flex items-center justify-center gap-3 text-text-muted">
                  <MapPin size={20} />
                  {content.address}
                </p>
              )}
            </div>
          </div>
        </div>
      </SectionWrapper>
    )
  }

  if (variant === 'minimal') {
    return (
      <SectionWrapper section={section}>
        <div className="py-20 px-6 bg-background">
          <div className="max-w-4xl mx-auto">
            {content.title && <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-12 text-center">{content.title}</h2>}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {content.email && (
                <div>
                  <Mail size={24} className="mx-auto mb-2 text-primary" />
                  <p className="text-sm text-text-muted">{content.email}</p>
                </div>
              )}
              {content.phone && (
                <div>
                  <Phone size={24} className="mx-auto mb-2 text-primary" />
                  <p className="text-sm text-text-muted">{content.phone}</p>
                </div>
              )}
              {content.address && (
                <div>
                  <MapPin size={24} className="mx-auto mb-2 text-primary" />
                  <p className="text-sm text-text-muted">{content.address}</p>
                </div>
              )}
              {content.hours && (
                <div>
                  <Clock size={24} className="mx-auto mb-2 text-primary" />
                  <p className="text-sm text-text-muted">{content.hours}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </SectionWrapper>
    )
  }

  return (
    <SectionWrapper section={section}>
      <div className="py-20 px-6 bg-surface">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              {content.title && <h2 className="text-3xl md:text-4xl font-heading font-bold text-text mb-4">{content.title}</h2>}
              {content.subtitle && <p className="text-text-muted mb-8">{content.subtitle}</p>}
              <div className="space-y-6">
                {content.email && (
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-text-muted">Email</p>
                      <a href={`mailto:${content.email}`} className="text-text font-medium hover:text-primary">{content.email}</a>
                    </div>
                  </div>
                )}
                {content.phone && (
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-text-muted">Telephone</p>
                      <a href={`tel:${content.phone}`} className="text-text font-medium hover:text-primary">{content.phone}</a>
                    </div>
                  </div>
                )}
                {content.address && (
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-text-muted">Adresse</p>
                      <p className="text-text font-medium">{content.address}</p>
                    </div>
                  </div>
                )}
                {content.hours && (
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Clock size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-text-muted">Horaires</p>
                      <p className="text-text font-medium">{content.hours}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold text-text mb-6">Envoyez-nous un message</h3>
              <form className="space-y-4">
                <input type="text" placeholder="Votre nom" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary" />
                <input type="email" placeholder="Votre email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary" />
                <textarea placeholder="Votre message" rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary resize-none"></textarea>
                <button type="submit" className="w-full bg-primary text-white py-3 rounded-xl font-medium hover:opacity-90 transition-opacity">
                  Envoyer
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}

export default ContactSection

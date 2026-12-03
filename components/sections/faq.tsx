import { Minus, Plus } from 'lucide-react'
import { faqs } from '@/data/faq'

export function FaqAccordion() {
  return (
    <div className="faq-list">
      {faqs.map(({ question, answer }) => (
        <details key={question} name="webapt-faq">
          <summary>
            {question}
            <Plus className="faq-plus" size={18} aria-hidden />
            <Minus className="faq-minus" size={18} aria-hidden />
          </summary>
          <div className="faq-answer">
            <p>{answer}</p>
          </div>
        </details>
      ))}
    </div>
  )
}

import { Activity, Bot, Database, ListFilter, Mail } from 'lucide-react'

const workflow = [
  { title: 'Customer Enquiry', Icon: Mail },
  { title: 'AI Assistant', Icon: Bot },
  { title: 'Lead Qualification', Icon: ListFilter },
  { title: 'CRM Integration', Icon: Database },
  { title: 'Follow-up', Icon: Mail },
  { title: 'Business Insights', Icon: Activity },
]

export function Workflow() {
  return (
    <ol className="workflow">
      {workflow.map(({ title, Icon }) => (
        <li key={title}>
          <span>
            <Icon size={19} aria-hidden />
          </span>
          <b>{title}</b>
        </li>
      ))}
    </ol>
  )
}

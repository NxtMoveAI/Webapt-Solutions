import { Blocks, Bot, CodeXml, Database, Globe2, Mail, Sparkles } from 'lucide-react'
import { Dashboard } from './dashboard'

export function HeroArtwork() {
  return (
    <figure
      className="hero-art"
      role="img"
      aria-label="Illustrative digital workspace with an activity dashboard, automation workflow and mobile app"
    >
      <div aria-hidden="true" className="hero-art-inner">
        <div className="hero-orbit first" />
        <div className="hero-orbit second" />
        <div className="hero-orbit third" />
        <span className="art-spark spark-a">
          <CodeXml size={17} />
        </span>
        <span className="art-spark spark-b">
          <Globe2 size={16} />
        </span>
        <div className="hero-dashboard">
          <Dashboard />
        </div>
        <div className="hero-phone">
          <span className="phone-speaker" />
          <span className="phone-logo">
            <Blocks size={10} />
          </span>
          <b>Projects</b>
          <small>Workspace</small>
          <div className="phone-graph">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="phone-row">
            <span />
            <i />
          </div>
          <div className="phone-row">
            <span />
            <i />
          </div>
        </div>
        <div className="hero-automation">
          <div className="flow-widget-title">
            <span>
              <Sparkles size={15} />
            </span>
            <div>
              <b>AI Workflow</b>
              <small>Enquiry routing</small>
            </div>
          </div>
          <div className="flow-widget-nodes">
            <span>
              <Mail size={13} />
            </span>
            <i />
            <span>
              <Bot size={14} />
            </span>
            <i />
            <span>
              <Database size={13} />
            </span>
          </div>
        </div>
        <span className="art-caption">ILLUSTRATIVE INTERFACE</span>
      </div>
    </figure>
  )
}

import { Check, Globe2, PanelTop, ScanLine, ShoppingBag, Waypoints } from 'lucide-react'
import type { PreviewKind } from '@/data/showcase'
import { Dashboard } from './dashboard'
import { Workflow } from './workflow'

function WebMock({ commerce }: { commerce: boolean }) {
  return (
    <div className={'web-mock' + (commerce ? ' commerce' : '')}>
      <div className="web-toolbar">
        <div className="window-dots">
          <i />
          <i />
          <i />
        </div>
        <PanelTop size={12} />
      </div>
      <div className="web-top">
        <span>
          <Globe2 size={12} />
          {commerce ? 'Forma Store' : 'Care Access'}
        </span>
        <i />
        <i />
        <i />
      </div>
      <div className="web-body">
        <div>
          <small>{commerce ? 'THE STUDIO COLLECTION' : 'CARE DIRECTORY'}</small>
          <b>{commerce ? 'Spaces for everyday living.' : 'Find the right care, closer to home.'}</b>
          <span>{commerce ? 'Browse collection' : 'Find a service'}</span>
        </div>
        <div className="web-shape">
          {commerce ? (
            <ShoppingBag size={52} strokeWidth={1} />
          ) : (
            <ScanLine size={52} strokeWidth={1} />
          )}
        </div>
      </div>
      <div className="web-tiles">
        <span />
        <span />
        <span />
      </div>
    </div>
  )
}

export function SolutionPreview({ kind }: { kind: PreviewKind }) {
  return (
    <div className={'solution-preview preview-' + kind} aria-hidden="true">
      {(kind === 'website' || kind === 'commerce') && <WebMock commerce={kind === 'commerce'} />}
      {(kind === 'dashboard' || kind === 'app') && <Dashboard withGraph={kind === 'dashboard'} />}
      {kind === 'automation' && (
        <div className="preview-flow">
          <span>
            <Waypoints size={20} /> Enquiry automation
          </span>
          <Workflow />
          <small>
            <Check size={14} /> Review step configured
          </small>
        </div>
      )}
    </div>
  )
}

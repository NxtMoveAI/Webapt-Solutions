import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  Blocks,
  ChevronDown,
  CircleDot,
  Layers3,
  LayoutDashboard,
  Rows3,
  UsersRound,
} from 'lucide-react'

function Graph() {
  return (
    <div className="mock-chart">
      <div className="mock-chart-header">
        <span>Activity overview</span>
        <span>
          Last 7 days <ChevronDown size={9} />
        </span>
      </div>
      <div className="chart-body">
        <div className="chart-labels">
          <span>80</span>
          <span>60</span>
          <span>40</span>
          <span>20</span>
        </div>
        <svg viewBox="0 0 360 108" preserveAspectRatio="none" focusable="false">
          <path
            d="M0 92H360 M0 67H360 M0 42H360 M0 17H360"
            stroke="#34324d"
            strokeWidth="1"
            fill="none"
          />
          <path
            d="M0 89 C22 84 36 69 59 72 S86 82 108 70 S134 45 159 54 S184 70 212 49 S242 30 266 39 S292 51 315 28 S340 23 360 10 L360 108H0Z"
            fill="#a587ff"
            fillOpacity=".17"
          />
          <path
            d="M0 89 C22 84 36 69 59 72 S86 82 108 70 S134 45 159 54 S184 70 212 49 S242 30 266 39 S292 51 315 28 S340 23 360 10"
            stroke="#ac92fa"
            strokeWidth="2.5"
            fill="none"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
      <div className="chart-days">
        <span>Mon</span>
        <span>Tue</span>
        <span>Wed</span>
        <span>Thu</span>
        <span>Fri</span>
        <span>Sat</span>
        <span>Sun</span>
      </div>
    </div>
  )
}

export function Dashboard({ withGraph = true }: { withGraph?: boolean }) {
  return (
    <div className="dashboard">
      <div className="window-top">
        <div className="window-dots">
          <i />
          <i />
          <i />
        </div>
        <span>Workspace preview</span>
        <span className="mock-live">
          <i /> Demo
        </span>
      </div>
      <div className="dash-body">
        <div className="dash-sidebar">
          <div className="dash-mark">
            <Blocks size={15} />
          </div>
          <span className="selected">
            <LayoutDashboard size={14} />
          </span>
          <span>
            <Activity size={14} />
          </span>
          <span>
            <UsersRound size={14} />
          </span>
          <span>
            <Layers3 size={14} />
          </span>
        </div>
        <div className="dash-content">
          <div className="dash-heading">
            <div>
              <small>OPERATIONS</small>
              <b>{withGraph ? 'Business Overview' : 'Service Workspace'}</b>
            </div>
            <span>
              <Bell size={13} />
            </span>
          </div>
          {withGraph ? (
            <>
              <div className="mock-metrics">
                <div>
                  <small>Enquiries</small>
                  <b>
                    128 <ArrowUpRight size={12} />
                  </b>
                </div>
                <div>
                  <small>In progress</small>
                  <b>
                    34 <CircleDot size={10} />
                  </b>
                </div>
                <div>
                  <small>Automations</small>
                  <b>
                    12 <ArrowDownRight size={12} />
                  </b>
                </div>
              </div>
              <Graph />
            </>
          ) : (
            <div className="mock-workspace">
              {['New requests', 'In review', 'Ready to schedule', 'Completed'].map((label, i) => (
                <div key={label}>
                  <Rows3 size={16} />
                  <b>{label}</b>
                  <span>{[8, 4, 6, 12][i]}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

import { DashboardLayout } from "@/components/layout/dashboard-layout"

export default function ClinicianDashboard() {
  const mockUser = {
    name: "Dr. Michael Chen",
    role: "doctor"
  }

  return (
    <DashboardLayout userRole="doctor" user={mockUser}>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Dr. Michael Chen</h1>
          <p className="text-muted-foreground">Obstetrics & Gynecology • Nairobi Women's Hospital</p>
        </div>

        {/* Alert Banner */}
        <div className="bg-danger/10 border border-danger/20 rounded-lg p-4 mb-8">
          <div className="flex items-center space-x-3">
            <span className="text-danger text-xl">⚠️</span>
            <div>
              <div className="font-semibold text-danger">3 High-Risk Patients Require Attention</div>
              <div className="text-sm text-muted-foreground">Review urgent cases and update treatment plans</div>
            </div>
            <button className="ml-auto bg-danger text-white px-4 py-2 rounded-lg font-medium hover:bg-danger/90 transition-colors">
              Review Alerts
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-card p-6 rounded-lg border border-border">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-muted-foreground">Total Patients</span>
              <span className="text-2xl">👥</span>
            </div>
            <div className="text-2xl font-bold text-foreground">247</div>
            <div className="text-sm text-success">+12 this month</div>
          </div>

          <div className="bg-card p-6 rounded-lg border border-border">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-muted-foreground">High Risk</span>
              <span className="text-2xl">🚨</span>
            </div>
            <div className="text-2xl font-bold text-danger">3</div>
            <div className="text-sm text-muted-foreground">Require immediate attention</div>
          </div>

          <div className="bg-card p-6 rounded-lg border border-border">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-muted-foreground">Pending Reviews</span>
              <span className="text-2xl">📋</span>
            </div>
            <div className="text-2xl font-bold text-warning">18</div>
            <div className="text-sm text-muted-foreground">AI assessments to review</div>
          </div>

          <div className="bg-card p-6 rounded-lg border border-border">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-muted-foreground">Appointments</span>
              <span className="text-2xl">📅</span>
            </div>
            <div className="text-2xl font-bold text-foreground">8</div>
            <div className="text-sm text-muted-foreground">Today</div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - 2/3 width */}
          <div className="lg:col-span-2 space-y-6">
            {/* High Risk Patients */}
            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">High-Risk Patients</h2>
                <button className="text-sm text-primary hover:underline">View All</button>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-danger/10 border border-danger/20 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-danger rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">AK</span>
                    </div>
                    <div>
                      <div className="font-medium">Amina K., 28</div>
                      <div className="text-sm text-muted-foreground">Ovarian cyst suspicion • Severe pain</div>
                      <div className="text-xs text-danger mt-1">Last assessment: 2 hours ago</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-danger">Urgent</div>
                    <button className="text-sm text-primary hover:underline mt-1">Review →</button>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-warning/10 border border-warning/20 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-warning rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">SJ</span>
                    </div>
                    <div>
                      <div className="font-medium">Sarah J., 32</div>
                      <div className="text-sm text-muted-foreground">Irregular bleeding • Pregnancy complications</div>
                      <div className="text-xs text-warning mt-1">Last assessment: 5 hours ago</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-warning">Soon</div>
                    <button className="text-sm text-primary hover:underline mt-1">Review →</button>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-warning/10 border border-warning/20 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-warning rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">LM</span>
                    </div>
                    <div>
                      <div className="font-medium">Grace M., 24</div>
                      <div className="text-sm text-muted-foreground">Menstrual disorder • Anemia risk</div>
                      <div className="text-xs text-warning mt-1">Last assessment: 1 day ago</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-warning">Soon</div>
                    <button className="text-sm text-primary hover:underline mt-1">Review →</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Patient Activity */}
            <div className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-xl font-semibold mb-4">Recent Patient Activity</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <div>
                      <div className="font-medium">Fatima A. completed symptom log</div>
                      <div className="text-sm text-muted-foreground">Mild cramping, regular cycle • 30 min ago</div>
                    </div>
                  </div>
                  <span className="text-sm text-success">Low Risk</span>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-warning rounded-full"></div>
                    <div>
                      <div className="font-medium">Miriam K. reported new symptoms</div>
                      <div className="text-sm text-muted-foreground">Bloating, fatigue • 2 hours ago</div>
                    </div>
                  </div>
                  <span className="text-sm text-warning">Medium Risk</span>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <div>
                      <div className="font-medium">Esther W. pregnancy update</div>
                      <div className="text-sm text-muted-foreground">Week 24, normal vitals • 3 hours ago</div>
                    </div>
                  </div>
                  <span className="text-sm text-success">Low Risk</span>
                </div>
              </div>
            </div>

            {/* Regional Analytics */}
            <div className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-xl font-semibold mb-4">Regional Health Overview</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-foreground">142</div>
                  <div className="text-sm text-muted-foreground">Active Patients</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-warning">18</div>
                  <div className="text-sm text-muted-foreground">Need Review</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-success">89%</div>
                  <div className="text-sm text-muted-foreground">Follow-up Rate</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-foreground">4.2</div>
                  <div className="text-sm text-muted-foreground">Avg. Risk Score</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - 1/3 width */}
          <div className="space-y-6">
            {/* Today's Schedule */}
            <div className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-xl font-semibold mb-4">Today's Schedule</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <div className="font-medium">09:00 AM</div>
                    <div className="text-sm text-muted-foreground">Amina K. - Follow-up</div>
                  </div>
                  <span className="text-xs bg-danger text-white px-2 py-1 rounded">Urgent</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <div className="font-medium">10:30 AM</div>
                    <div className="text-sm text-muted-foreground">Sarah J. - Consultation</div>
                  </div>
                  <span className="text-xs bg-warning text-white px-2 py-1 rounded">High Risk</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div>
                    <div className="font-medium">02:00 PM</div>
                    <div className="text-sm text-muted-foreground">Grace M. - Initial Visit</div>
                  </div>
                  <span className="text-xs bg-success text-white px-2 py-1 rounded">Routine</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-card p-6 rounded-lg border border-border">
              <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <button className="w-full text-left p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <div className="font-medium">📝 Add Patient Note</div>
                  <div className="text-sm text-muted-foreground">Update patient records</div>
                </button>
                <button className="w-full text-left p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <div className="font-medium">📊 Generate Report</div>
                  <div className="text-sm text-muted-foreground">Export patient data</div>
                </button>
                <button className="w-full text-left p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <div className="font-medium">🏥 Create Referral</div>
                  <div className="text-sm text-muted-foreground">Refer to specialist</div>
                </button>
                <button className="w-full text-left p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                  <div className="font-medium">💊 Prescribe Treatment</div>
                  <div className="text-sm text-muted-foreground">Update treatment plan</div>
                </button>
              </div>
            </div>

            {/* AI Assessment Queue */}
            <div className="bg-card p-6 rounded-lg border border-border">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold">AI Reviews</h2>
                <span className="bg-warning text-white text-xs px-2 py-1 rounded">18 pending</span>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    <div className="font-medium">Amina K.</div>
                    <div className="text-muted-foreground">Ovarian cyst risk</div>
                  </div>
                  <button className="text-xs text-primary hover:underline">Review</button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    <div className="font-medium">Sarah J.</div>
                    <div className="text-muted-foreground">Pregnancy complications</div>
                  </div>
                  <button className="text-xs text-primary hover:underline">Review</button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-sm">
                    <div className="font-medium">Grace M.</div>
                    <div className="text-muted-foreground">Menstrual disorder</div>
                  </div>
                  <button className="text-xs text-primary hover:underline">Review</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

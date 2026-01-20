import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import {
  Upload,
  FileText,
  Play,
  Download,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  TrendingDown,
  Users,
  AlertCircle,
  XCircle,
  Loader2,
  BarChart,
  DollarSign,
  Calendar,
  Shield,
  Settings,
  Activity
} from 'lucide-react'
import { callAIAgent } from '@/utils/aiAgent'
import type { NormalizedAgentResponse } from '@/utils/aiAgent'

// TypeScript Interfaces based on REAL test responses
interface ExecutiveSummary {
  project_health_score: string
  critical_issues_count: string
  total_cost_variance: string
  total_schedule_variance_days: string
  risk_exposure_level: string
  compliance_status: string
  key_findings: string[]
}

interface CriticalPathDelay {
  activity: string
  planned_date: string
  actual_forecast_date: string
  variance_days: number
  impact: string
}

interface MilestoneSlippage {
  milestone: string
  baseline_date: string
  current_forecast: string
  delay_days: number
  reason: string
}

interface CompressionOpportunity {
  activity: string
  potential_savings_days: number
  method: string
  feasibility: string
}

interface ScheduleAnalysis {
  overall_variance_days: string
  critical_path_delays: CriticalPathDelay[]
  milestone_slippages: MilestoneSlippage[]
  compression_opportunities: CompressionOpportunity[]
  summary: string
}

interface EarnedValueMetrics {
  planned_value: number
  earned_value: number
  cost_performance_index: number
  schedule_performance_index: number
  estimate_at_completion: number
  estimate_to_complete: number
}

interface CostOverrun {
  work_package: string
  budgeted_cost: number
  actual_cost: number
  variance: number
  variance_percentage: number
  reason: string
}

interface SavingsOpportunity {
  category: string
  description: string
  potential_savings: number
  implementation_difficulty: string
}

interface BudgetAnalysis {
  total_budget: number
  actual_cost: number
  budget_variance: number
  budget_variance_percentage: number
  earned_value_metrics: EarnedValueMetrics
  cost_overruns: CostOverrun[]
  savings_opportunities: SavingsOpportunity[]
  summary: string
}

interface UnderutilizedTeam {
  team_name: string
  current_utilization: string
  optimal_utilization: string
  reason: string
}

interface OverallocatedTeam {
  team_name: string
  current_utilization: string
  recommended_headcount: number
}

interface WorkforceAnalysis {
  total_headcount: number
  average_utilization_percentage: number
  underutilized_teams: UnderutilizedTeam[]
  overallocated_teams: OverallocatedTeam[]
}

interface UnderutilizedEquipment {
  equipment_type: string
  utilization_percentage: number
  idle_hours: number
  redeployment_opportunity: string
}

interface EquipmentUtilization {
  total_equipment_count: number
  average_utilization_percentage: number
  underutilized_equipment: UnderutilizedEquipment[]
}

interface ContractorPerformance {
  contractor_name: string
  performance_rating: string
  on_time_delivery: number
  quality_score: number
  issues: string[]
}

interface Bottleneck {
  resource_type: string
  description: string
  impact: string
  affected_activities: string[]
}

interface OptimizationRecommendation {
  recommendation: string
  expected_improvement: string
  implementation_effort: string
}

interface ResourceAnalysis {
  workforce_analysis: WorkforceAnalysis
  equipment_utilization: EquipmentUtilization
  contractor_performance: ContractorPerformance[]
  bottlenecks: Bottleneck[]
  optimization_recommendations: OptimizationRecommendation[]
  summary: string
}

interface UnmitigatedRisk {
  risk_id: string
  risk_name: string
  category: string
  probability: string
  impact: string
  exposure_value: number
  description: string
  current_status: string
}

interface MitigationStrategy {
  risk_name: string
  strategy: string
  actions: string[]
  mitigation_cost: number
  expected_reduction: string
  timeline: string
}

interface EmergingRisk {
  risk_name: string
  indicators: string[]
  monitoring: string
}

interface RiskAnalysis {
  overall_risk_score: number
  risk_category_breakdown: {
    technical_risks: number
    schedule_risks: number
    budget_risks: number
    safety_risks: number
    regulatory_risks: number
  }
  unmitigated_risks: UnmitigatedRisk[]
  mitigation_strategies: MitigationStrategy[]
  emerging_risks: EmergingRisk[]
  summary: string
}

interface NonCompliantItem {
  standard: string
  description: string
  severity: string
  deadline: string
  status: string
}

interface SafetyViolation {
  violation_type: string
  date: string
  severity: string
  status: string
}

interface QualityDeviation {
  item: string
  deviation: string
  corrective_action: string
}

interface ComplianceGap {
  category: string
  gap_description: string
  impact: string
  recommended_action: string
  target_closure_date: string
}

interface ComplianceAnalysis {
  overall_compliance_score: string
  regulatory_compliance: {
    cerc_standards_compliance: string
    cea_standards_compliance: string
    non_compliant_items: NonCompliantItem[]
  }
  safety_compliance: {
    safety_score: string
    incident_count: number
    lost_time_injuries: number
    safety_violations: SafetyViolation[]
  }
  environmental_compliance: {
    clearances_obtained: number
    clearances_pending: number
    environmental_violations: any[]
  }
  quality_compliance: {
    quality_score: string
    failed_inspections: number
    rework_items: number
    quality_deviations: QualityDeviation[]
  }
  compliance_gaps: ComplianceGap[]
  summary: string
}

interface AggregatedFindings {
  schedule_analysis: ScheduleAnalysis
  budget_analysis: BudgetAnalysis
  resource_analysis: ResourceAnalysis
  risk_analysis: RiskAnalysis
  compliance_analysis: ComplianceAnalysis
}

interface PrioritizedRecommendation {
  priority: string
  category: string
  recommendation: string
  expected_impact: string
  cost_savings_potential: number
  schedule_recovery_days: number
  implementation_effort: string
}

interface QuantifiedOpportunities {
  total_cost_savings_potential: number
  total_schedule_recovery_days: number
  risk_reduction_value: number
  efficiency_improvement_percentage: number
}

interface ActionPlanItem {
  action: string
  owner: string
  deadline: string
  dependencies: string[]
}

interface AnalysisResult {
  executive_summary: ExecutiveSummary
  aggregated_findings: AggregatedFindings
  prioritized_recommendations: PrioritizedRecommendation[]
  quantified_opportunities: QuantifiedOpportunities
  action_plan: ActionPlanItem[]
  summary: string
}

// Agent ID from workflow
const MANAGER_AGENT_ID = '696f4ebfb50537828e0b1006'

// Sample projects
const SAMPLE_PROJECTS = [
  'XYZ 400kV Substation - Delhi NCR',
  'ABC 220kV Substation - Mumbai',
  'PQR 400kV Substation - Bangalore',
  'LMN 132kV Substation - Chennai'
]

// Recent analyses mock data
const RECENT_ANALYSES = [
  { date: '2026-01-18', project: 'XYZ 400kV Substation - Delhi NCR', status: 'completed' },
  { date: '2026-01-15', project: 'ABC 220kV Substation - Mumbai', status: 'completed' },
  { date: '2026-01-10', project: 'PQR 400kV Substation - Bangalore', status: 'completed' }
]

// Inline components
function Header() {
  return (
    <header className="bg-[#003366] text-white px-6 py-4 shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Activity className="h-8 w-8" />
          <div>
            <h1 className="text-2xl font-bold">Powergrid Substation Analysis</h1>
            <p className="text-sm text-gray-300">Project Gap Analysis System</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Settings className="h-5 w-5 cursor-pointer hover:text-gray-300" />
        </div>
      </div>
    </header>
  )
}

function Sidebar({ activeView, setActiveView }: { activeView: string; setActiveView: (view: string) => void }) {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-[calc(100vh-64px)]">
      <nav className="p-4 space-y-2">
        <button
          onClick={() => setActiveView('dashboard')}
          className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors ${
            activeView === 'dashboard'
              ? 'bg-[#003366] text-white'
              : 'hover:bg-gray-100 text-gray-700'
          }`}
        >
          <BarChart className="h-5 w-5" />
          Dashboard
        </button>
        <button
          onClick={() => setActiveView('results')}
          className={`w-full text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-colors ${
            activeView === 'results'
              ? 'bg-[#003366] text-white'
              : 'hover:bg-gray-100 text-gray-700'
          }`}
        >
          <FileText className="h-5 w-5" />
          Analysis Results
        </button>
      </nav>
    </aside>
  )
}

function FileUploadDropzone({ onFileSelect }: { onFileSelect: (files: FileList | null) => void }) {
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFileSelect(e.dataTransfer.files)
    }
  }

  return (
    <div
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
        dragActive ? 'border-[#003366] bg-blue-50' : 'border-gray-300 hover:border-gray-400'
      }`}
    >
      <Upload className="h-12 w-12 mx-auto text-gray-400 mb-3" />
      <p className="text-gray-600 mb-2">Drag and drop files here, or click to browse</p>
      <p className="text-sm text-gray-500">Supported formats: Excel, CSV, PDF</p>
      <input
        type="file"
        multiple
        accept=".xlsx,.xls,.csv,.pdf"
        onChange={(e) => onFileSelect(e.target.files)}
        className="hidden"
        id="file-upload"
      />
      <label htmlFor="file-upload">
        <Button variant="outline" className="mt-4" asChild>
          <span className="cursor-pointer">Browse Files</span>
        </Button>
      </label>
    </div>
  )
}

function DashboardView({
  selectedProject,
  setSelectedProject,
  analysisScope,
  setAnalysisScope,
  onRunAnalysis,
  loading
}: {
  selectedProject: string
  setSelectedProject: (project: string) => void
  analysisScope: string
  setAnalysisScope: (scope: string) => void
  onRunAnalysis: () => void
  loading: boolean
}) {
  const [files, setFiles] = useState<FileList | null>(null)

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Upload Project Documents</CardTitle>
          <CardDescription>Upload project reports, schedules, and data files</CardDescription>
        </CardHeader>
        <CardContent>
          <FileUploadDropzone onFileSelect={setFiles} />
          {files && files.length > 0 && (
            <div className="mt-4 space-y-2">
              {Array.from(files).map((file, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
                  <FileText className="h-4 w-4" />
                  {file.name}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Project Selection</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="project">Select Project</Label>
              <Select value={selectedProject} onValueChange={setSelectedProject}>
                <SelectTrigger id="project" className="mt-2">
                  <SelectValue placeholder="Choose a project" />
                </SelectTrigger>
                <SelectContent>
                  {SAMPLE_PROJECTS.map((project) => (
                    <SelectItem key={project} value={project}>
                      {project}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="scope">Analysis Scope</Label>
              <Select value={analysisScope} onValueChange={setAnalysisScope}>
                <SelectTrigger id="scope" className="mt-2">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="single">Single Project</SelectItem>
                  <SelectItem value="portfolio">Portfolio Analysis</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={onRunAnalysis}
              className="w-full bg-[#003366] hover:bg-[#004080] text-white"
              disabled={loading || !selectedProject}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Running Analysis...
                </>
              ) : (
                <>
                  <Play className="mr-2 h-4 w-4" />
                  Run Analysis
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Total Projects</span>
              <span className="font-semibold">4</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Analyses Completed</span>
              <span className="font-semibold">3</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Critical Issues</span>
              <Badge variant="destructive">5</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Avg Health Score</span>
              <span className="font-semibold text-[#10B981]">68%</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Analyses</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Project Name</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {RECENT_ANALYSES.map((analysis, index) => (
                <TableRow key={index}>
                  <TableCell className="text-sm">{analysis.date}</TableCell>
                  <TableCell className="text-sm">{analysis.project}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      {analysis.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

function HealthScoreCard({ score, critical_count }: { score: string; critical_count: string }) {
  const scoreNum = parseInt(score)
  const color = scoreNum >= 70 ? '#10B981' : scoreNum >= 50 ? '#F59E0B' : '#EF4444'

  return (
    <Card className="border-l-4" style={{ borderLeftColor: color }}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5" />
          Project Health Score
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-3 mb-3">
          <span className="text-5xl font-bold" style={{ color }}>{score}%</span>
        </div>
        <Progress value={scoreNum} className="mb-4" />
        <div className="flex items-center gap-2">
          <AlertCircle className="h-4 w-4 text-red-500" />
          <span className="text-sm text-gray-600">
            <span className="font-semibold text-red-600">{critical_count}</span> Critical Issues Identified
          </span>
        </div>
      </CardContent>
    </Card>
  )
}

function SavingsSummaryCard({ opportunities }: { opportunities: QuantifiedOpportunities }) {
  return (
    <Card className="border-l-4 border-l-[#10B981]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <DollarSign className="h-5 w-5 text-[#10B981]" />
          Quantified Opportunities
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="h-4 w-4 text-green-600" />
            <span className="text-sm text-gray-600">Cost Savings Potential</span>
          </div>
          <span className="text-3xl font-bold text-green-600">₹{opportunities.total_cost_savings_potential} Cr</span>
        </div>
        <Separator />
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Clock className="h-4 w-4 text-blue-600" />
            <span className="text-sm text-gray-600">Schedule Recovery</span>
          </div>
          <span className="text-3xl font-bold text-blue-600">{opportunities.total_schedule_recovery_days} Days</span>
        </div>
        <Separator />
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-600">Risk Reduction</span>
            <p className="font-semibold text-lg">₹{opportunities.risk_reduction_value} Cr</p>
          </div>
          <div>
            <span className="text-gray-600">Efficiency Gain</span>
            <p className="font-semibold text-lg">{opportunities.efficiency_improvement_percentage}%</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function ScheduleAnalysisSection({ analysis }: { analysis: ScheduleAnalysis }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-[#003366]" />
          Schedule Analysis
        </CardTitle>
        <CardDescription>{analysis.summary}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            <span className="font-semibold text-red-900">Overall Variance: {analysis.overall_variance_days} Days</span>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-gray-900">Critical Path Delays</h4>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Activity</TableHead>
                <TableHead>Planned Date</TableHead>
                <TableHead>Forecast Date</TableHead>
                <TableHead>Variance</TableHead>
                <TableHead>Impact</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {analysis.critical_path_delays.map((delay, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{delay.activity}</TableCell>
                  <TableCell>{delay.planned_date}</TableCell>
                  <TableCell>{delay.actual_forecast_date}</TableCell>
                  <TableCell className="text-red-600 font-semibold">{delay.variance_days} days</TableCell>
                  <TableCell>
                    <Badge variant={delay.impact === 'high' ? 'destructive' : 'secondary'}>
                      {delay.impact}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-gray-900">Milestone Slippages</h4>
          <div className="space-y-2">
            {analysis.milestone_slippages.map((slippage, index) => (
              <div key={index} className="border rounded-lg p-3">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-medium text-gray-900">{slippage.milestone}</span>
                  <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                    {slippage.delay_days} days delayed
                  </Badge>
                </div>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>Baseline: {slippage.baseline_date} → Forecast: {slippage.current_forecast}</p>
                  <p className="text-gray-500">{slippage.reason}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-gray-900 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-green-600" />
            Compression Opportunities
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {analysis.compression_opportunities.map((opp, index) => (
              <Card key={index} className="border-l-4 border-l-green-500">
                <CardContent className="pt-4">
                  <p className="font-medium text-gray-900 mb-2">{opp.activity}</p>
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="h-4 w-4 text-green-600" />
                    <span className="text-green-600 font-semibold">{opp.potential_savings_days} days</span>
                  </div>
                  <p className="text-xs text-gray-600">Method: {opp.method}</p>
                  <Badge variant="outline" className="mt-2 text-xs">
                    {opp.feasibility} feasibility
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function BudgetAnalysisSection({ analysis }: { analysis: BudgetAnalysis }) {
  const { earned_value_metrics } = analysis

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <DollarSign className="h-5 w-5 text-[#003366]" />
          Budget Performance Analysis
        </CardTitle>
        <CardDescription>{analysis.summary}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Total Budget</p>
            <p className="text-2xl font-bold text-gray-900">₹{analysis.total_budget} Cr</p>
          </div>
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Actual Cost</p>
            <p className="text-2xl font-bold text-gray-900">₹{analysis.actual_cost} Cr</p>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Budget Variance</p>
            <p className="text-2xl font-bold text-red-600">₹{analysis.budget_variance} Cr ({analysis.budget_variance_percentage}%)</p>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-gray-900">Earned Value Metrics</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="border rounded-lg p-3">
              <p className="text-xs text-gray-600 mb-1">Planned Value (PV)</p>
              <p className="text-lg font-semibold">₹{earned_value_metrics.planned_value} Cr</p>
            </div>
            <div className="border rounded-lg p-3">
              <p className="text-xs text-gray-600 mb-1">Earned Value (EV)</p>
              <p className="text-lg font-semibold">₹{earned_value_metrics.earned_value} Cr</p>
            </div>
            <div className="border rounded-lg p-3">
              <p className="text-xs text-gray-600 mb-1">Cost Performance Index</p>
              <p className="text-lg font-semibold">{earned_value_metrics.cost_performance_index}</p>
            </div>
            <div className="border rounded-lg p-3">
              <p className="text-xs text-gray-600 mb-1">Schedule Performance Index</p>
              <p className="text-lg font-semibold">{earned_value_metrics.schedule_performance_index}</p>
            </div>
            <div className="border rounded-lg p-3">
              <p className="text-xs text-gray-600 mb-1">Estimate at Completion</p>
              <p className="text-lg font-semibold">₹{earned_value_metrics.estimate_at_completion} Cr</p>
            </div>
            <div className="border rounded-lg p-3">
              <p className="text-xs text-gray-600 mb-1">Estimate to Complete</p>
              <p className="text-lg font-semibold">₹{earned_value_metrics.estimate_to_complete} Cr</p>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-gray-900">Cost Overruns</h4>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Work Package</TableHead>
                <TableHead>Budgeted</TableHead>
                <TableHead>Actual</TableHead>
                <TableHead>Variance</TableHead>
                <TableHead>Reason</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {analysis.cost_overruns.map((overrun, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{overrun.work_package}</TableCell>
                  <TableCell>₹{overrun.budgeted_cost} Cr</TableCell>
                  <TableCell>₹{overrun.actual_cost} Cr</TableCell>
                  <TableCell className="text-red-600 font-semibold">
                    ₹{overrun.variance} Cr ({overrun.variance_percentage}%)
                  </TableCell>
                  <TableCell className="text-sm text-gray-600">{overrun.reason}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-gray-900 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-green-600" />
            Savings Opportunities
          </h4>
          <div className="space-y-2">
            {analysis.savings_opportunities.map((opp, index) => (
              <div key={index} className="border-l-4 border-l-green-500 bg-green-50 rounded-lg p-3">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <Badge variant="outline" className="mb-2 text-xs">{opp.category}</Badge>
                    <p className="text-sm text-gray-900">{opp.description}</p>
                  </div>
                  <span className="text-green-600 font-bold text-lg">₹{opp.potential_savings} Cr</span>
                </div>
                <p className="text-xs text-gray-600">Implementation: {opp.implementation_difficulty}</p>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function ResourceAnalysisSection({ analysis }: { analysis: ResourceAnalysis }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5 text-[#003366]" />
          Resource Utilization Analysis
        </CardTitle>
        <CardDescription>{analysis.summary}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold mb-3 text-gray-900">Workforce Analysis</h4>
            <div className="space-y-3">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-sm text-gray-600">Total Headcount</p>
                <p className="text-2xl font-bold">{analysis.workforce_analysis.total_headcount}</p>
              </div>
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                <p className="text-sm text-gray-600">Average Utilization</p>
                <p className="text-2xl font-bold">{analysis.workforce_analysis.average_utilization_percentage}%</p>
                <Progress value={analysis.workforce_analysis.average_utilization_percentage} className="mt-2" />
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-3 text-gray-900">Equipment Utilization</h4>
            <div className="space-y-3">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-sm text-gray-600">Total Equipment</p>
                <p className="text-2xl font-bold">{analysis.equipment_utilization.total_equipment_count}</p>
              </div>
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                <p className="text-sm text-gray-600">Average Utilization</p>
                <p className="text-2xl font-bold">{analysis.equipment_utilization.average_utilization_percentage}%</p>
                <Progress value={analysis.equipment_utilization.average_utilization_percentage} className="mt-2" />
              </div>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-gray-900">Underutilized Teams</h4>
          <div className="space-y-2">
            {analysis.workforce_analysis.underutilized_teams.map((team, index) => (
              <div key={index} className="border rounded-lg p-3">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-medium text-gray-900">{team.team_name}</span>
                  <Badge variant="outline" className="bg-orange-50 text-orange-700">
                    {team.current_utilization}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600">Target: {team.optimal_utilization}</p>
                <p className="text-xs text-gray-500 mt-1">{team.reason}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-gray-900">Underutilized Equipment</h4>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Equipment</TableHead>
                <TableHead>Utilization</TableHead>
                <TableHead>Idle Hours</TableHead>
                <TableHead>Redeployment Opportunity</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {analysis.equipment_utilization.underutilized_equipment.map((equip, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{equip.equipment_type}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-orange-50 text-orange-700">
                      {equip.utilization_percentage}%
                    </Badge>
                  </TableCell>
                  <TableCell>{equip.idle_hours}h</TableCell>
                  <TableCell className="text-sm text-gray-600">{equip.redeployment_opportunity}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-gray-900">Contractor Performance</h4>
          {analysis.contractor_performance.map((contractor, index) => (
            <div key={index} className="border rounded-lg p-4 mb-3">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h5 className="font-semibold text-gray-900">{contractor.contractor_name}</h5>
                  <Badge variant="outline" className="mt-1">
                    {contractor.performance_rating}
                  </Badge>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">On-time: {contractor.on_time_delivery}%</p>
                  <p className="text-sm text-gray-600">Quality: {contractor.quality_score}%</p>
                </div>
              </div>
              {contractor.issues.length > 0 && (
                <div className="mt-2">
                  <p className="text-xs font-semibold text-gray-700 mb-1">Issues:</p>
                  <ul className="list-disc list-inside space-y-1">
                    {contractor.issues.map((issue, idx) => (
                      <li key={idx} className="text-xs text-gray-600">{issue}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-gray-900 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-red-600" />
            Bottlenecks
          </h4>
          <div className="space-y-2">
            {analysis.bottlenecks.map((bottleneck, index) => (
              <div key={index} className="border-l-4 border-l-red-500 bg-red-50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="destructive">{bottleneck.impact} impact</Badge>
                  <span className="text-sm text-gray-700">{bottleneck.resource_type}</span>
                </div>
                <p className="text-sm text-gray-900 mb-2">{bottleneck.description}</p>
                <p className="text-xs text-gray-600">
                  Affected: {bottleneck.affected_activities.join(', ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function RiskAnalysisSection({ analysis }: { analysis: RiskAnalysis }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-[#003366]" />
          Risk Assessment Analysis
        </CardTitle>
        <CardDescription>{analysis.summary}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">Overall Risk Score</p>
            <p className="text-3xl font-bold text-red-600">{analysis.overall_risk_score}</p>
            <Progress value={analysis.overall_risk_score} className="mt-2" />
          </div>

          <div className="border rounded-lg p-4">
            <p className="text-sm font-semibold text-gray-700 mb-3">Risk Category Breakdown</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Technical Risks</span>
                <Badge variant="outline">{analysis.risk_category_breakdown.technical_risks}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Schedule Risks</span>
                <Badge variant="outline">{analysis.risk_category_breakdown.schedule_risks}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Budget Risks</span>
                <Badge variant="outline">{analysis.risk_category_breakdown.budget_risks}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Safety Risks</span>
                <Badge variant="outline">{analysis.risk_category_breakdown.safety_risks}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Regulatory Risks</span>
                <Badge variant="outline">{analysis.risk_category_breakdown.regulatory_risks}</Badge>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-gray-900 flex items-center gap-2">
            <XCircle className="h-4 w-4 text-red-600" />
            Unmitigated Risks ({analysis.unmitigated_risks.length})
          </h4>
          <div className="space-y-3">
            {analysis.unmitigated_risks.map((risk, index) => (
              <div key={index} className="border-l-4 border-l-red-500 bg-red-50 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-gray-900">{risk.risk_name}</span>
                      <Badge variant="outline" className="text-xs">{risk.risk_id}</Badge>
                    </div>
                    <div className="flex gap-2 mb-2">
                      <Badge variant="destructive" className="text-xs">{risk.category}</Badge>
                      <Badge variant="outline" className="text-xs bg-red-100 text-red-700">
                        {risk.probability} probability
                      </Badge>
                      <Badge variant="outline" className="text-xs bg-red-100 text-red-700">
                        {risk.impact} impact
                      </Badge>
                    </div>
                  </div>
                  <span className="text-red-600 font-bold text-lg">EV: {risk.exposure_value}</span>
                </div>
                <p className="text-sm text-gray-700">{risk.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-gray-900">Mitigation Strategies</h4>
          <Accordion type="single" collapsible className="w-full">
            {analysis.mitigation_strategies.map((strategy, index) => (
              <AccordionItem key={index} value={`strategy-${index}`}>
                <AccordionTrigger className="text-left">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>{strategy.risk_name}</span>
                    <Badge variant="outline" className="ml-2 text-xs">{strategy.strategy}</Badge>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-3 pt-2">
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-1">Recommended Actions:</p>
                      <ul className="list-disc list-inside space-y-1">
                        {strategy.actions.map((action, idx) => (
                          <li key={idx} className="text-sm text-gray-600">{action}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Mitigation Cost</p>
                        <p className="font-semibold">₹{strategy.mitigation_cost} Cr</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Risk Reduction</p>
                        <p className="font-semibold text-green-600">{strategy.expected_reduction}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Timeline</p>
                        <p className="font-semibold">{strategy.timeline}</p>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {analysis.emerging_risks.length > 0 && (
          <div>
            <h4 className="font-semibold mb-3 text-gray-900 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              Emerging Risks
            </h4>
            {analysis.emerging_risks.map((risk, index) => (
              <div key={index} className="border-l-4 border-l-amber-500 bg-amber-50 rounded-lg p-3 mb-2">
                <p className="font-semibold text-gray-900 mb-2">{risk.risk_name}</p>
                <p className="text-sm text-gray-700 mb-2">Indicators:</p>
                <ul className="list-disc list-inside space-y-1 mb-2">
                  {risk.indicators.map((indicator, idx) => (
                    <li key={idx} className="text-sm text-gray-600">{indicator}</li>
                  ))}
                </ul>
                <p className="text-xs text-gray-600">Monitoring: {risk.monitoring}</p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function ComplianceAnalysisSection({ analysis }: { analysis: ComplianceAnalysis }) {
  const overallScore = parseInt(analysis.overall_compliance_score.split(' ')[0])
  const cercScore = parseInt(analysis.regulatory_compliance.cerc_standards_compliance.split(' ')[0])
  const ceaScore = parseInt(analysis.regulatory_compliance.cea_standards_compliance.split(' ')[0])
  const safetyScore = parseInt(analysis.safety_compliance.safety_score.split(' ')[0])
  const qualityScore = parseInt(analysis.quality_compliance.quality_score.split(' ')[0])

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle className="h-5 w-5 text-[#003366]" />
          Compliance Audit Analysis
        </CardTitle>
        <CardDescription>{analysis.summary}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-gray-600 mb-1">Overall Compliance Score</p>
          <p className="text-3xl font-bold text-blue-600 mb-2">{overallScore}%</p>
          <Progress value={overallScore} className="h-2" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="border rounded-lg p-3">
            <p className="text-xs text-gray-600 mb-1">CERC Standards</p>
            <p className="text-xl font-bold text-gray-900">{cercScore}%</p>
            <Progress value={cercScore} className="mt-1 h-1" />
          </div>
          <div className="border rounded-lg p-3">
            <p className="text-xs text-gray-600 mb-1">CEA Standards</p>
            <p className="text-xl font-bold text-gray-900">{ceaScore}%</p>
            <Progress value={ceaScore} className="mt-1 h-1" />
          </div>
          <div className="border rounded-lg p-3">
            <p className="text-xs text-gray-600 mb-1">Safety Score</p>
            <p className="text-xl font-bold text-gray-900">{safetyScore}%</p>
            <Progress value={safetyScore} className="mt-1 h-1" />
          </div>
          <div className="border rounded-lg p-3">
            <p className="text-xs text-gray-600 mb-1">Quality Score</p>
            <p className="text-xl font-bold text-gray-900">{qualityScore}%</p>
            <Progress value={qualityScore} className="mt-1 h-1" />
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-gray-900 flex items-center gap-2">
            <XCircle className="h-4 w-4 text-red-600" />
            Non-Compliant Items
          </h4>
          <div className="space-y-2">
            {analysis.regulatory_compliance.non_compliant_items.map((item, index) => (
              <div key={index} className="border-l-4 border-l-red-500 bg-red-50 rounded-lg p-3">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <Badge variant="destructive" className="mb-2 text-xs">{item.severity}</Badge>
                    <p className="font-semibold text-gray-900 text-sm mb-1">{item.standard}</p>
                    <p className="text-sm text-gray-700">{item.description}</p>
                  </div>
                  <Badge variant="outline" className={`ml-2 text-xs ${
                    item.status === 'open' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {item.status}
                  </Badge>
                </div>
                <p className="text-xs text-gray-600">Deadline: {item.deadline}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-gray-900">Safety Compliance</h4>
          <div className="grid grid-cols-3 gap-4 mb-3">
            <div className="border rounded-lg p-3">
              <p className="text-xs text-gray-600">Incident Count</p>
              <p className="text-lg font-semibold">{analysis.safety_compliance.incident_count}</p>
            </div>
            <div className="border rounded-lg p-3">
              <p className="text-xs text-gray-600">Lost Time Injuries</p>
              <p className="text-lg font-semibold text-green-600">{analysis.safety_compliance.lost_time_injuries}</p>
            </div>
            <div className="border rounded-lg p-3">
              <p className="text-xs text-gray-600">Safety Violations</p>
              <p className="text-lg font-semibold text-red-600">{analysis.safety_compliance.safety_violations.length}</p>
            </div>
          </div>
          {analysis.safety_compliance.safety_violations.length > 0 && (
            <div className="space-y-2">
              {analysis.safety_compliance.safety_violations.map((violation, index) => (
                <div key={index} className="border rounded-lg p-3 text-sm">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-900">{violation.violation_type}</p>
                      <p className="text-xs text-gray-600">{violation.date}</p>
                    </div>
                    <div className="flex gap-2">
                      <Badge variant="outline" className={`text-xs ${
                        violation.severity === 'high' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {violation.severity}
                      </Badge>
                      <Badge variant="outline" className="text-xs">{violation.status}</Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-gray-900">Environmental Compliance</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="border rounded-lg p-3">
              <p className="text-sm text-gray-600">Clearances Obtained</p>
              <p className="text-2xl font-bold text-green-600">{analysis.environmental_compliance.clearances_obtained}</p>
            </div>
            <div className="border rounded-lg p-3">
              <p className="text-sm text-gray-600">Clearances Pending</p>
              <p className="text-2xl font-bold text-gray-900">{analysis.environmental_compliance.clearances_pending}</p>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-gray-900">Quality Deviations</h4>
          <div className="grid grid-cols-3 gap-4 mb-3">
            <div className="border rounded-lg p-3">
              <p className="text-xs text-gray-600">Failed Inspections</p>
              <p className="text-lg font-semibold text-red-600">{analysis.quality_compliance.failed_inspections}</p>
            </div>
            <div className="border rounded-lg p-3">
              <p className="text-xs text-gray-600">Rework Items</p>
              <p className="text-lg font-semibold text-amber-600">{analysis.quality_compliance.rework_items}</p>
            </div>
            <div className="border rounded-lg p-3">
              <p className="text-xs text-gray-600">Quality Score</p>
              <p className="text-lg font-semibold text-green-600">{qualityScore}%</p>
            </div>
          </div>
          {analysis.quality_compliance.quality_deviations.length > 0 && (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead>Deviation</TableHead>
                  <TableHead>Corrective Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {analysis.quality_compliance.quality_deviations.map((deviation, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium text-sm">{deviation.item}</TableCell>
                    <TableCell className="text-sm text-red-600">{deviation.deviation}</TableCell>
                    <TableCell className="text-sm text-gray-600">{deviation.corrective_action}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>

        <div>
          <h4 className="font-semibold mb-3 text-gray-900">Compliance Gaps Summary</h4>
          <div className="space-y-2">
            {analysis.compliance_gaps.map((gap, index) => (
              <div key={index} className="border-l-4 border-l-amber-500 bg-amber-50 rounded-lg p-3">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <Badge variant="outline" className="mb-2 text-xs">{gap.category}</Badge>
                    <p className="text-sm font-semibold text-gray-900 mb-1">{gap.gap_description}</p>
                    <p className="text-sm text-gray-700">{gap.recommended_action}</p>
                  </div>
                  <Badge variant="outline" className={`ml-2 text-xs ${
                    gap.impact === 'high' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {gap.impact} impact
                  </Badge>
                </div>
                <p className="text-xs text-gray-600">Target closure: {gap.target_closure_date}</p>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function RecommendationsPanel({ recommendations }: { recommendations: PrioritizedRecommendation[] }) {
  const critical = recommendations.filter(r => r.priority === 'critical')
  const high = recommendations.filter(r => r.priority === 'high')
  const medium = recommendations.filter(r => r.priority === 'medium')

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-[#003366]" />
          Prioritized Recommendations
        </CardTitle>
        <CardDescription>Actionable recommendations prioritized by impact and urgency</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="critical" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="critical" className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4" />
              Critical ({critical.length})
            </TabsTrigger>
            <TabsTrigger value="high" className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              High ({high.length})
            </TabsTrigger>
            <TabsTrigger value="medium" className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4" />
              Medium ({medium.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="critical" className="space-y-3 mt-4">
            {critical.map((rec, index) => (
              <div key={index} className="border-l-4 border-l-red-600 bg-red-50 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <Badge variant="outline" className="mb-2 text-xs">{rec.category}</Badge>
                    <p className="font-semibold text-gray-900 mb-2">{rec.recommendation}</p>
                    <p className="text-sm text-gray-700 mb-3">{rec.expected_impact}</p>
                    <div className="grid grid-cols-3 gap-3 text-sm">
                      <div className="bg-white rounded p-2">
                        <p className="text-xs text-gray-600">Cost Savings</p>
                        <p className="font-semibold text-green-600">₹{rec.cost_savings_potential} Cr</p>
                      </div>
                      <div className="bg-white rounded p-2">
                        <p className="text-xs text-gray-600">Schedule Recovery</p>
                        <p className="font-semibold text-blue-600">{rec.schedule_recovery_days} days</p>
                      </div>
                      <div className="bg-white rounded p-2">
                        <p className="text-xs text-gray-600">Effort</p>
                        <p className="font-semibold text-gray-900">{rec.implementation_effort}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="high" className="space-y-3 mt-4">
            {high.map((rec, index) => (
              <div key={index} className="border-l-4 border-l-amber-600 bg-amber-50 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <Badge variant="outline" className="mb-2 text-xs">{rec.category}</Badge>
                    <p className="font-semibold text-gray-900 mb-2">{rec.recommendation}</p>
                    <p className="text-sm text-gray-700 mb-3">{rec.expected_impact}</p>
                    <div className="grid grid-cols-3 gap-3 text-sm">
                      <div className="bg-white rounded p-2">
                        <p className="text-xs text-gray-600">Cost Savings</p>
                        <p className="font-semibold text-green-600">₹{rec.cost_savings_potential} Cr</p>
                      </div>
                      <div className="bg-white rounded p-2">
                        <p className="text-xs text-gray-600">Schedule Recovery</p>
                        <p className="font-semibold text-blue-600">{rec.schedule_recovery_days} days</p>
                      </div>
                      <div className="bg-white rounded p-2">
                        <p className="text-xs text-gray-600">Effort</p>
                        <p className="font-semibold text-gray-900">{rec.implementation_effort}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="medium" className="space-y-3 mt-4">
            {medium.map((rec, index) => (
              <div key={index} className="border-l-4 border-l-blue-600 bg-blue-50 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <Badge variant="outline" className="mb-2 text-xs">{rec.category}</Badge>
                    <p className="font-semibold text-gray-900 mb-2">{rec.recommendation}</p>
                    <p className="text-sm text-gray-700 mb-3">{rec.expected_impact}</p>
                    <div className="grid grid-cols-3 gap-3 text-sm">
                      <div className="bg-white rounded p-2">
                        <p className="text-xs text-gray-600">Cost Savings</p>
                        <p className="font-semibold text-green-600">₹{rec.cost_savings_potential} Cr</p>
                      </div>
                      <div className="bg-white rounded p-2">
                        <p className="text-xs text-gray-600">Schedule Recovery</p>
                        <p className="font-semibold text-blue-600">{rec.schedule_recovery_days} days</p>
                      </div>
                      <div className="bg-white rounded p-2">
                        <p className="text-xs text-gray-600">Effort</p>
                        <p className="font-semibold text-gray-900">{rec.implementation_effort}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}

function ActionPlanSection({ actionPlan }: { actionPlan: ActionPlanItem[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-[#003366]" />
          Action Plan
        </CardTitle>
        <CardDescription>Detailed action items with owners and deadlines</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {actionPlan.map((item, index) => (
            <div key={index} className="border rounded-lg p-4">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 mb-2">{item.action}</p>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4 text-gray-500" />
                      <span className="text-gray-700">{item.owner}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4 text-gray-500" />
                      <span className="text-gray-700">{item.deadline}</span>
                    </div>
                  </div>
                </div>
              </div>
              {item.dependencies.length > 0 && (
                <div className="mt-2">
                  <p className="text-xs font-semibold text-gray-700 mb-1">Dependencies:</p>
                  <div className="flex flex-wrap gap-1">
                    {item.dependencies.map((dep, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {dep}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function ResultsView({ response, projectName }: { response: NormalizedAgentResponse; projectName: string }) {
  const result = response.result as AnalysisResult

  const handleExportPDF = () => {
    window.print()
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Analysis Results</h2>
          <p className="text-gray-600">{projectName}</p>
        </div>
        <Button onClick={handleExportPDF} className="bg-[#003366] hover:bg-[#004080]">
          <Download className="mr-2 h-4 w-4" />
          Export PDF
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <HealthScoreCard
          score={result.executive_summary.project_health_score}
          critical_count={result.executive_summary.critical_issues_count}
        />
        <SavingsSummaryCard opportunities={result.quantified_opportunities} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Executive Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div className="border rounded-lg p-3">
              <p className="text-xs text-gray-600">Cost Variance</p>
              <p className="text-lg font-semibold text-red-600">₹{result.executive_summary.total_cost_variance} Cr</p>
            </div>
            <div className="border rounded-lg p-3">
              <p className="text-xs text-gray-600">Schedule Variance</p>
              <p className="text-lg font-semibold text-red-600">{result.executive_summary.total_schedule_variance_days} days</p>
            </div>
            <div className="border rounded-lg p-3">
              <p className="text-xs text-gray-600">Risk Exposure</p>
              <Badge variant="destructive" className="mt-1">{result.executive_summary.risk_exposure_level}</Badge>
            </div>
            <div className="border rounded-lg p-3">
              <p className="text-xs text-gray-600">Compliance Status</p>
              <Badge variant="outline" className="mt-1 bg-amber-50 text-amber-700">
                {result.executive_summary.compliance_status}
              </Badge>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-2 text-gray-900">Key Findings</h4>
            <ul className="space-y-2">
              {result.executive_summary.key_findings.map((finding, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                  <span className="text-[#003366] font-bold flex-shrink-0">{index + 1}.</span>
                  <span>{finding}</span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>

      <ScheduleAnalysisSection analysis={result.aggregated_findings.schedule_analysis} />
      <BudgetAnalysisSection analysis={result.aggregated_findings.budget_analysis} />
      <ResourceAnalysisSection analysis={result.aggregated_findings.resource_analysis} />
      <RiskAnalysisSection analysis={result.aggregated_findings.risk_analysis} />
      <ComplianceAnalysisSection analysis={result.aggregated_findings.compliance_analysis} />
      <RecommendationsPanel recommendations={result.prioritized_recommendations} />
      <ActionPlanSection actionPlan={result.action_plan} />

      <Card>
        <CardHeader>
          <CardTitle>Project Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 leading-relaxed">{result.summary}</p>
        </CardContent>
      </Card>
    </div>
  )
}

export default function Home() {
  const [activeView, setActiveView] = useState('dashboard')
  const [selectedProject, setSelectedProject] = useState('XYZ 400kV Substation - Delhi NCR')
  const [analysisScope, setAnalysisScope] = useState('single')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [response, setResponse] = useState<NormalizedAgentResponse | null>(null)

  const handleRunAnalysis = async () => {
    setLoading(true)
    setError(null)

    try {
      const message = `Analyze substation project ${selectedProject} with the following data: Project started 6 months ago, 45% complete but should be 60%, budget ₹500 crore with ₹240 crore spent, workforce utilization at 68%, 3 high risks unmitigated, and 2 CERC compliance gaps identified.`

      const result = await callAIAgent(message, MANAGER_AGENT_ID)

      if (result.success && result.response.status === 'success') {
        setResponse(result.response)
        setActiveView('results')
      } else {
        setError(result.error || result.response.message || 'Analysis failed')
      }
    } catch (err) {
      setError('Network error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="flex">
        <Sidebar activeView={activeView} setActiveView={setActiveView} />
        <main className="flex-1 p-6">
          <ScrollArea className="h-[calc(100vh-96px)]">
            {error && (
              <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-2">
                <XCircle className="h-5 w-5 text-red-600" />
                <span className="text-red-700">{error}</span>
              </div>
            )}

            {activeView === 'dashboard' && (
              <DashboardView
                selectedProject={selectedProject}
                setSelectedProject={setSelectedProject}
                analysisScope={analysisScope}
                setAnalysisScope={setAnalysisScope}
                onRunAnalysis={handleRunAnalysis}
                loading={loading}
              />
            )}

            {activeView === 'results' && response && (
              <ResultsView response={response} projectName={selectedProject} />
            )}

            {activeView === 'results' && !response && (
              <Card>
                <CardContent className="py-12 text-center">
                  <FileText className="h-12 w-12 mx-auto text-gray-400 mb-3" />
                  <p className="text-gray-600">No analysis results yet. Run an analysis from the dashboard.</p>
                </CardContent>
              </Card>
            )}
          </ScrollArea>
        </main>
      </div>
    </div>
  )
}

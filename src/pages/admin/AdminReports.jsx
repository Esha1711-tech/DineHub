import { Download, FileText, Calendar, Filter } from 'lucide-react'

const reports = [
  { id: 1, title: 'Monthly Revenue Report', type: 'Financial', date: '2026-06-30', size: '2.4 MB' },
  { id: 2, title: 'User Activity Report', type: 'Analytics', date: '2026-06-28', size: '1.8 MB' },
  { id: 3, title: 'Restaurant Performance', type: 'Performance', date: '2026-06-25', size: '3.2 MB' },
  { id: 4, title: 'Order Summary Q2 2026', type: 'Financial', date: '2026-06-20', size: '4.1 MB' },
  { id: 5, title: 'Customer Feedback Report', type: 'Feedback', date: '2026-06-15', size: '1.5 MB' },
]

function AdminReports() {
  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-display font-bold text-dark mb-2">Reports</h1>
      <p className="text-gray-500 mb-8">Generate and download Dine Hub platform reports</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {reports.map((report) => (
          <div key={report.id} className="card p-6 hover:shadow-xl transition-all group">
            <div className="flex items-start justify-between mb-4">
              <div className="bg-primary/10 p-3 rounded-xl group-hover:bg-primary group-hover:text-white transition-colors">
                <FileText className="h-6 w-6 text-primary group-hover:text-white" />
              </div>
              <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-lg font-medium">{report.type}</span>
            </div>
            <h3 className="font-display font-bold text-dark mb-1">{report.title}</h3>
            <p className="text-gray-500 text-sm mb-4">{report.date} • {report.size}</p>
            <button className="flex items-center gap-2 text-primary font-medium text-sm hover:gap-3 transition-all">
              <Download className="h-4 w-4" /> Download PDF
            </button>
          </div>
        ))}
      </div>

      <div className="card p-6">
        <h3 className="text-lg font-display font-bold text-dark mb-4">Generate New Report</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <select className="input-field pl-10">
              <option>Report Type</option>
              <option>Financial</option>
              <option>Analytics</option>
              <option>Performance</option>
            </select>
          </div>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input type="date" className="input-field pl-10" />
          </div>
          <button className="btn-primary">Generate Report</button>
        </div>
      </div>
    </div>
  )
}

export default AdminReports
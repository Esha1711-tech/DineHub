import DataTable from '../../components/DataTable/DataTable'

const orders = [
  { id: 'ORD-001', customer: 'Ahmed Khan', items: 'Chicken Tikka, Mutton Biryani', total: 2050, status: 'Delivered', date: '2026-07-10' },
  { id: 'ORD-002', customer: 'Fatima Ali', items: 'Seekh Kebab (2)', total: 1500, status: 'Preparing', date: '2026-07-12' },
  { id: 'ORD-003', customer: 'Usman Tariq', items: 'Chicken Karahi, Naan (4)', total: 1500, status: 'Pending', date: '2026-07-12' },
]

const columns = [
  { key: 'id', label: 'Order ID' },
  { key: 'customer', label: 'Customer' },
  { key: 'items', label: 'Items' },
  { key: 'total', label: 'Total', render: (row) => <span className="font-bold text-primary">Rs. {row.total}</span> },
  {
    key: 'status',
    label: 'Status',
    render: (row) => (
      <span className={`badge ${row.status === 'Delivered' ? 'bg-green-100 text-green-700' : row.status === 'Preparing' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'}`}>
        {row.status}
      </span>
    )
  },
  { key: 'date', label: 'Date' },
]

function OwnerOrders() {
  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-display font-bold text-dark mb-2">Orders</h1>
      <p className="text-gray-500 mb-8">Track and manage customer orders</p>
      <DataTable columns={columns} data={orders} />
    </div>
  )
}

export default OwnerOrders
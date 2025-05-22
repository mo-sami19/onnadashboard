
import { useState, useEffect } from 'react';
import { 
  ArrowDown, 
  ArrowUp, 
  Calendar, 
  CreditCard, 
  DollarSign, 
  Package, 
  ShoppingBag, 
  Users 
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';

// Sample dashboard data for demo
const sampleData = {
  stats: {
    totalSales: 12580.55,
    salesGrowth: 12.5,
    orders: 145,
    ordersGrowth: 8.2,
    customers: 25,
    customersGrowth: 24.5,
    aov: 86.76,
    aovGrowth: 4.1
  },
  salesData: [
    { month: 'Jan', value: 2400 },
    { month: 'Feb', value: 1398 },
    { month: 'Mar', value: 9800 },
    { month: 'Apr', value: 3908 },
    { month: 'May', value: 4800 },
    { month: 'Jun', value: 3800 },
    { month: 'Jul', value: 4300 },
  ],
  categoryData: [
    { name: 'Necklaces', value: 4000 },
    { name: 'Bracelets', value: 3000 },
    { name: 'Earrings', value: 2000 },
    { name: 'Rings', value: 2780 },
    { name: 'Watches', value: 1890 },
    { name: 'Other', value: 2390 },
  ],
  recentOrders: [
    { id: '1', customer: 'John Smith', amount: 189.99, status: 'completed', date: '2023-05-21T14:30:00' },
    { id: '2', customer: 'Emily Johnson', amount: 89.95, status: 'processing', date: '2023-05-21T10:15:00' },
    { id: '3', customer: 'Michael Brown', amount: 210.50, status: 'completed', date: '2023-05-20T16:45:00' },
    { id: '4', customer: 'Jessica Williams', amount: 45.75, status: 'pending', date: '2023-05-20T09:20:00' },
  ]
};

// StatCard component for dashboard metrics
const StatCard = ({
  title,
  value,
  description,
  icon,
  change,
  loading = false,
}: {
  title: string;
  value: string;
  description?: string;
  icon: React.ReactNode;
  change?: { value: number; text: string };
  loading?: boolean;
}) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">
        {title}
      </CardTitle>
      <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
        {icon}
      </div>
    </CardHeader>
    <CardContent>
      {loading ? (
        <>
          <Skeleton className="h-7 w-20 mb-1" />
          <Skeleton className="h-4 w-24" />
        </>
      ) : (
        <>
          <div className="text-2xl font-bold">{value}</div>
          {change && (
            <p className="text-xs flex items-center">
              {change.value > 0 ? (
                <>
                  <ArrowUp className="h-4 w-4 text-green-500 mr-1" />
                  <span className="text-green-500">{change.value}%</span>
                </>
              ) : (
                <>
                  <ArrowDown className="h-4 w-4 text-red-500 mr-1" />
                  <span className="text-red-500">{Math.abs(change.value)}%</span>
                </>
              )}
              <span className="text-muted-foreground ml-1">{change.text}</span>
            </p>
          )}
          {description && <p className="text-xs text-muted-foreground">{description}</p>}
        </>
      )}
    </CardContent>
  </Card>
);

const DashboardPage = () => {
  const [timeRange, setTimeRange] = useState('7d');
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<typeof sampleData | null>(null);
  
  // Simulate loading dashboard data
  useEffect(() => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setData(sampleData);
      setLoading(false);
    }, 1500);
  }, [timeRange]);

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        
        <div className="flex items-center gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select time period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="year">This year</SelectItem>
            </SelectContent>
          </Select>
          
          <Button variant="outline">
            <Calendar className="mr-2 h-4 w-4" />
            Custom Range
          </Button>
        </div>
      </div>
      
      {/* Stats overview */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Sales"
          value={loading ? '...' : `$${data?.stats.totalSales.toLocaleString()}`}
          description={`${timeRange === '7d' ? '7 days' : timeRange === '30d' ? '30 days' : timeRange === '90d' ? '90 days' : 'this year'}`}
          icon={<DollarSign className="h-4 w-4 text-muted-foreground" />}
          change={loading ? undefined : { value: data!.stats.salesGrowth, text: 'from previous period' }}
          loading={loading}
        />
        
        <StatCard
          title="Total Orders"
          value={loading ? '...' : data?.stats.orders.toString() || '0'}
          description={`${timeRange === '7d' ? '7 days' : timeRange === '30d' ? '30 days' : timeRange === '90d' ? '90 days' : 'this year'}`}
          icon={<ShoppingBag className="h-4 w-4 text-muted-foreground" />}
          change={loading ? undefined : { value: data!.stats.ordersGrowth, text: 'from previous period' }}
          loading={loading}
        />
        
        <StatCard
          title="New Customers"
          value={loading ? '...' : data?.stats.customers.toString() || '0'}
          description={`${timeRange === '7d' ? '7 days' : timeRange === '30d' ? '30 days' : timeRange === '90d' ? '90 days' : 'this year'}`}
          icon={<Users className="h-4 w-4 text-muted-foreground" />}
          change={loading ? undefined : { value: data!.stats.customersGrowth, text: 'from previous period' }}
          loading={loading}
        />
        
        <StatCard
          title="Average Order Value"
          value={loading ? '...' : `$${data?.stats.aov.toLocaleString()}`}
          description={`${timeRange === '7d' ? '7 days' : timeRange === '30d' ? '30 days' : timeRange === '90d' ? '90 days' : 'this year'}`}
          icon={<CreditCard className="h-4 w-4 text-muted-foreground" />}
          change={loading ? undefined : { value: data!.stats.aovGrowth, text: 'from previous period' }}
          loading={loading}
        />
      </div>
      
      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Sales Trend Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Sales Trend</CardTitle>
            <CardDescription>
              Sales over the selected period
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="h-80 flex items-center justify-center">
                <Skeleton className="h-64 w-full" />
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={350}>
                <LineChart
                  data={data?.salesData}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="hsl(var(--primary))"
                    name="Sales ($)"
                    strokeWidth={2}
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
        
        {/* Sales by Category Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Sales by Category</CardTitle>
            <CardDescription>
              Distribution across product categories
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="h-80 flex items-center justify-center">
                <Skeleton className="h-64 w-full" />
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={350}>
                <BarChart
                  data={data?.categoryData}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar
                    dataKey="value"
                    name="Sales ($)"
                    fill="hsl(var(--primary))"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>
      
      {/* Recent Orders */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Orders</CardTitle>
          <CardDescription>
            Latest orders placed on your store
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex items-center gap-4">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-4 w-[250px]" />
                    <Skeleton className="h-4 w-[200px]" />
                  </div>
                  <Skeleton className="h-8 w-24" />
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-8">
              {data?.recentOrders.map((order) => (
                <div key={order.id} className="flex items-center">
                  <div className="mr-4 rounded-full bg-primary/10 p-2">
                    <Package className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Order #{order.id}</p>
                    <p className="text-xs text-muted-foreground">
                      {order.customer} • {new Date(order.date).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">${order.amount.toFixed(2)}</p>
                    <p
                      className={`text-xs ${
                        order.status === 'completed'
                          ? 'text-green-500'
                          : order.status === 'processing'
                          ? 'text-blue-500'
                          : 'text-yellow-500'
                      } capitalize`}
                    >
                      {order.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboardPage;

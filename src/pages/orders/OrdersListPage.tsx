
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowUpDown,
  Calendar, 
  ChevronDown, 
  Download, 
  Filter, 
  MoreVertical, 
  Search
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// Mock data for demo
const orderStatuses = [
  { label: 'All', value: 'all' },
  { label: 'Pending', value: 'pending' },
  { label: 'Processing', value: 'processing' },
  { label: 'Shipped', value: 'shipped' },
  { label: 'Delivered', value: 'delivered' },
  { label: 'Cancelled', value: 'cancelled' },
];

const mockOrders = [
  {
    id: '1',
    orderNumber: 'ORD-2023-1001',
    customerName: 'John Smith',
    date: '2023-05-21T14:30:00',
    total: 159.99,
    status: 'delivered',
    items: 3,
  },
  {
    id: '2',
    orderNumber: 'ORD-2023-1002',
    customerName: 'Emily Johnson',
    date: '2023-05-21T10:15:00',
    total: 89.95,
    status: 'shipped',
    items: 2,
  },
  {
    id: '3',
    orderNumber: 'ORD-2023-1003',
    customerName: 'Michael Brown',
    date: '2023-05-20T16:45:00',
    total: 210.50,
    status: 'processing',
    items: 4,
  },
  {
    id: '4',
    orderNumber: 'ORD-2023-1004',
    customerName: 'Jessica Williams',
    date: '2023-05-20T09:20:00',
    total: 45.75,
    status: 'pending',
    items: 1,
  },
  {
    id: '5',
    orderNumber: 'ORD-2023-1005',
    customerName: 'Robert Jones',
    date: '2023-05-19T13:10:00',
    total: 132.25,
    status: 'delivered',
    items: 3,
  },
];

// Status badge component
const OrderStatusBadge = ({ status }: { status: string }) => {
  switch (status) {
    case 'delivered':
      return <Badge className="bg-green-500">Delivered</Badge>;
    case 'shipped':
      return <Badge className="bg-blue-500">Shipped</Badge>;
    case 'processing':
      return <Badge className="bg-orange-500">Processing</Badge>;
    case 'pending':
      return <Badge className="bg-yellow-500">Pending</Badge>;
    case 'cancelled':
      return <Badge variant="destructive">Cancelled</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
};

// Order detail component
interface OrderDetailProps {
  orderId: string;
  isOpen: boolean;
  onClose: () => void;
}

const OrderDetail = ({ orderId, isOpen, onClose }: OrderDetailProps) => {
  const [order, setOrder] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    if (isOpen) {
      // Simulate API call
      setLoading(true);
      setTimeout(() => {
        const foundOrder = mockOrders.find(o => o.id === orderId);
        setOrder({
          ...foundOrder,
          email: 'customer@example.com',
          phone: '+1 (555) 123-4567',
          address: {
            street: '123 Main St',
            city: 'New York',
            state: 'NY',
            zipCode: '10001',
            country: 'United States',
          },
          items: [
            { id: '1', name: 'Gold Necklace', price: 99.99, quantity: 1 },
            { id: '2', name: 'Silver Bracelet', price: 59.99, quantity: 1 },
          ],
          shipping: 9.99,
          tax: 16.00,
          timeline: [
            { status: 'Order Placed', date: '2023-05-21T10:00:00', note: 'Customer placed order' },
            { status: 'Payment Confirmed', date: '2023-05-21T10:05:00', note: 'Payment successfully processed' },
            { status: 'Processing', date: '2023-05-21T14:30:00', note: 'Order is being prepared' },
          ]
        });
        setLoading(false);
      }, 1000);
    }
  }, [isOpen, orderId]);
  
  const handleStatusChange = (status: string) => {
    toast.success(`Order status updated to ${status}`);
  };
  
  if (!order && !loading) return null;
  
  return (
    <Dialog open={isOpen} onOpenChange={open => !open && onClose()}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>
            {loading ? (
              <Skeleton className="h-6 w-48" />
            ) : (
              `Order ${order.orderNumber}`
            )}
          </DialogTitle>
          <DialogDescription>
            {loading ? (
              <Skeleton className="h-4 w-full" />
            ) : (
              `Placed on ${new Date(order.date).toLocaleDateString()} by ${order.customerName}`
            )}
          </DialogDescription>
        </DialogHeader>
        
        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-12 w-full" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Customer information */}
              <div className="space-y-2">
                <h3 className="text-sm font-medium">Customer Information</h3>
                <div className="rounded-md bg-muted p-3">
                  <p><strong>Name:</strong> {order.customerName}</p>
                  <p><strong>Email:</strong> {order.email}</p>
                  <p><strong>Phone:</strong> {order.phone}</p>
                </div>
              </div>
              
              {/* Shipping information */}
              <div className="space-y-2">
                <h3 className="text-sm font-medium">Shipping Address</h3>
                <div className="rounded-md bg-muted p-3">
                  <p>{order.address.street}</p>
                  <p>
                    {order.address.city}, {order.address.state} {order.address.zipCode}
                  </p>
                  <p>{order.address.country}</p>
                </div>
              </div>
            </div>
            
            {/* Order status */}
            <div className="space-y-2">
              <h3 className="text-sm font-medium">Order Status</h3>
              <div className="flex items-center gap-4">
                <OrderStatusBadge status={order.status} />
                <Select defaultValue={order.status} onValueChange={handleStatusChange}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Change status" />
                  </SelectTrigger>
                  <SelectContent>
                    {orderStatuses.slice(1).map((status) => (
                      <SelectItem key={status.value} value={status.value}>
                        {status.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            {/* Order timeline */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium">Order Timeline</h3>
              <div className="space-y-2">
                {order.timeline.map((event: any, index: number) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-md border p-3"
                  >
                    <div className="h-2 w-2 mt-1.5 rounded-full bg-primary" />
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <p className="font-medium">{event.status}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(event.date).toLocaleString()}
                        </p>
                      </div>
                      {event.note && (
                        <p className="text-sm text-muted-foreground">{event.note}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Order items */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium">Items</h3>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product</TableHead>
                      <TableHead className="text-right">Price</TableHead>
                      <TableHead className="text-center">Quantity</TableHead>
                      <TableHead className="text-right">Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {order.items.map((item: any) => (
                      <TableRow key={item.id}>
                        <TableCell>{item.name}</TableCell>
                        <TableCell className="text-right">
                          ${item.price.toFixed(2)}
                        </TableCell>
                        <TableCell className="text-center">{item.quantity}</TableCell>
                        <TableCell className="text-right">
                          ${(item.price * item.quantity).toFixed(2)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
            
            {/* Order summary */}
            <div className="space-y-3">
              <h3 className="text-sm font-medium">Order Summary</h3>
              <div className="rounded-md border p-3">
                <div className="flex justify-between border-b pb-2">
                  <span>Subtotal</span>
                  <span>${(order.total - order.shipping - order.tax).toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-b py-2">
                  <span>Shipping</span>
                  <span>${order.shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between border-b py-2">
                  <span>Tax</span>
                  <span>${order.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-2">
                  <span className="font-medium">Total</span>
                  <span className="font-bold">${order.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

const OrdersListPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState<typeof mockOrders>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [viewOrderId, setViewOrderId] = useState<string | null>(null);
  
  useEffect(() => {
    // Simulate API call
    setLoading(true);
    setTimeout(() => {
      let filteredOrders = [...mockOrders];
      
      // Apply status filter
      if (statusFilter !== 'all') {
        filteredOrders = filteredOrders.filter(
          (order) => order.status === statusFilter
        );
      }
      
      // Apply search filter
      if (search) {
        const searchTerm = search.toLowerCase();
        filteredOrders = filteredOrders.filter(
          (order) =>
            order.orderNumber.toLowerCase().includes(searchTerm) ||
            order.customerName.toLowerCase().includes(searchTerm)
        );
      }
      
      setOrders(filteredOrders);
      setLoading(false);
    }, 1000);
  }, [search, statusFilter, currentPage]);

  const handleExport = () => {
    toast.success('Orders exported successfully');
  };
  
  const handleStatusUpdate = (ids: string[], status: string) => {
    toast.success(`Updated ${ids.length} orders to ${status}`);
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold">Orders</h1>
        
        <Button onClick={handleExport}>
          <Download className="mr-2 h-4 w-4" />
          Export Orders
        </Button>
      </div>
      
      {/* Filters and search */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search orders..."
            className="pl-8"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        
        <div className="flex flex-wrap gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-1">
                <Filter className="h-4 w-4" />
                Status
                <ChevronDown className="ml-1 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {orderStatuses.map((status) => (
                <DropdownMenuItem
                  key={status.value}
                  onClick={() => setStatusFilter(status.value)}
                >
                  {status.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          
          <Button variant="outline">
            <Calendar className="mr-2 h-4 w-4" />
            Date Range
          </Button>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                Bulk Actions
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Update Status</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => handleStatusUpdate([], 'processing')}>
                Mark as Processing
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleStatusUpdate([], 'shipped')}>
                Mark as Shipped
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleStatusUpdate([], 'delivered')}>
                Mark as Delivered
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleExport}>
                <Download className="mr-2 h-4 w-4" />
                Export Selected
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      
      {/* Orders table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]">
                <div className="flex items-center">
                  <input type="checkbox" className="rounded border-gray-300" />
                </div>
              </TableHead>
              <TableHead>
                <div className="flex items-center cursor-pointer">
                  Order
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </div>
              </TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>
                <div className="flex items-center cursor-pointer">
                  Date
                  <ArrowUpDown className="ml-2 h-4 w-4" />
                </div>
              </TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              // Loading skeleton
              Array.from({ length: 5 }).map((_, index) => (
                <TableRow key={index}>
                  {Array.from({ length: 7 }).map((_, cellIndex) => (
                    <TableCell key={cellIndex}>
                      <Skeleton className="h-8 w-full" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : orders.length === 0 ? (
              // Empty state
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center">
                  No orders found.
                </TableCell>
              </TableRow>
            ) : (
              // Order rows
              orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>
                    <input type="checkbox" className="rounded border-gray-300" />
                  </TableCell>
                  <TableCell className="font-medium">{order.orderNumber}</TableCell>
                  <TableCell>{order.customerName}</TableCell>
                  <TableCell>
                    {new Date(order.date).toLocaleDateString()}
                  </TableCell>
                  <TableCell>${order.total.toFixed(2)}</TableCell>
                  <TableCell>
                    <OrderStatusBadge status={order.status} />
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                          <span className="sr-only">Actions</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setViewOrderId(order.id)}>
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuLabel>Change Status</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => handleStatusUpdate([order.id], 'processing')}>
                          Processing
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusUpdate([order.id], 'shipped')}>
                          Shipped
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusUpdate([order.id], 'delivered')}>
                          Delivered
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleStatusUpdate([order.id], 'cancelled')}>
                          Cancelled
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      
      {/* Pagination */}
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <div className="text-sm text-muted-foreground">
          Showing 1 to {orders.length} of {orders.length} orders
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled={currentPage <= 1 || loading}>
            Previous
          </Button>
          <Button variant="outline" size="sm" disabled={loading}>
            Next
          </Button>
          
          <select
            className="h-9 rounded-md border border-input px-3"
            value={10}
            disabled={loading}
          >
            <option value="10">10 per page</option>
            <option value="20">20 per page</option>
            <option value="50">50 per page</option>
            <option value="100">100 per page</option>
          </select>
        </div>
      </div>
      
      {/* Order detail dialog */}
      {viewOrderId && (
        <OrderDetail
          orderId={viewOrderId}
          isOpen={!!viewOrderId}
          onClose={() => setViewOrderId(null)}
        />
      )}
    </div>
  );
};

export default OrdersListPage;

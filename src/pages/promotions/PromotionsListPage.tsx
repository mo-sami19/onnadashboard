import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Pagination } from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { RootState } from "@/lib/store";
import {
  PromotionStatus,
  PromotionType,
  clearFilters,
  fetchPromotions,
  setCurrentPage,
  setItemsPerPage,
  setSearch,
  setStatusFilter,
  setTypeFilter,
} from "@/lib/store/slices/promotionsSlice";
import { format } from "date-fns";
import { Edit, Plus, Search, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";

const PromotionStatusBadge = ({ status }: { status: PromotionStatus }) => {
  switch (status) {
    case "active":
      return <Badge className="bg-green-500">Active</Badge>;
    case "inactive":
      return <Badge variant="outline">Inactive</Badge>;
    case "scheduled":
      return <Badge className="bg-blue-500">Scheduled</Badge>;
    case "expired":
      return <Badge variant="destructive">Expired</Badge>;
    default:
      return <Badge variant="outline">{status}</Badge>;
  }
};

const PromotionTypeBadge = ({ type }: { type: PromotionType }) => {
  switch (type) {
    case "buyXGetY":
      return <Badge className="bg-purple-500">Buy X Get Y</Badge>;
    case "promoCode":
      return <Badge className="bg-yellow-500">Promo Code</Badge>;
    case "percentDiscount":
      return <Badge className="bg-blue-500">Percent Discount</Badge>;
    case "fixedDiscount":
      return <Badge className="bg-green-500">Fixed Discount</Badge>;
    default:
      return <Badge variant="outline">{type}</Badge>;
  }
};

const PromotionsListPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    items: promotions,
    loading,
    totalItems,
    currentPage,
    itemsPerPage,
    filters,
  } = useSelector((state: RootState) => state.promotions);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [promotionToDelete, setPromotionToDelete] = useState<string | null>(
    null
  );

  useEffect(() => {
    dispatch(fetchPromotions() as any);
  }, [dispatch, currentPage, itemsPerPage, filters]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearch(e.target.value));
  };

  const handleStatusFilter = (value: string) => {
    dispatch(setStatusFilter(value));
  };

  const handleTypeFilter = (value: string) => {
    dispatch(setTypeFilter(value));
  };

  const handlePageChange = (page: number) => {
    dispatch(setCurrentPage(page));
  };

  const handleItemsPerPageChange = (value: string) => {
    dispatch(setItemsPerPage(parseInt(value)));
  };

  const handleClearFilters = () => {
    dispatch(clearFilters());
  };

  const confirmDelete = (id: string) => {
    setPromotionToDelete(id);
    setDeleteDialogOpen(true);
  };

  const handleDelete = async () => {
    if (promotionToDelete) {
      try {
        // Implement actual delete logic here
        toast.success("Promotion deleted successfully");
      } catch (error) {
        toast.error("Failed to delete promotion");
      } finally {
        setDeleteDialogOpen(false);
        setPromotionToDelete(null);
      }
    }
  };

  const totalPages = Math.ceil(totalItems / itemsPerPage);

  return (
    <div className="space-y-4 p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h2 className="text-2xl font-bold tracking-tight">Promotions</h2>
        <Button asChild>
          <Link to="/promotions/new">
            <Plus className="mr-2 h-4 w-4" /> Add Promotion
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Manage Promotions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search promotions..."
                className="pl-8"
                value={filters.search}
                onChange={handleSearch}
              />
            </div>

            <Select value={filters.status} onValueChange={handleStatusFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="scheduled">Scheduled</SelectItem>
                <SelectItem value="expired">Expired</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filters.type} onValueChange={handleTypeFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="buyXGetY">Buy X Get Y</SelectItem>
                <SelectItem value="promoCode">Promo Code</SelectItem>
                <SelectItem value="percentDiscount">
                  Percent Discount
                </SelectItem>
                <SelectItem value="fixedDiscount">Fixed Discount</SelectItem>
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              onClick={handleClearFilters}
              className="w-full sm:w-auto"
            >
              Clear Filters
            </Button>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Start Date</TableHead>
                  <TableHead>End Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center">
                      Loading...
                    </TableCell>
                  </TableRow>
                ) : promotions.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center">
                      No promotions found.
                    </TableCell>
                  </TableRow>
                ) : (
                  promotions.map((promotion) => (
                    <TableRow key={promotion.id}>
                      <TableCell className="font-medium">
                        {promotion.name}
                      </TableCell>
                      <TableCell>
                        <PromotionTypeBadge type={promotion.type} />
                      </TableCell>
                      <TableCell>
                        <PromotionStatusBadge status={promotion.status} />
                      </TableCell>
                      <TableCell>
                        {format(new Date(promotion.startDate), "MMM d, yyyy")}
                      </TableCell>
                      <TableCell>
                        {promotion.endDate
                          ? format(new Date(promotion.endDate), "MMM d, yyyy")
                          : "No End Date"}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() =>
                              navigate(`/promotions/${promotion.id}/edit`)
                            }
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => confirmDelete(promotion.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                Items per page
              </span>
              <Select
                value={itemsPerPage.toString()}
                onValueChange={handleItemsPerPageChange}
              >
                <SelectTrigger className="w-16">
                  <SelectValue placeholder="10" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="20">20</SelectItem>
                  <SelectItem value="50">50</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        </CardContent>
      </Card>

      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Deletion</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this promotion? This action cannot
              be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PromotionsListPage;
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  Promotion,
  PromotionType,
  createPromotion,
  updatePromotion,
} from "@/lib/store/slices/promotionsSlice";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { z } from "zod";

// Define the form schema with Zod
const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  description: z.string().optional(),
  type: z.enum(["buyXGetY", "promoCode", "percentDiscount", "fixedDiscount"]),
  status: z.enum(["active", "inactive", "scheduled", "expired"]),
  startDate: z.date(),
  endDate: z.date().optional().nullable(),
  discountValue: z.coerce.number().min(0, "Discount value must be positive"),

  // Buy X Get Y specific fields
  buyQuantity: z.coerce.number().min(1).optional(),
  getQuantity: z.coerce.number().min(1).optional(),

  // Promo Code specific fields
  code: z.string().optional(),
  usageLimit: z.coerce.number().min(0).optional(),
  minPurchaseAmount: z.coerce.number().min(0).optional(),
  maxDiscountAmount: z.coerce.number().min(0).optional(),

  // Percent Discount specific fields
  percentOff: z.coerce.number().min(0).max(100).optional(),

  // Fixed Discount specific fields
  amountOff: z.coerce.number().min(0).optional(),
});

type FormValues = z.infer<typeof formSchema>;

interface PromotionFormProps {
  promotion: Promotion | null;
  isEditing: boolean;
}

export const PromotionForm = ({ promotion, isEditing }: PromotionFormProps) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Set default values based on whether we're editing or creating
  const defaultValues: Partial<FormValues> = {
    name: promotion?.name || "",
    description: promotion?.description || "",
    type: promotion?.type || "percentDiscount",
    status: promotion?.status || "active",
    startDate: promotion?.startDate
      ? new Date(promotion.startDate)
      : new Date(),
    endDate: promotion?.endDate ? new Date(promotion.endDate) : null,
    discountValue: promotion?.discountValue || 0,

    // Buy X Get Y
    buyQuantity: promotion?.buyXGetY?.buyQuantity || 2,
    getQuantity: promotion?.buyXGetY?.getQuantity || 1,

    // Promo Code
    code: promotion?.promoCode?.code || "",
    usageLimit: promotion?.promoCode?.usageLimit || 0,
    minPurchaseAmount: promotion?.promoCode?.minPurchaseAmount || 0,
    maxDiscountAmount: promotion?.promoCode?.maxDiscountAmount || 0,

    // Percent Discount
    percentOff: promotion?.percentDiscount?.percentOff || 10,

    // Fixed Discount
    amountOff: promotion?.fixedDiscount?.amountOff || 10,
  };

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  // Watch the promotion type to conditionally render fields
  const promotionType = form.watch("type") as PromotionType;

  const onSubmit = async (data: FormValues) => {
    try {
      // Prepare the promotion data
      const promotionData: Partial<Promotion> = {
        name: data.name,
        description: data.description,
        type: data.type,
        status: data.status,
        startDate: data.startDate.toISOString(),
        endDate: data.endDate ? data.endDate.toISOString() : undefined,
        discountValue: data.discountValue,
      };

      // Add type-specific data
      switch (data.type) {
        case "buyXGetY":
          promotionData.buyXGetY = {
            buyQuantity: data.buyQuantity!,
            getQuantity: data.getQuantity!,
            applicableProductIds: [],
            applicableCategoryIds: [],
          };
          break;
        case "promoCode":
          promotionData.promoCode = {
            code: data.code!,
            usageLimit: data.usageLimit,
            usageCount: promotion?.promoCode?.usageCount || 0,
            minPurchaseAmount: data.minPurchaseAmount,
            maxDiscountAmount: data.maxDiscountAmount,
          };
          if (data.type === "promoCode" && data.percentOff) {
            promotionData.percentDiscount = {
              percentOff: data.percentOff,
              maxDiscountAmount: data.maxDiscountAmount,
            };
          }
          break;
        case "percentDiscount":
          promotionData.percentDiscount = {
            percentOff: data.percentOff!,
            maxDiscountAmount: data.maxDiscountAmount,
          };
          break;
        case "fixedDiscount":
          promotionData.fixedDiscount = {
            amountOff: data.amountOff!,
          };
          break;
      }

      if (isEditing && promotion) {
        // Update existing promotion
        await dispatch(
          updatePromotion({ id: promotion.id, promotionData }) as any
        );
        toast.success("Promotion updated successfully");
      } else {
        // Create new promotion
        await dispatch(createPromotion(promotionData as any) as any);
        toast.success("Promotion created successfully");
      }

      // Navigate back to promotions list
      navigate("/promotions");
    } catch (error) {
      console.error("Error saving promotion:", error);
      toast.error(
        isEditing ? "Failed to update promotion" : "Failed to create promotion"
      );
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Summer Sale" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Special promotion for summer season"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Promotion Type</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select promotion type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="buyXGetY">Buy X Get Y</SelectItem>
                      <SelectItem value="promoCode">Promo Code</SelectItem>
                      <SelectItem value="percentDiscount">
                        Percent Discount
                      </SelectItem>
                      <SelectItem value="fixedDiscount">
                        Fixed Discount
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FormDescription>
                    The type of promotion determines how discounts are applied.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Status</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                      <SelectItem value="scheduled">Scheduled</SelectItem>
                      <SelectItem value="expired">Expired</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {/* Dates and Discount Value */}
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="startDate"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Start Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? (
                            format(field.value, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="endDate"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>End Date (Optional)</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? (
                            format(field.value, "PPP")
                          ) : (
                            <span>No end date</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value || undefined}
                        onSelect={field.onChange}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormDescription>
                    Leave empty for promotions with no end date.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="discountValue"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Discount Value</FormLabel>
                  <FormControl>
                    <Input type="number" min="0" step="0.01" {...field} />
                  </FormControl>
                  <FormDescription>
                    {promotionType === "percentDiscount"
                      ? "Percentage discount value (e.g., 10 for 10% off)"
                      : promotionType === "fixedDiscount"
                      ? "Fixed amount discount value (e.g., 20 for $20 off)"
                      : promotionType === "buyXGetY"
                      ? "Percentage discount for the free item (usually 100 for 100% off)"
                      : "Discount value for this promotion"}
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        <Separator />

        {/* Type-specific fields */}
        <Tabs defaultValue={promotionType} value={promotionType}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="buyXGetY">Buy X Get Y</TabsTrigger>
            <TabsTrigger value="promoCode">Promo Code</TabsTrigger>
            <TabsTrigger value="percentDiscount">Percent Discount</TabsTrigger>
            <TabsTrigger value="fixedDiscount">Fixed Discount</TabsTrigger>
          </TabsList>

          {/* Buy X Get Y Fields */}
          <TabsContent value="buyXGetY">
            <Card>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="buyQuantity"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Buy Quantity</FormLabel>
                        <FormControl>
                          <Input type="number" min="1" {...field} />
                        </FormControl>
                        <FormDescription>
                          Number of items customer needs to buy
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="getQuantity"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Get Quantity</FormLabel>
                        <FormControl>
                          <Input type="number" min="1" {...field} />
                        </FormControl>
                        <FormDescription>
                          Number of items customer gets for free or discounted
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Promo Code Fields */}
          <TabsContent value="promoCode">
            <Card>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="code"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Promo Code</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="SUMMER2023"
                            {...field}
                            value={field.value || ""}
                          />
                        </FormControl>
                        <FormDescription>
                          Code that customers will enter at checkout
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="usageLimit"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Usage Limit (Optional)</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            min="0"
                            placeholder="0 for unlimited"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Maximum number of times this code can be used
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="minPurchaseAmount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Minimum Purchase Amount (Optional)
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            min="0"
                            step="0.01"
                            placeholder="0 for no minimum"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Minimum order value required to use this code
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="percentOff"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Percent Off</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            min="0"
                            max="100"
                            placeholder="10"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Percentage discount for this promo code
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="maxDiscountAmount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Maximum Discount Amount (Optional)
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            min="0"
                            step="0.01"
                            placeholder="0 for no maximum"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Maximum discount amount that can be applied
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Percent Discount Fields */}
          <TabsContent value="percentDiscount">
            <Card>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="percentOff"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Percent Off</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            min="0"
                            max="100"
                            placeholder="10"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Percentage discount (e.g., 10 for 10% off)
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="maxDiscountAmount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Maximum Discount Amount (Optional)
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            min="0"
                            step="0.01"
                            placeholder="0 for no maximum"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Maximum discount amount that can be applied
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Fixed Discount Fields */}
          <TabsContent value="fixedDiscount">
            <Card>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="amountOff"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Amount Off</FormLabel>
                        <FormControl>
                          <Input
                            type="number"
                            min="0"
                            step="0.01"
                            placeholder="10"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Fixed amount discount (e.g., 10 for $10 off)
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/promotions")}
          >
            Cancel
          </Button>
          <Button type="submit">
            {isEditing ? "Update Promotion" : "Create Promotion"}
          </Button>
        </div>
      </form>
    </Form>
  );
};
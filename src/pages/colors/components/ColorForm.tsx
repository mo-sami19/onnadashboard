import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Color } from "@/lib/store/slices/colorsSlice";
import { yupResolver } from "@hookform/resolvers/yup";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";

interface ColorFormProps {
  color?: Color;
  isSubmitting: boolean;
  onSubmit: (data: ColorFormValues) => void;
}

export interface ColorFormValues {
  name: string;
  hexCode: string;
  status: "active" | "inactive";
}

const schema = yup.object().shape({
  name: yup.string().required("Name is required"),
  hexCode: yup
    .string()
    .required("Hex code is required")
    .matches(
      /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/,
      "Invalid hex code format (e.g. #RRGGBB or #RGB)"
    ),
  status: yup
    .string()
    .oneOf(["active", "inactive"])
    .required("Status is required"),
});

const ColorForm = ({ color, isSubmitting, onSubmit }: ColorFormProps) => {
  const [colorPreview, setColorPreview] = useState<string>(
    color?.hexCode || "#000000"
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<ColorFormValues>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: color?.name || "",
      hexCode: color?.hexCode || "#000000",
      status: color?.status || "active",
    },
  });

  // Watch for hex code changes to update the preview
  const watchHexCode = watch("hexCode");
  if (watchHexCode !== colorPreview) {
    // Only update if it's a valid hex code
    if (/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(watchHexCode)) {
      setColorPreview(watchHexCode);
    }
  }

  const handleHexCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setValue("hexCode", value);

    // Only update preview if it's a valid hex code
    if (/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(value)) {
      setColorPreview(value);
    }
  };

  const handleStatusChange = (value: string) => {
    setValue("status", value as "active" | "inactive");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-4">
        <div>
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            {...register("name")}
            placeholder="Enter color name"
            className={errors.name ? "border-red-500" : ""}
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="hexCode">Hex Code</Label>
          <div className="flex items-center space-x-2">
            <Input
              id="hexCode"
              {...register("hexCode")}
              placeholder="#RRGGBB"
              className={errors.hexCode ? "border-red-500" : ""}
              onChange={handleHexCodeChange}
            />
            <div
              className="w-10 h-10 rounded-full border border-gray-200"
              style={{ backgroundColor: colorPreview }}
              title={colorPreview}
            />
          </div>
          {errors.hexCode && (
            <p className="text-red-500 text-sm mt-1">
              {errors.hexCode.message}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="status">Status</Label>
          <Select
            defaultValue={color?.status || "active"}
            onValueChange={handleStatusChange}
          >
            <SelectTrigger
              id="status"
              className={errors.status ? "border-red-500" : ""}
            >
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
          {errors.status && (
            <p className="text-red-500 text-sm mt-1">{errors.status.message}</p>
          )}
        </div>
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Saving...
          </>
        ) : (
          "Save Color"
        )}
      </Button>
    </form>
  );
};

export default ColorForm;

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Color } from "@/lib/store/slices/colorsSlice";
import ColorForm, { ColorFormValues } from "./ColorForm";

interface ColorFormCardProps {
  title: string;
  description: string;
  color?: Color;
  isSubmitting: boolean;
  onSubmit: (data: ColorFormValues) => void;
}

const ColorFormCard = ({
  title,
  description,
  color,
  isSubmitting,
  onSubmit,
}: ColorFormCardProps) => {
  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ColorForm
          color={color}
          isSubmitting={isSubmitting}
          onSubmit={onSubmit}
        />
      </CardContent>
    </Card>
  );
};

export default ColorFormCard;

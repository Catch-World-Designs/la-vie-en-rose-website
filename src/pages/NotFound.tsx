import { Flower2 } from "lucide-react";
import { Button, Container } from "@/components/ui";

export function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="flex size-20 items-center justify-center rounded-full bg-blush-100 text-wine-500">
        <Flower2 className="size-9" strokeWidth={1.2} />
      </span>
      <p className="mt-6 font-script text-5xl text-wine-600">Oops</p>
      <h1 className="mt-2 font-display text-[36px] text-ink-900">This page has wilted</h1>
      <p className="mt-3 max-w-md text-ink-500">
        The page you are looking for does not exist or has moved. Let’s get you back to the flowers.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button to="/">Back to Home</Button>
        <Button to="/shop" variant="outline">
          Shop Flowers
        </Button>
      </div>
    </Container>
  );
}

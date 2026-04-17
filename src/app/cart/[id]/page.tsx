import { getUserCart } from "@/api/services/routes.services";
import CheckoutClient from "./CheckoutClient";

export default async function CheckoutPage({
  params,
}: {
  params: { id: string };
}) {
  const userCart = await getUserCart();
  if (!userCart || userCart instanceof Error) {
    throw new Error("Failed to load cart");
  }
  return (
    <main>
      <CheckoutClient id={params.id} userCart={userCart} />
    </main>
  );
}

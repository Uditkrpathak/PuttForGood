import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_mock", {
  apiVersion: "2023-10-16" as any,
});

export async function POST(req: Request) {
  try {
    const { plan, userId } = await req.json();
    console.log(`Starting Stripe checkout for plan: ${plan}, user: ${userId}`);

    if (!process.env.STRIPE_SECRET_KEY) {
      console.warn("⚠️ No STRIPE_SECRET_KEY found. Simulating checkout success URL.");
      return NextResponse.json({ 
        url: `${req.headers.get('origin')}/dashboard?success=true&mock=true` 
      });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "PuttForGood Monthly Subscription",
              description: "Access to monthly draws and support your charity.",
            },
            unit_amount: 1000, // $10.00
            recurring: {
              interval: "month",
            },
          },
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url: `${req.headers.get("origin")}/dashboard?success=true`,
      cancel_url: `${req.headers.get("origin")}/dashboard?canceled=true`,
      client_reference_id: userId,
    });
    
    return NextResponse.json({ url: session.url });

  } catch (error: any) {
    console.error("Checkout route error:", error);
    return NextResponse.json({ error: error.message || "Checkout failed" }, { status: 500 });
  }
}


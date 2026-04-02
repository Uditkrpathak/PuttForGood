import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_mock", {
  apiVersion: "2023-10-16" as any,
});

export async function POST(req: Request) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature") || "";
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event: Stripe.Event;

  try {
    if (endpointSecret && process.env.STRIPE_SECRET_KEY) {
        event = stripe.webhooks.constructEvent(body, sig, endpointSecret);
    } else {
        // Fallback or local dev without webhook secret
        console.warn("⚠️ No STRIPE_WEBHOOK_SECRET found. Parsing unverified webhook payload.");
        event = JSON.parse(body);
    }

    if (event.type === 'checkout.session.completed') {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.client_reference_id;

        if (userId) {
            await supabase
                .from('profiles')
                .update({ 
                    subscription_status: 'active', 
                    renewal_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() 
                })
                .eq('id', userId);
        }
    }

    if (event.type === 'customer.subscription.deleted') {
        const sub = event.data.object as Stripe.Subscription;
        const customerId = typeof sub.customer === 'string' ? sub.customer : sub.customer.id;
        
        await supabase
            .from('profiles')
            .update({ subscription_status: 'inactive' })
            .eq('stripe_customer_id', customerId); 
    }

    return NextResponse.json({ received: true });

  } catch (err: any) {
    console.error("Webhook route error:", err.message);
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
  }
}


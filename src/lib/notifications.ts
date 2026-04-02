import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

/**
 * PuttForGood Notification System
 * As per PRD Section 13
 */

/**
 * Alert a player when they win in a draw.
 * @param email Player's email
 * @param amount Prize amount in USD
 * @param tier Match tier (5-number, 4-number, 3-number)
 */
export async function sendWinnerAlert(email: string, amount: number, tier: string) {
  try {
    const { data, error } = await resend.emails.send({
      from: "PuttForGood <winners@puttforgood.com>",
      to: [email],
      subject: `🏆 CONGRATULATIONS! You won $${amount} in the Jackpot!`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; line-height: 1.6; color: #111;">
          <h1 style="color: #CCFF00; background: #020617; padding: 20px; text-align: center; border-radius: 10px;">WINNER ALERT!</h1>
          <p>Hi Player,</p>
          <p>We are thrilled to announce that your latest performance has landed you a <strong>${tier}</strong> in our monthly draw!</p>
          <div style="margin: 30px 0; padding: 20px; border: 2px dashed #CCFF00; text-align: center; border-radius: 20px;">
             <span style="font-size: 40px; font-weight: 900;">$${amount.toLocaleString()}</span>
          </div>
          <p>To claim your prize, please log in to your dashboard and <strong>upload your score verification screenshot</strong>.</p>
          <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard" style="display: inline-block; padding: 15px 30px; background: #3b82f6; color: white; text-decoration: none; border-radius: 50px; font-weight: bold;">Claim Prize Now</a>
          <footer style="margin-top: 40px; color: #888; font-size: 12px; text-align: center;">
            <p>PuttForGood - Performance Tracking & Charitable Giving</p>
          </footer>
        </div>
      `,
    });

    if (error) console.error("Email Error:", error);
    return data;

  } catch (err) {
    console.error("Email Exception:", err);
  }
}

import { type DrawResult } from "./drawEngine";

/**
 * Send monthly draw results summary to everyone.
 */
export async function sendDrawSummary(results: DrawResult) {
  // logic to send a BCC campaign with latest draw results
  console.log("Sending draw summary for:", results.drawDate);
}

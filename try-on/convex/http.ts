// cSpell: disable

import { httpAction } from "./_generated/server";
import type { WebhookEvent } from "@clerk/backend";
import { Webhook } from "svix";
import { internal } from "./_generated/api";
import { httpRouter } from "convex/server";

const validatePayload = async (
  req: Request
): Promise<WebhookEvent | undefined> => {
  const payload = await req.text();

  console.log("[ClerkWebhook] Prijatý payload:", payload);

  const svixHeaders = {
    "svix-id": req.headers.get("svix-id")!,
    "svix-timestamp": req.headers.get("svix-timestamp")!,
    "svix-signature": req.headers.get("svix-signature")!,
  };

  console.log("[ClerkWebhook] Prijaté headers:", svixHeaders);

  if (
    !svixHeaders["svix-id"] ||
    !svixHeaders["svix-timestamp"] ||
    !svixHeaders["svix-signature"]
  ) {
    console.log("[ClerkWebhook] Chýbajú required Svix headers!");
    return;
  }

  const webhookSecret = process.env.CLERK_WEBHOOK_SECRET || "";
  if (!webhookSecret) {
    console.log("[ClerkWebhook] Chýba CLERK_WEBHOOK_SECRET!");
    return;
  }

  try {
    const webhook = new Webhook(webhookSecret);
    const event = webhook.verify(payload, svixHeaders) as WebhookEvent;
    console.log("[ClerkWebhook] Webhook payload overený.");
    return event;
  } catch (err) {
    console.log("[ClerkWebhook] Chyba pri overovaní webhooku:", err);
    return;
  }
};

// Clerk webhook
export const handleClerkWebhook = httpAction(async (ctx, req) => {
  console.log("[ClerkWebhook] Prijatý nový webhook request");
  const event = await validatePayload(req);
  if (!event) {
    console.log("[ClerkWebhook] Webhook payload NEBOL overený!");
    return new Response("Could not verify clerk webhook", { status: 400 });
  }

  console.log(`[ClerkWebhook] Event typ: ${event.type}`);

  switch (event.type) {
    case "user.created": {
      const { id, email_addresses, first_name, last_name, image_url } =
        event.data;
      const email = email_addresses[0]?.email_address;

      if (!email) {
        console.log("[ClerkWebhook] Chýba email pri user.created!");
        throw new Error("No email address found for user");
      }

      const fullName = `${first_name || ""} ${last_name || ""}`.trim();

      try {
        await ctx.runMutation(internal.users.createUser, {
          clerkId: id,
          email,
          firstName: first_name || "",
          lastName: last_name || "",
          fullName: fullName,
          profileImageUrl: image_url || "",
        });
        console.log(`[ClerkWebhook] User ${id} vytvorený.`);
      } catch (err) {
        console.log(`[ClerkWebhook] Chyba pri vytváraní usera:`, err);
        throw err;
      }
      break;
    }

    case "user.updated": {
      const {
        id,
        email_addresses,
        first_name,
        last_name,
        image_url,
      } = event.data;
      const email = email_addresses[0]?.email_address;

      if (!email) {
        console.log("[ClerkWebhook] Chýba email pri user.updated!");
        throw new Error("No email address found for user");
      }

      const fullName = `${first_name || ""} ${last_name || ""}`.trim();

      try {
        await ctx.runMutation(internal.users.createUser, {
          clerkId: id,
          email,
          firstName: first_name || "",
          lastName: last_name || "",
          fullName: fullName,
          profileImageUrl: image_url || "",
        });
        console.log(`[ClerkWebhook] User ${id} updatnutý.`);
      } catch (err) {
        console.log(`[ClerkWebhook] Chyba pri update usera:`, err);
        throw err;
      }
      break;
    }

    case "user.deleted": {
      const { id } = event.data;
      if (!id) {
        console.log("[ClerkWebhook] Chýba clerkId pri user.deleted!");
        throw new Error("No clerkId found for user");
      }

      try {
        await ctx.runMutation(internal.users.deleteUserInternal, {
          clerkId: id,
        });
        console.log(`[ClerkWebhook] User ${id} zmazaný.`);
      } catch (err) {
        console.log(`[ClerkWebhook] Chyba pri mazání usera:`, err);
        throw err;
      }
      break;
    }

    default: {
      console.log(`[ClerkWebhook] Nepodporovaný event typ: ${event.type}`);
      return new Response(`Event type ${event.type} not supported`, {
        status: 400,
      });
    }
  }

  console.log(`[ClerkWebhook] Webhook event ${event.type} spracovaný OK.`);
  return new Response("Clerk webhook processed successfully", { status: 200 });
});

const http = httpRouter();

http.route({
  path: "/clerk",
  method: "POST",
  handler: handleClerkWebhook,
});

export default http;
import { Svix, Webhook } from "svix";
import User from ".../models/User.js";

//API clerk functon to manage Clerk User with database
const clerkWebhooks = async (req, res) => {
  try {
    //create a svix instance with clerk webhook secret
    {
      /*Svix is the webhook management infrastructure that Clerk uses to handle, deliver, and manage webhooks securely and efficiently.
 It provides features like automatic retries with exponential backoff to ensure reliable delivery, message signing for security, and a dashboard for monitoring and debugging webhook logs */
    }
    const whook = new Webhook(process.nextTick.CLERK_WEBHOOK_SECREAT);

    //verify Headers
    await whook.verify(JSON.stringify(req.body), {
      "svix-id": req.headers[Svix - id],
      "svix-timestamp": req.headers[Svix - timestamp],
      "svix-signature": req.headers[Svix - signature],
    });

    // Getting data from requrst body
    const { data, type } = req.body;

    //switch case for different events

    switch (type) {
      case "user.created": {
        const userData = {
          _id: data.id,
          email: data.email_address[0].email_address,
          name: data.first_name + " " + data.last_name,
          image: data.image_url,
          resume: "",
        };
        await User.create(userData);
        res.json({});
        break;
      }

      case "user.updated": {
        const userData = {
          _id: data.id,
          email: data.email_address[0].email_address,
          name: data.first_name + " " + data.last_name,
          image: data.image_url,
        };
        await User.findByIdAndUpdate(data.id, userData);
        res.json({});
        break;
      }

      case "user.deleted": {
        await User.findByIdAndDelete(data.id);
        res.json({});
        break;
      }

      default:
        break;
    }
  } catch (error) {
    console.log(error.message);
    res.json({ success: false, message: "Webhooks error" });
  }
};

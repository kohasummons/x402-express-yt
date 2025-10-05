import path from "path";
import express from "express";
import dotenv from "dotenv";
import { paymentMiddleware } from "x402-express";

dotenv.config();

const app = express();
const port = 3000;

// wallet to receive payments
const RECIPE_APP_WALLET = process.env.RECIPE_APP_WALLET;

// network to process payments on
const NETWORK = process.env.NETWORK;

// facilitator to verify payments  (optional)
const facilitatorObj = { url: process.env.FACILITATOR_URL };

// Make the public folder serve the static files
// so we can access the index.html file
app.use(express.static(path.join(process.cwd(), "public")));

// parse the body of the request
app.use(express.json());

// payment middleware
app.use(
  paymentMiddleware(
    RECIPE_APP_WALLET,
    {
      "GET /auth": {
        price: "$0.001", // USDC amount in dollars
        network: NETWORK,
      },
    },
    facilitatorObj // this is optional
  )
);

// / - root endpoint
app.get("/", (req, res) => {
  console.log(req.query);
  res.sendFile(path.join(process.cwd(), "public", "index.html"));
});

// /auth - the payment endpoint
app.get("/auth", (req, res) => {
  res.redirect("/recipe");
});

// /recipe - the golden recipe endpoint
app.get("/recipe", (req, res) => {
  res.sendFile(path.join(process.cwd(), "public", "recipe.html"));
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

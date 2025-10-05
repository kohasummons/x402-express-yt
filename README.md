# x402-protocol-yt

This is a simple recipe app that allows you to view recipes. It implements a pay‑per‑view model using the x402 Protocol to handle payments for both the buyer and the seller.

## Tutorial
![Banner](./public/cover.png)
[Watch on Youtube](https://youtu.be/oA0RoVlzMrw?si=MquLd2nL6Qh9F5sW)


## x402, explain like i'm 5
![x402, explain like i'm 5](./public/x402-dark.png)


## Installation
```bash
npm install
```

## Usage

1. Create a copy of the `.env.example` file and name it `.env`

```bash
cp .env.example .env
```

2. Add your wallet address to the `.env` file

3. Run the server

```bash
npm run dev
```

## Guide
- [x] Introduction
    - What is x402?
- [x] RecipeApp, but you must pay to access the recipes
- [x] Install Dependencies
    - express
    - x402-express
    - @coinbase/x402
    - viem
    - dotenv
    - nodemon
- [x] Implementation
- [x] Testing
    - Get Base-Sepolia USDC for testing

## Further Reading
- [x402](https://github.com/coinbase/x402)
- [x402-express](https://x402.org)
- [PayAI Network](https://payai.network)
---
title: CoinStats
---
[CoinStats API](https://coinstats.app/api?utm_source=aurora&utm_medium=ecosystem_listing) is a REST API for crypto wallet and market data. It returns wallet balances and DeFi positions on 120+ blockchains, including Aurora, and prices and market data aggregated from 200+ exchanges.

**Use CoinStats if you need:**

* Token balances with current prices for any Aurora address, without running a node or an indexer
* DeFi positions (staking, liquidity pools, and yield farming) for the same address
* The same wallet call for Aurora and other EVM and non-EVM networks
* Coin prices, market caps, and price charts from the same API

## Query an Aurora wallet

Pass a wallet address and the `aurora-wallet` connection ID to the wallet balance endpoint:

```shell
curl -H "X-API-KEY: YOUR_API_KEY" \
  "https://api.coinstats.app/v1/wallet/balance?address=YOUR_WALLET_ADDRESS&connectionId=aurora-wallet"
```

Each token in the response includes its name, symbol, amount, and price, and the native ETH balance is included.

## Get DeFi positions

Request the wallet's DeFi positions with the same address and connection ID:

```shell
curl -H "X-API-KEY: YOUR_API_KEY" \
  "https://api.coinstats.app/v1/wallet/defi?address=YOUR_WALLET_ADDRESS&connectionId=aurora-wallet"
```

The response covers staking, liquidity pool, and yield farming positions. See the [DeFi endpoint reference](https://coinstats.app/api-docs/openapi/get-wallet-defi) for the response fields.

## Get started

1. Create a free API key on the [CoinStats API page](https://coinstats.app/api?utm_source=aurora&utm_medium=ecosystem_listing). The free plan includes 20,000 credits per month.
2. Send the key in the `X-API-KEY` header of each request.
3. Use the `aurora-wallet` connection ID for Aurora addresses.

## Resources

* [CoinStats API documentation](https://coinstats.app/api-docs)
* [EVM wallet reference](https://coinstats.app/api-docs/wallet/ethereum-evm): supported networks, connection IDs, and credit costs
* [CoinStats MCP server](https://github.com/CoinStatsHQ/coinstats-mcp): the same data for AI agents
* Support: [api.support@coinstats.app](mailto:api.support@coinstats.app)

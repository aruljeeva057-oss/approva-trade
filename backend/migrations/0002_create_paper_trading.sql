-- One virtual trading account per registered user.
CREATE TABLE IF NOT EXISTS trading_accounts (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    currency TEXT NOT NULL DEFAULT 'INR' CHECK (currency = 'INR'),
    initial_balance NUMERIC(15,2) NOT NULL DEFAULT 100000.00
        CHECK (initial_balance = 100000.00),
    cash_balance NUMERIC(15,2) NOT NULL DEFAULT 100000.00
        CHECK (cash_balance >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Simulated orders only. These are never sent to a real broker.
CREATE TABLE IF NOT EXISTS orders (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    exchange TEXT NOT NULL CHECK (exchange IN ('NSE', 'BSE')),
    symbol TEXT NOT NULL,
    side TEXT NOT NULL CHECK (side IN ('BUY', 'SELL')),
    order_type TEXT NOT NULL CHECK (order_type IN ('MARKET', 'LIMIT')),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    limit_price NUMERIC(15,2),
    status TEXT NOT NULL DEFAULT 'PENDING'
        CHECK (status IN ('PENDING', 'EXECUTED', 'CANCELLED', 'REJECTED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (
        (order_type = 'MARKET' AND limit_price IS NULL)
        OR
        (order_type = 'LIMIT' AND limit_price > 0)
    )
);

-- Records of completed simulated executions.
CREATE TABLE IF NOT EXISTS trades (
    id UUID PRIMARY KEY,
    order_id UUID NOT NULL UNIQUE REFERENCES orders(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    exchange TEXT NOT NULL CHECK (exchange IN ('NSE', 'BSE')),
    symbol TEXT NOT NULL,
    side TEXT NOT NULL CHECK (side IN ('BUY', 'SELL')),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    execution_price NUMERIC(15,2) NOT NULL CHECK (execution_price > 0),
    total_value NUMERIC(15,2) NOT NULL CHECK (total_value > 0),
    executed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Current virtual share holdings.
CREATE TABLE IF NOT EXISTS holdings (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    exchange TEXT NOT NULL CHECK (exchange IN ('NSE', 'BSE')),
    symbol TEXT NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 0 CHECK (quantity >= 0),
    average_price NUMERIC(15,2) NOT NULL DEFAULT 0 CHECK (average_price >= 0),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (user_id, exchange, symbol)
);

-- Stocks saved by each user.
CREATE TABLE IF NOT EXISTS watchlist_items (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    exchange TEXT NOT NULL CHECK (exchange IN ('NSE', 'BSE')),
    symbol TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (user_id, exchange, symbol)
);

-- Indexes for common account and trading-history queries.
CREATE INDEX IF NOT EXISTS idx_orders_user_created
    ON orders (user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_trades_user_executed
    ON trades (user_id, executed_at DESC);

CREATE INDEX IF NOT EXISTS idx_holdings_user
    ON holdings (user_id);

CREATE INDEX IF NOT EXISTS idx_watchlist_user
    ON watchlist_items (user_id);

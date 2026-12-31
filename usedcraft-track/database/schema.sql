-- UsedCraft Track - PostgreSQL Schema

CREATE TABLE users (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL,
  email         TEXT UNIQUE NOT NULL,
  role          TEXT NOT NULL DEFAULT 'user',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE categories (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL,
  slug          TEXT UNIQUE NOT NULL
);

CREATE TABLE crafts (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id       UUID REFERENCES users(id) ON DELETE SET NULL,
  category_id    UUID REFERENCES categories(id) ON DELETE SET NULL,
  title          TEXT NOT NULL,
  description    TEXT,
  condition      TEXT NOT NULL CHECK (condition IN ('like_new', 'good', 'fair', 'restorable')),
  purchase_price NUMERIC(10, 2),
  estimated_val  NUMERIC(10, 2),
  qr_code        TEXT UNIQUE,
  status         TEXT NOT NULL DEFAULT 'in_stock' CHECK (status IN ('in_stock', 'listed', 'sold', 'in_transit')),
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE craft_media (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  craft_id      UUID NOT NULL REFERENCES crafts(id) ON DELETE CASCADE,
  url           TEXT NOT NULL,
  is_primary    BOOLEAN NOT NULL DEFAULT FALSE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE tracking_events (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  craft_id      UUID NOT NULL REFERENCES crafts(id) ON DELETE CASCADE,
  event_type    TEXT NOT NULL CHECK (event_type IN ('acquired', 'inspected', 'listed', 'shipped', 'delivered')),
  location      TEXT,
  notes         TEXT,
  recorded_by   UUID REFERENCES users(id) ON DELETE SET NULL,
  recorded_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE transactions (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  craft_id      UUID NOT NULL REFERENCES crafts(id),
  buyer_id      UUID REFERENCES users(id),
  seller_id     UUID REFERENCES users(id),
  amount        NUMERIC(10, 2) NOT NULL,
  status        TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'cancelled')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

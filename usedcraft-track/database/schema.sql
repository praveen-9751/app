-- UsedCraft Track - PostgreSQL Schema

CREATE TABLE users (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL,
  email         TEXT UNIQUE,
  phone         TEXT UNIQUE,
  role          TEXT NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'agent', 'admin')),
  is_verified   BOOLEAN NOT NULL DEFAULT FALSE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE otp_verifications (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  phone         TEXT NOT NULL,
  code_hash     TEXT NOT NULL,
  expires_at    TIMESTAMPTZ NOT NULL,
  attempts      INT NOT NULL DEFAULT 0,
  verified      BOOLEAN NOT NULL DEFAULT FALSE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE admin_recovery_tokens (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash    TEXT NOT NULL,
  expires_at    TIMESTAMPTZ NOT NULL,
  used          BOOLEAN NOT NULL DEFAULT FALSE,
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

-- Vehicle Registration (Two Wheelers, Cars, Commercial Vehicles)
CREATE TABLE vehicles (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id            UUID REFERENCES users(id) ON DELETE SET NULL,
  category            TEXT NOT NULL CHECK (category IN ('two_wheeler', 'car', 'commercial')),
  rc_number           TEXT UNIQUE NOT NULL,
  vin_chassis_number  TEXT UNIQUE NOT NULL,
  engine_number       TEXT NOT NULL,
  make                TEXT NOT NULL,
  model               TEXT NOT NULL,
  manufacture_year    INT,
  rc_document_url     TEXT,
  status              TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'in_transfer', 'archived')),
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Buyer & Seller Profiles, Addresses, and Identity Documents
CREATE TABLE party_profiles (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  party_type      TEXT NOT NULL CHECK (party_type IN ('buyer', 'seller')),
  full_name       TEXT NOT NULL,
  phone           TEXT NOT NULL,
  email           TEXT,
  address_line1   TEXT NOT NULL,
  city            TEXT NOT NULL,
  state           TEXT NOT NULL,
  postal_code     TEXT NOT NULL,
  id_type         TEXT NOT NULL CHECK (id_type IN ('national_id', 'drivers_license', 'passport')),
  id_number       TEXT NOT NULL,
  id_document_url TEXT,
  verified        BOOLEAN NOT NULL DEFAULT FALSE,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Transfer Cases (Vehicle + Buyer + Seller + RTO + Transfer Type + Application ID)
CREATE TABLE transfer_cases (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  application_id  TEXT UNIQUE NOT NULL,
  vehicle_id      UUID NOT NULL REFERENCES vehicles(id),
  buyer_id        UUID NOT NULL REFERENCES party_profiles(id),
  seller_id       UUID NOT NULL REFERENCES party_profiles(id),
  rto_office      TEXT NOT NULL,
  transfer_type   TEXT NOT NULL CHECK (transfer_type IN ('ownership_transfer', 'interstate_noc', 'hypothecation_termination', 'commercial_permit')),
  status          TEXT NOT NULL DEFAULT 'submitted' CHECK (status IN ('draft', 'submitted', 'rto_processing', 'approved', 'completed')),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Secure Document Vault (RC, Insurance, ID, Address Proof, Transfer Docs)
CREATE TABLE documents (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  transfer_case_id  UUID REFERENCES transfer_cases(id) ON DELETE SET NULL,
  doc_category      TEXT NOT NULL CHECK (doc_category IN ('rc', 'insurance', 'id_proof', 'address_proof', 'transfer_doc')),
  title             TEXT NOT NULL,
  file_url          TEXT NOT NULL,
  mime_type         TEXT NOT NULL DEFAULT 'application/pdf',
  encrypted         BOOLEAN NOT NULL DEFAULT TRUE,
  uploaded_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

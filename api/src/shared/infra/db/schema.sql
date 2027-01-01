-- Hotel Gold Park (Gold Park Hotel Ltda. - ME)
-- Phase 2 PostgreSQL Relational Schema (LGPD-minimized: no CPF or payment card fields)

CREATE TABLE IF NOT EXISTS rooms (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('DOUBLE', 'TRIPLE')),
  max_guests INTEGER NOT NULL CHECK (max_guests BETWEEN 1 AND 4),
  base_rate_brl NUMERIC(10, 2) NOT NULL CHECK (base_rate_brl > 0),
  status TEXT NOT NULL DEFAULT 'AVAILABLE' CHECK (status IN ('AVAILABLE', 'OCCUPIED', 'MAINTENANCE')),
  amenities JSONB NOT NULL DEFAULT '[]'::jsonb,
  internal_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reservations (
  id TEXT PRIMARY KEY,
  room_category TEXT NOT NULL CHECK (room_category IN ('DOUBLE', 'TRIPLE')),
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  nights INTEGER NOT NULL CHECK (nights >= 1),
  guest_count INTEGER NOT NULL CHECK (guest_count BETWEEN 1 AND 4),
  guest_name TEXT NOT NULL,
  guest_phone TEXT NOT NULL,
  notes TEXT,
  nightly_rate_brl NUMERIC(10, 2) NOT NULL,
  estimated_total_brl NUMERIC(10, 2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'CONFIRMED', 'CHECKED_IN', 'CHECKED_OUT', 'CANCELLED')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT chk_reservation_dates CHECK (check_out > check_in)
);

CREATE TABLE IF NOT EXISTS corporate_quotes (
  id TEXT PRIMARY KEY,
  company_name TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  contact_phone TEXT NOT NULL,
  contact_email TEXT,
  room_count INTEGER NOT NULL CHECK (room_count BETWEEN 1 AND 50),
  room_category TEXT NOT NULL CHECK (room_category IN ('DOUBLE', 'TRIPLE', 'MIXED')),
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  nights INTEGER NOT NULL CHECK (nights >= 1),
  needs_van_parking BOOLEAN NOT NULL DEFAULT FALSE,
  van_count INTEGER NOT NULL DEFAULT 0,
  needs_nfe BOOLEAN NOT NULL DEFAULT FALSE,
  notes TEXT,
  estimated_base_total_brl NUMERIC(10, 2) NOT NULL,
  quoted_total_brl NUMERIC(10, 2),
  status TEXT NOT NULL DEFAULT 'NEW' CHECK (status IN ('NEW', 'QUOTED', 'APPROVED', 'DECLINED')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT chk_quote_dates CHECK (check_out > check_in)
);

CREATE TABLE IF NOT EXISTS reviews (
  id TEXT PRIMARY KEY,
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  reservation_id TEXT REFERENCES reservations(id) ON DELETE SET NULL,
  guest_name TEXT,
  comment TEXT,
  triage TEXT NOT NULL CHECK (triage IN ('GOOGLE_REDIRECT', 'INTERNAL_FEEDBACK')),
  status TEXT NOT NULL CHECK (status IN ('PUBLISHED_TO_GOOGLE', 'PENDING_MANAGEMENT', 'RESOLVED')),
  resolution_note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_reservations_status ON reservations (status);
CREATE INDEX IF NOT EXISTS idx_quotes_status ON corporate_quotes (status);
CREATE INDEX IF NOT EXISTS idx_reviews_triage_status ON reviews (triage, status);

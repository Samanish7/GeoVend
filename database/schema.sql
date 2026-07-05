-- GeoVend Phase 1 schema
-- Enables PostGIS for geospatial vendor/location data used in later phases.

CREATE EXTENSION IF NOT EXISTS postgis;
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Minimal placeholder table so Phase 1 connectivity checks have something
-- real to query. Full domain model (users, vendors, reviews, etc.) is
-- introduced in Phase 2.
CREATE TABLE IF NOT EXISTS system_health_log (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    service_name VARCHAR(100) NOT NULL,
    status VARCHAR(20) NOT NULL,
    checked_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

COMMENT ON TABLE system_health_log IS 'Phase 1 placeholder to verify DB connectivity end-to-end.';

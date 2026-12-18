-- Runs once when the Postgres container starts with an empty data volume.
-- The dev database (hl7bridge) is created by POSTGRES_DB; this adds the test database.
CREATE DATABASE hl7bridge_test;

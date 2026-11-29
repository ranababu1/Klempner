-- Tenant isolation: roles, privileges and row-level security (ADR-0002).
--
-- klempner_app is a NOLOGIN group role holding the application's privileges.
-- Login roles used by the API are provisioned per environment (locally by
-- scripts/ensure-app-login-role.ts, in deployed environments by
-- infrastructure) and granted membership in klempner_app. They must never be
-- superusers or have BYPASSRLS.
--
-- The migration-running role needs CREATEROLE the first time this runs.

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'klempner_app') THEN
    CREATE ROLE klempner_app NOLOGIN NOSUPERUSER NOBYPASSRLS NOCREATEDB NOCREATEROLE;
  END IF;
END
$$;

-- Session context helpers. Values are set transaction-locally by the
-- application via set_config(..., true). NULLIF handles the empty string a
-- pooled connection reports after a transaction-local setting ends, so an
-- unset context compares as NULL and matches no rows.
CREATE FUNCTION app_current_tenant_id() RETURNS uuid
  LANGUAGE sql STABLE PARALLEL SAFE
  AS $$ SELECT NULLIF(current_setting('app.tenant_id', true), '')::uuid $$;

CREATE FUNCTION app_current_user_id() RETURNS uuid
  LANGUAGE sql STABLE PARALLEL SAFE
  AS $$ SELECT NULLIF(current_setting('app.user_id', true), '')::uuid $$;

REVOKE ALL ON FUNCTION app_current_tenant_id() FROM PUBLIC;
REVOKE ALL ON FUNCTION app_current_user_id() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION app_current_tenant_id() TO klempner_app;
GRANT EXECUTE ON FUNCTION app_current_user_id() TO klempner_app;

-- Privileges. Grants are explicit per table; new tables get none by default.
GRANT USAGE ON SCHEMA public TO klempner_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON "tenant", "app_user", "user_identity", "tenant_membership" TO klempner_app;
-- Audit trail is append-only for the application.
GRANT SELECT, INSERT ON "audit_event" TO klempner_app;

-- tenant: visible in its own tenant context, or to a user who is a member
-- (needed to list a user's workspaces before a tenant is selected).
ALTER TABLE "tenant" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "tenant" FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON "tenant"
  USING ("id" = app_current_tenant_id())
  WITH CHECK ("id" = app_current_tenant_id());
CREATE POLICY tenant_member_read ON "tenant" FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM "tenant_membership" m
    WHERE m."tenant_id" = "tenant"."id" AND m."user_id" = app_current_user_id()
  ));

-- tenant_membership: tenant context, plus read access to a user's own rows.
ALTER TABLE "tenant_membership" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "tenant_membership" FORCE ROW LEVEL SECURITY;
CREATE POLICY tenant_membership_isolation ON "tenant_membership"
  USING ("tenant_id" = app_current_tenant_id())
  WITH CHECK ("tenant_id" = app_current_tenant_id());
CREATE POLICY tenant_membership_own_read ON "tenant_membership" FOR SELECT
  USING ("user_id" = app_current_user_id());

-- audit_event: tenant context only.
ALTER TABLE "audit_event" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "audit_event" FORCE ROW LEVEL SECURITY;
CREATE POLICY audit_event_isolation_read ON "audit_event" FOR SELECT
  USING ("tenant_id" = app_current_tenant_id());
CREATE POLICY audit_event_isolation_insert ON "audit_event" FOR INSERT
  WITH CHECK ("tenant_id" = app_current_tenant_id());

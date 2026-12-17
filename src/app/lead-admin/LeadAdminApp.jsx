"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "./lead-admin.css";

const TOKEN_KEY = "jobzenter_lead_admin_token";
const STATUSES = ["pending", "contacted", "qualified", "converted", "closed", "spam"];

function formatDate(value) {
  if (!value) return "—";
  try {
    return new Date(value).toLocaleString("en-US", {
      month: "numeric",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
  } catch {
    return String(value);
  }
}

function captured(value) {
  const text = typeof value === "string" ? value.trim() : "";
  return text || "Not captured";
}

function StatusBadge({ value }) {
  return <span className={`la-badge ${value || "pending"}`}>{value || "pending"}</span>;
}

export default function LeadAdminApp() {
  const [token, setToken] = useState("");
  const [authReady, setAuthReady] = useState(false);
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [stats, setStats] = useState(null);
  const [sources, setSources] = useState(null);
  const [leads, setLeads] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 20, total: 0, totalPages: 1 });
  const [search, setSearch] = useState("");
  const [queryText, setQueryText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const saved = sessionStorage.getItem(TOKEN_KEY) || "";
    setToken(saved);
    setAuthReady(true);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setQueryText(search.trim());
      setPagination((p) => (p.page === 1 ? p : { ...p, page: 1 }));
    }, 250);
    return () => clearTimeout(timer);
  }, [search]);

  const authHeaders = useMemo(
    () => ({
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    }),
    [token]
  );

  const logout = () => {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken("");
    setSelected(null);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: loginId, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Login failed");
      sessionStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      setPassword("");
    } catch (err) {
      setLoginError(err.message || "Login failed");
    } finally {
      setLoggingIn(false);
    }
  };

  const loadDashboard = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError("");
    try {
      const query = new URLSearchParams({
        page: String(pagination.page),
        limit: String(pagination.limit),
      });
      if (queryText) query.set("q", queryText);

      const [statsRes, leadsRes, sourcesRes] = await Promise.all([
        fetch("/api/admin/lead-stats", { headers: authHeaders }),
        fetch(`/api/admin/leads?${query}`, { headers: authHeaders }),
        fetch("/api/admin/lead-sources", { headers: authHeaders }),
      ]);

      if (statsRes.status === 401 || leadsRes.status === 401 || sourcesRes.status === 401) {
        logout();
        return;
      }

      const statsJson = await statsRes.json();
      const leadsJson = await leadsRes.json();
      const sourcesJson = await sourcesRes.json();

      if (!statsRes.ok) throw new Error(statsJson.error || "Failed to load stats");
      if (!leadsRes.ok) throw new Error(leadsJson.error || "Failed to load leads");
      if (!sourcesRes.ok) throw new Error(sourcesJson.error || "Failed to load sources");

      setStats(statsJson.stats);
      setLeads(leadsJson.data || []);
      setPagination((p) => ({ ...p, ...(leadsJson.pagination || {}) }));
      setSources(sourcesJson.sources);
    } catch (err) {
      setError(err.message || "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  }, [token, authHeaders, queryText, pagination.page, pagination.limit]);

  useEffect(() => {
    if (token) loadDashboard();
  }, [token, loadDashboard]);

  const updateLeadStatus = async (id, status) => {
    setUpdating(true);
    try {
      const res = await fetch(`/api/admin/leads/${id}`, {
        method: "PATCH",
        headers: authHeaders,
        body: JSON.stringify({ status }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Update failed");
      setSelected(data.lead);
      await loadDashboard();
    } catch (err) {
      setError(err.message || "Update failed");
    } finally {
      setUpdating(false);
    }
  };

  const retryZen = async (id) => {
    setUpdating(true);
    try {
      const res = await fetch(`/api/admin/leads/${id}`, {
        method: "PATCH",
        headers: authHeaders,
        body: JSON.stringify({ retryZen: true }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Zen retry failed");
      setSelected(data.lead);
      await loadDashboard();
    } catch (err) {
      setError(err.message || "Zen retry failed");
    } finally {
      setUpdating(false);
    }
  };

  const exportLeads = async () => {
    const query = new URLSearchParams({ format: "csv" });
    if (queryText) query.set("q", queryText);
    const res = await fetch(`/api/admin/export?${query}`, { headers: { Authorization: `Bearer ${token}` } });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Export failed");
      return;
    }
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "jobzenter-leads.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const formButtonRows = useMemo(() => {
    const rows = sources?.byFormButton || [];
    const term = queryText.toLowerCase();
    if (!term) return rows;
    return rows.filter((row) =>
      `${row.section || ""} ${row.form || ""} ${row.button || ""}`.toLowerCase().includes(term)
    );
  }, [sources, queryText]);

  if (!authReady) {
    return <div className="la-page">Loading…</div>;
  }

  if (!token) {
    return (
      <div className="la-page la-login-wrap">
        <form className="la-card la-login" onSubmit={handleLogin}>
          <div className="la-login-brand">
            <Image src="/logo.webp" alt="Jobzenter" width={52} height={52} />
            <h1>Jobzenter</h1>
            <p>Lead Admin — manage enquiries, sources, and Zen sync.</p>
          </div>
          <h2>Sign in</h2>
          <p className="hint">Use your configured admin ID and password.</p>
          {loginError ? <div className="la-error">{loginError}</div> : null}
          <div className="la-login-fields">
            <div className="la-field">
              <label htmlFor="la-id">Admin ID</label>
              <input
                id="la-id"
                value={loginId}
                onChange={(e) => setLoginId(e.target.value)}
                autoComplete="username"
                required
              />
            </div>
            <div className="la-field">
              <label htmlFor="la-password">Password</label>
              <div className="la-password-wrap">
                <input
                  id="la-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="la-eye-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  tabIndex={-1}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>
          </div>
          <button className="la-btn la-btn-primary" type="submit" disabled={loggingIn}>
            {loggingIn ? "Opening…" : "Open dashboard"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="la-page">
      <div className="la-topbar">
        <div className="la-brand">
          <Image src="/logo.webp" alt="Jobzenter" width={44} height={44} />
          <div>
            <h1>Jobzenter Lead Admin</h1>
            <p>PostgreSQL source of truth · Zen CRM dual-write</p>
          </div>
        </div>
      </div>

      {error ? <div className="la-error">{error}</div> : null}

      <div className="la-stats">
        {[
          ["Total enquiries", stats?.total_leads],
          ["Today", stats?.today_leads],
          ["Form and button pairs", sources?.byFormButton?.length ?? 0],
        ].map(([label, value]) => (
          <div className="la-card la-stat" key={label}>
            <div className="label">{label}</div>
            <div className="value">{loading && value == null ? "…" : value ?? 0}</div>
          </div>
        ))}
      </div>

      <div className="la-toolbar-row">
        <input
          className="la-search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search section, form, button, name, or page"
          aria-label="Search section, form, button, name, or page"
        />
        <div className="la-toolbar-actions">
          <button type="button" className="la-btn la-btn-primary" onClick={exportLeads}>
            Download CSV
          </button>
          <button type="button" className="la-btn la-btn-ghost" onClick={loadDashboard} disabled={loading}>
            Refresh
          </button>
          <button type="button" className="la-btn la-btn-ghost" onClick={logout}>
            Log out
          </button>
        </div>
      </div>

      <section className="la-card la-table-card">
        <div className="la-box-head">
          <h2>Form and button</h2>
        </div>
        <div className="la-table-wrap">
          <table className="la-table">
            <thead>
              <tr>
                <th>Page section</th>
                <th>Form</th>
                <th>Button</th>
                <th className="la-num">Leads</th>
              </tr>
            </thead>
            <tbody>
              {!formButtonRows.length ? (
                <tr>
                  <td colSpan={4}>
                    <div className="la-empty">
                      {loading ? "Loading…" : "No form and button data yet"}
                    </div>
                  </td>
                </tr>
              ) : (
                formButtonRows.map((row) => (
                  <tr key={`${row.section}-${row.form}-${row.button}`}>
                    <td>{row.section}</td>
                    <td>{row.form}</td>
                    <td>{row.button}</td>
                    <td className="la-num">{row.count}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="la-card la-table-card">
        <div className="la-box-head">
          <h2>All enquiries</h2>
        </div>
        <div className="la-table-wrap">
          <table className="la-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Name</th>
                <th>Page section</th>
                <th>Form</th>
                <th>Button</th>
                <th>Page</th>
                <th>Topic</th>
              </tr>
            </thead>
            <tbody>
              {!leads.length ? (
                <tr>
                  <td colSpan={7}>
                    <div className="la-empty">
                      {loading ? (
                        "Loading enquiries…"
                      ) : (
                        <>
                          <strong>No enquiries yet</strong>
                          Submit an enquiry from the site to see it here.
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                leads.map((lead) => (
                  <tr key={lead.id} className="la-click-row" onClick={() => setSelected(lead)}>
                    <td className="la-date">{formatDate(lead.submitted_at)}</td>
                    <td>
                      <strong>{lead.student_name}</strong>
                      <div className="la-sub">{lead.email}</div>
                      <div className="la-sub">{lead.phone}</div>
                    </td>
                    <td>{captured(lead.section_name)}</td>
                    <td>{captured(lead.form_name)}</td>
                    <td>{captured(lead.button_name)}</td>
                    <td className="la-page-url" title={lead.page_url || ""}>
                      {captured(lead.page_url)}
                    </td>
                    <td>{captured(lead.course)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="la-pagination">
          <span>
            Page {pagination.page} of {pagination.totalPages} · {pagination.total} enquiries
          </span>
          <div className="la-pagination-btns">
            <button
              type="button"
              className="la-btn la-btn-ghost la-btn-sm"
              disabled={pagination.page <= 1}
              onClick={() => setPagination((p) => ({ ...p, page: Math.max(1, p.page - 1) }))}
            >
              Previous
            </button>
            <button
              type="button"
              className="la-btn la-btn-ghost la-btn-sm"
              disabled={pagination.page >= pagination.totalPages}
              onClick={() => setPagination((p) => ({ ...p, page: p.page + 1 }))}
            >
              Next
            </button>
          </div>
        </div>
      </section>

      {selected ? (
        <div className="la-drawer-backdrop" onClick={() => setSelected(null)}>
          <aside className="la-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="la-drawer-head">
              <h3>{selected.student_name}</h3>
              <button type="button" className="la-btn la-btn-ghost la-btn-sm" onClick={() => setSelected(null)}>
                Close
              </button>
            </div>
            <dl>
              <dt>Date</dt>
              <dd>{formatDate(selected.submitted_at)}</dd>
              <dt>Name</dt>
              <dd>{selected.student_name}</dd>
              <dt>Phone</dt>
              <dd>{selected.phone}</dd>
              <dt>Email</dt>
              <dd>{selected.email}</dd>
              <dt>Topic</dt>
              <dd>{selected.course || "—"}</dd>
              <dt>Page section</dt>
              <dd>{captured(selected.section_name)}</dd>
              <dt>Form</dt>
              <dd>{captured(selected.form_name)}</dd>
              <dt>Button</dt>
              <dd>{captured(selected.button_name)}</dd>
              <dt>Page</dt>
              <dd>{captured(selected.page_url)}</dd>
              <dt>Message</dt>
              <dd>{selected.message || "—"}</dd>
              <dt>Status</dt>
              <dd>
                <StatusBadge value={selected.status} />
              </dd>
              <dt>Zen sync</dt>
              <dd>
                <StatusBadge value={selected.zen_sync_status} />
                {selected.zen_attempts ? ` · ${selected.zen_attempts} attempt(s)` : ""}
              </dd>
              <dt>Zen error</dt>
              <dd>{selected.zen_error || "—"}</dd>
            </dl>

            <div className="la-field" style={{ marginBottom: "0.85rem" }}>
              <label>Update status</label>
              <select
                value={selected.status}
                disabled={updating}
                onChange={(e) => updateLeadStatus(selected.id, e.target.value)}
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {(selected.zen_sync_status === "failed" || selected.zen_sync_status === "pending") && (
              <button
                type="button"
                className="la-btn la-btn-secondary"
                style={{ width: "100%" }}
                disabled={updating}
                onClick={() => retryZen(selected.id)}
              >
                Retry Zen sync
              </button>
            )}
          </aside>
        </div>
      ) : null}
    </div>
  );
}

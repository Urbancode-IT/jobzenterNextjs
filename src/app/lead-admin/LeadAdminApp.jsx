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
    return new Date(value).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return String(value);
  }
}

function StatusBadge({ value }) {
  return <span className={`la-badge ${value || "pending"}`}>{value || "pending"}</span>;
}

function SourceBars({ title, rows }) {
  const max = Math.max(1, ...(rows || []).map((r) => r.count || 0));
  return (
    <div className="la-card la-source-card">
      <h3>{title}</h3>
      {!rows?.length ? (
        <p className="la-empty">No data yet</p>
      ) : (
        rows.slice(0, 8).map((row) => (
          <div className="la-bar-row" key={`${title}-${row.label}`}>
            <div>
              <div title={row.label} style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {row.label}
              </div>
              <div className="la-bar-track">
                <div className="la-bar-fill" style={{ width: `${(row.count / max) * 100}%` }} />
              </div>
            </div>
            <strong>{row.count}</strong>
          </div>
        ))
      )}
    </div>
  );
}

export default function LeadAdminApp() {
  const [token, setToken] = useState("");
  const [authReady, setAuthReady] = useState(false);
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState("leads");
  const [stats, setStats] = useState(null);
  const [events, setEvents] = useState([]);
  const [sources, setSources] = useState(null);
  const [leads, setLeads] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 20, total: 0, totalPages: 1 });
  const [filters, setFilters] = useState({
    q: "",
    status: "",
    course: "",
    source: "",
    from: "",
    to: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    const saved = sessionStorage.getItem(TOKEN_KEY) || "";
    setToken(saved);
    setAuthReady(true);
  }, []);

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
      Object.entries(filters).forEach(([k, v]) => {
        if (v) query.set(k, v);
      });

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
      setEvents(statsJson.events || []);
      setLeads(leadsJson.data || []);
      setPagination((p) => ({ ...p, ...(leadsJson.pagination || {}) }));
      setSources(sourcesJson.sources);
    } catch (err) {
      setError(err.message || "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  }, [token, authHeaders, filters, pagination.page, pagination.limit]);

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

  const exportLeads = async (format) => {
    const query = new URLSearchParams({ format });
    Object.entries(filters).forEach(([k, v]) => {
      if (v) query.set(k, v);
    });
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
    a.download = format === "xlsx" ? "jobzenter-leads.xlsx" : "jobzenter-leads.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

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

  const courseOptions = Array.from(new Set(leads.map((l) => l.course).filter(Boolean))).sort();
  const sourceOptions = Array.from(new Set(leads.map((l) => l.lead_source).filter(Boolean))).sort();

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
        <div className="la-toolbar">
          <div className="la-tabs">
            <button type="button" className={`la-tab ${tab === "leads" ? "active" : ""}`} onClick={() => setTab("leads")}>
              Leads
            </button>
            <button
              type="button"
              className={`la-tab ${tab === "sources" ? "active" : ""}`}
              onClick={() => setTab("sources")}
            >
              Lead sources
            </button>
          </div>
          <button type="button" className="la-btn la-btn-ghost la-btn-sm" onClick={() => exportLeads("csv")}>
            Export CSV
          </button>
          <button type="button" className="la-btn la-btn-secondary la-btn-sm" onClick={() => exportLeads("xlsx")}>
            Export Excel
          </button>
          <button type="button" className="la-btn la-btn-ghost la-btn-sm" onClick={logout}>
            Sign out
          </button>
        </div>
      </div>

      {error ? <div className="la-error">{error}</div> : null}

      <div className="la-stats">
        {[
          ["Total Leads", stats?.total_leads],
          ["Today", stats?.today_leads],
          ["This Week", stats?.week_leads],
          ["This Month", stats?.month_leads],
          ["Pending", stats?.pending_leads],
          ["Converted", stats?.converted_leads],
        ].map(([label, value]) => (
          <div className="la-card la-stat" key={label}>
            <div className="label">{label}</div>
            <div className="value">{loading && value == null ? "…" : value ?? 0}</div>
          </div>
        ))}
      </div>

      {events?.length ? (
        <p className="la-events">
          CTA events:{" "}
          {events.map((e) => `${e.event_type.replace("_", " ")} ${e.count} (today ${e.today})`).join(" · ")}
        </p>
      ) : null}

      {tab === "leads" ? (
        <>
          <div className="la-card la-filters">
            <div className="la-field">
              <label>Search</label>
              <input
                value={filters.q}
                onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
                placeholder="Name, email, phone, course"
              />
            </div>
            <div className="la-field">
              <label>Status</label>
              <select value={filters.status} onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))}>
                <option value="">All</option>
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="la-field">
              <label>Course</label>
              <select value={filters.course} onChange={(e) => setFilters((f) => ({ ...f, course: e.target.value }))}>
                <option value="">All</option>
                {courseOptions.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="la-field">
              <label>Source</label>
              <select value={filters.source} onChange={(e) => setFilters((f) => ({ ...f, source: e.target.value }))}>
                <option value="">All</option>
                {sourceOptions.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="la-field">
              <label>From</label>
              <input type="date" value={filters.from} onChange={(e) => setFilters((f) => ({ ...f, from: e.target.value }))} />
            </div>
            <div className="la-field">
              <label>To</label>
              <input type="date" value={filters.to} onChange={(e) => setFilters((f) => ({ ...f, to: e.target.value }))} />
            </div>
            <button
              type="button"
              className="la-btn la-btn-primary"
              onClick={() => {
                setPagination((p) => ({ ...p, page: 1 }));
                loadDashboard();
              }}
            >
              Apply
            </button>
          </div>

          <div className="la-card la-table-card">
            <div className="la-table-wrap">
              <table className="la-table">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>Course</th>
                    <th>Source</th>
                    <th>Section</th>
                    <th>Form / Button</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Zen</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {!leads.length ? (
                    <tr>
                      <td colSpan={11}>
                        <div className="la-empty">
                          {loading ? (
                            "Loading leads…"
                          ) : (
                            <>
                              <strong>No leads yet</strong>
                              No leads match these filters. Submit an enquiry from the site to see it here.
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ) : (
                    leads.map((lead) => (
                      <tr key={lead.id}>
                        <td>
                          <strong>{lead.student_name}</strong>
                          <div className="la-id">#{lead.id}</div>
                        </td>
                        <td>{lead.phone}</td>
                        <td>{lead.email}</td>
                        <td>{lead.course || "—"}</td>
                        <td>{lead.lead_source || "—"}</td>
                        <td>{lead.section_name || "—"}</td>
                        <td>
                          {lead.form_name || "—"}
                          {lead.button_name ? ` / ${lead.button_name}` : ""}
                        </td>
                        <td>{formatDate(lead.submitted_at)}</td>
                        <td>
                          <StatusBadge value={lead.status} />
                        </td>
                        <td>
                          <StatusBadge value={lead.zen_sync_status} />
                        </td>
                        <td>
                          <div className="la-actions">
                            <button
                              type="button"
                              className="la-btn la-btn-ghost la-btn-sm"
                              onClick={() => setSelected(lead)}
                            >
                              View
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <div className="la-pagination">
              <span>
                Page {pagination.page} of {pagination.totalPages} · {pagination.total} leads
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
          </div>
        </>
      ) : (
        <div className="la-sources">
          <SourceBars title="By website page" rows={sources?.byPage} />
          <SourceBars title="By page section" rows={sources?.bySection} />
          <SourceBars title="By course" rows={sources?.byCourse} />
          <SourceBars title="By form" rows={sources?.byForm} />
          <SourceBars title="By button" rows={sources?.byButton} />
          <SourceBars title="By campaign" rows={sources?.byCampaign} />
          <SourceBars title="By lead source" rows={sources?.bySource} />
        </div>
      )}

      {selected ? (
        <div className="la-drawer-backdrop" onClick={() => setSelected(null)}>
          <aside className="la-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="la-drawer-head">
              <h3>Lead #{selected.id}</h3>
              <button type="button" className="la-btn la-btn-ghost la-btn-sm" onClick={() => setSelected(null)}>
                Close
              </button>
            </div>
            <dl>
              <dt>Name</dt>
              <dd>{selected.student_name}</dd>
              <dt>Phone</dt>
              <dd>{selected.phone}</dd>
              <dt>Email</dt>
              <dd>{selected.email}</dd>
              <dt>Course</dt>
              <dd>{selected.course || "—"}</dd>
              <dt>Source</dt>
              <dd>{selected.lead_source || "—"}</dd>
              <dt>Page</dt>
              <dd>{selected.page_url || "—"}</dd>
              <dt>Section</dt>
              <dd>{selected.section_name || "—"}</dd>
              <dt>Form</dt>
              <dd>{selected.form_name || "—"}</dd>
              <dt>Button</dt>
              <dd>{selected.button_name || "—"}</dd>
              <dt>Campaign</dt>
              <dd>{selected.campaign || "—"}</dd>
              <dt>Message</dt>
              <dd>{selected.message || "—"}</dd>
              <dt>Submitted</dt>
              <dd>{formatDate(selected.submitted_at)}</dd>
              <dt>Zen ID</dt>
              <dd>{selected.zen_lead_id || "—"}</dd>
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

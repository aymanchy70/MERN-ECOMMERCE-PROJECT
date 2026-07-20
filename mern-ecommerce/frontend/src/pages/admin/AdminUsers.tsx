import React, { useState, useEffect } from "react";
import { FiSearch, FiUser, FiUserX, FiUserCheck } from "react-icons/fi";
import API from "../../utils/api";
import toast from "react-hot-toast";
import { User } from "../../types";

const AdminUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [total, setTotal] = useState(0);

  const fetchUsers = async (q = search) => {
    setLoading(true);
    try {
      const { data } = await API.get(`/users?search=${q}&limit=50`);
      setUsers(data.users);
      setTotal(data.total);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const toggleActive = async (id: string, current: boolean, name: string) => {
    if (!window.confirm(`${current ? "Deactivate" : "Activate"} user "${name}"?`)) return;
    try {
      await API.put(`/users/${id}`, { isActive: !current });
      toast.success("User updated");
      fetchUsers();
    } catch {
      toast.error("Failed");
    }
  };

  const makeAdmin = async (id: string, name: string) => {
    if (!window.confirm(`Make "${name}" an admin?`)) return;
    try {
      await API.put(`/users/${id}`, { role: "admin" });
      toast.success("Role updated");
      fetchUsers();
    } catch {
      toast.error("Failed");
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-page-head">
        <h1 className="admin-page-title">Users</h1>
        <span className="admin-total-chip">{total} users</span>
      </div>

      <div className="admin-filter-card">
        <form onSubmit={(e) => { e.preventDefault(); fetchUsers(); }} style={{ display: "flex", gap: 8 }}>
          <div className="search-input">
            <FiSearch color="var(--gray-400)" />
            <input placeholder="Search by name or email..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <button className="btn btn-primary btn-sm" type="submit">
            Search
          </button>
        </form>
      </div>

      <div className="admin-table-wrap">
        {loading ? (
          <div className="page-loader">
            <div className="spinner"></div>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Role</th>
                  <th>Verified</th>
                  <th>Status</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id}>
                    <td style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: "50%",
                          background: "rgba(143,90,60,0.18)",
                          color: "var(--primary)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: 700,
                        }}
                      >
                        {u.name?.charAt(0)}
                      </div>
                      <span style={{ fontWeight: 600 }}>{u.name}</span>
                    </td>
                    <td style={{ fontSize: 13 }}>{u.email}</td>
                    <td style={{ fontSize: 13, color: "var(--gray-500)" }}>{u.phone || "-"}</td>
                    <td><span className={`badge badge-${u.role === "admin" ? "primary" : "info"}`}>{u.role}</span></td>
                    <td><span className={`badge badge-${u.isEmailVerified ? "success" : "warning"}`}>{u.isEmailVerified ? "Yes" : "No"}</span></td>
                    <td><span className={`badge badge-${u.isActive ? "success" : "danger"}`}>{u.isActive ? "Active" : "Inactive"}</span></td>
                    <td style={{ fontSize: 13, color: "var(--gray-500)" }}>{new Date(u.createdAt).toLocaleDateString("en-BD")}</td>
                    <td>
                      <div className="admin-actions-row">
                        <button className={`admin-icon-btn ${u.isActive ? "danger" : ""}`} onClick={() => toggleActive(u._id, u.isActive, u.name)} title={u.isActive ? "Deactivate" : "Activate"}>
                          {u.isActive ? <FiUserX /> : <FiUserCheck />}
                        </button>
                        {u.role !== "admin" && (
                          <button className="admin-icon-btn" onClick={() => makeAdmin(u._id, u.name)} title="Make Admin">
                            <FiUser />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td colSpan={8} style={{ textAlign: "center", padding: 40, color: "var(--gray-500)" }}>
                      No users found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminUsers;

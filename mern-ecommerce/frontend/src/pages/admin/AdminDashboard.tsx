import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FiShoppingBag,
  FiUsers,
  FiPackage,
  FiDollarSign,
  FiAlertTriangle,
  FiEye,
  FiTrendingUp,
  FiArrowRight,
  FiRefreshCw,
} from "react-icons/fi";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import API from "../../utils/api";
import { DashboardData, OrderStatus } from "../../types";

// Styles for modern dashboard
const dashboardStyles = `
  .modern-dashboard {
    background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
    min-height: 100vh;
    padding: 30px;
  }

  .dashboard-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 40px;
    background: linear-gradient(135deg, rgba(143, 90, 60, 0.9), rgba(200, 130, 90, 0.9));
    padding: 30px;
    border-radius: 20px;
    color: white;
    box-shadow: 0 8px 32px rgba(143, 90, 60, 0.2);
  }

  .header-content h1 {
    font-size: 32px;
    font-weight: 800;
    margin: 0;
    margin-bottom: 8px;
  }

  .header-content p {
    margin: 0;
    font-size: 14px;
    opacity: 0.9;
  }

  .stat-card {
    background: white;
    border-radius: 16px;
    padding: 24px;
    display: flex;
    align-items: center;
    gap: 16px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
  }

  .stat-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #8f5a3c, #c8825a);
  }

  .stat-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 24px rgba(143, 90, 60, 0.15);
  }

  .stat-card.revenue::before {
    background: linear-gradient(90deg, #10b981, #34d399);
  }

  .stat-card.orders::before {
    background: linear-gradient(90deg, #3b82f6, #60a5fa);
  }

  .stat-card.products::before {
    background: linear-gradient(90deg, #f59e0b, #fbbf24);
  }

  .stat-card.users::before {
    background: linear-gradient(90deg, #8b5cf6, #a78bfa);
  }

  .stat-icon {
    width: 60px;
    height: 60px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28px;
    flex-shrink: 0;
  }

  .stat-card.revenue .stat-icon {
    background: linear-gradient(135deg, #d1fae5, #a7f3d0);
    color: #059669;
  }

  .stat-card.orders .stat-icon {
    background: linear-gradient(135deg, #dbeafe, #bfdbfe);
    color: #1e40af;
  }

  .stat-card.products .stat-icon {
    background: linear-gradient(135deg, #fef3c7, #fde68a);
    color: #b45309;
  }

  .stat-card.users .stat-icon {
    background: linear-gradient(135deg, #ede9fe, #ddd6fe);
    color: #6d28d9;
  }

  .stat-value {
    font-size: 24px;
    font-weight: 700;
    color: #1f2937;
  }

  .stat-label {
    font-size: 13px;
    color: #6b7280;
    margin-top: 4px;
  }

  .chart-card {
    background: white;
    border-radius: 16px;
    padding: 24px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    transition: all 0.3s ease;
  }

  .chart-card:hover {
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  }

  .chart-card h3 {
    margin: 0 0 20px 0;
    font-size: 18px;
    font-weight: 700;
    color: #1f2937;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .chart-card h3 svg {
    color: #8f5a3c;
  }

  .recent-orders-wrap {
    background: white;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  }

  .orders-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 24px;
    border-bottom: 1px solid #f3f4f6;
  }

  .orders-header h3 {
    margin: 0;
    font-size: 18px;
    font-weight: 700;
    color: #1f2937;
  }

  .order-table {
    width: 100%;
    border-collapse: collapse;
  }

  .order-table thead th {
    background: #f9fafb;
    padding: 12px 24px;
    text-align: left;
    font-weight: 600;
    color: #6b7280;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .order-table tbody tr {
    border-bottom: 1px solid #f3f4f6;
    transition: background 0.2s ease;
  }

  .order-table tbody tr:hover {
    background: #f9fafb;
  }

  .order-table tbody td {
    padding: 16px 24px;
    font-size: 14px;
    color: #374151;
  }

  .alert-box {
    background: white;
    border-radius: 16px;
    padding: 24px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  }

  .alert-box h3 {
    margin: 0 0 16px 0;
    font-size: 16px;
    font-weight: 700;
    color: #1f2937;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .alert-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 0;
    border-bottom: 1px solid #f3f4f6;
    font-size: 14px;
  }

  .alert-item:last-child {
    border-bottom: none;
  }

  .badge-stock {
    display: inline-block;
    padding: 6px 12px;
    border-radius: 6px;
    font-size: 12px;
    font-weight: 600;
  }

  .badge-low {
    background: #fef2f2;
    color: #991b1b;
  }

  .badge-out {
    background: #fee2e2;
    color: #7f1d1d;
  }

  .quick-actions {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 20px;
    padding: 32px;
  }

  .action-btn {
    background: linear-gradient(135deg, #8f5a3c, #c8825a);
    color: white;
    border: none;
    padding: 20px 16px;
    border-radius: 16px;
    font-weight: 700;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    text-decoration: none;
    font-size: 15px;
    position: relative;
    overflow: hidden;
    box-shadow: 0 4px 15px rgba(143, 90, 60, 0.2);
  }

  .action-btn::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%);
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  .action-btn:hover::before {
    opacity: 1;
  }

  .action-btn:hover {
    transform: translateY(-6px) scale(1.05);
    box-shadow: 0 12px 30px rgba(143, 90, 60, 0.35);
  }

  .action-btn:active {
    transform: translateY(-2px) scale(0.98);
  }

  .action-btn svg {
    font-size: 28px;
    transition: transform 0.3s ease;
  }

  .action-btn:hover svg {
    transform: scale(1.2) rotate(5deg);
  }

  .top-products-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .product-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px;
    background: #f9fafb;
    border-radius: 8px;
    transition: all 0.2s ease;
  }

  .product-item:hover {
    background: #f3f4f6;
    transform: translateX(4px);
  }

  .product-rank {
    font-weight: 700;
    color: #8f5a3c;
    width: 30px;
    text-align: center;
  }

  .product-name {
    flex: 1;
    font-size: 14px;
    color: #374151;
    font-weight: 500;
  }

  .product-sold {
    font-size: 13px;
    color: #6b7280;
    background: white;
    padding: 4px 12px;
    border-radius: 6px;
  }

  .grid-3 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 24px;
  }

  .grid-2 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
    gap: 24px;
  }

  @media (max-width: 768px) {
    .grid-2, .grid-3 {
      grid-template-columns: 1fr;
    }

    .dashboard-header {
      flex-direction: column;
      align-items: flex-start;
    }
  }
`;

const statusColors: Record<OrderStatus, string> = {
  pending: "#fbbf24",
  confirmed: "#60a5fa",
  processing: "#8f5a3c",
  shipped: "#60a5fa",
  delivered: "#10b981",
  cancelled: "#ef4444",
  returned: "#6b7280",
};

const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6"];

const AdminDashboard = () => {
  const [stats, setStats] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const { data } = await API.get("/dashboard/stats");
      setStats(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchDashboardStats();
    setRefreshing(false);
  };

  if (loading)
    return (
      <div className="page-loader">
        <div className="spinner"></div>
      </div>
    );

  if (!stats)
    return (
      <div className="alert alert-danger" style={{ margin: "20px" }}>
        Failed to load dashboard data
      </div>
    );

  const {
    stats: s,
    recentOrders,
    monthlyRevenue,
    lowStockProducts,
    topProducts,
    ordersByStatus,
  } = stats;

  const statCards = [
    {
      label: "Total Revenue",
      value: `BDT ${(s.totalRevenue || 0).toLocaleString()}`,
      icon: <FiDollarSign />,
      tone: "revenue",
      growth: "+12.5%",
    },
    {
      label: "Total Orders",
      value: s.totalOrders,
      icon: <FiShoppingBag />,
      tone: "orders",
      growth: "+8.2%",
    },
    {
      label: "Total Products",
      value: s.totalProducts,
      icon: <FiPackage />,
      tone: "products",
      growth: "+3.1%",
    },
    {
      label: "Total Users",
      value: s.totalUsers,
      icon: <FiUsers />,
      tone: "users",
      growth: "+15.3%",
    },
  ];

  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const chartData = monthlyRevenue.map((m) => ({
    month: monthNames[m._id.month - 1],
    revenue: m.revenue,
    orders: m.orders,
  }));

  return (
    <>
      <style>{dashboardStyles}</style>
      <div className="modern-dashboard">
        {/* Header */}
        <div className="dashboard-header">
          <div className="header-content">
            <h1>Dashboard</h1>
            <p>Welcome back! Here's your store performance overview</p>
          </div>
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            style={{
              background: "rgba(255,255,255,0.2)",
              border: "2px solid rgba(255,255,255,0.3)",
              color: "white",
              padding: "12px 24px",
              borderRadius: "10px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontWeight: 600,
              transition: "all 0.3s ease",
              opacity: refreshing ? 0.6 : 1,
            }}
          >
            <FiRefreshCw
              style={{
                animation: refreshing ? "spin 1s linear infinite" : "none",
              }}
            />
            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {/* Stat Cards */}
        <div className="grid-3">
          {statCards.map((c, i) => (
            <div key={i} className={`stat-card ${c.tone}`}>
              <div className="stat-icon">{c.icon}</div>
              <div style={{ flex: 1 }}>
                <div className="stat-value">{c.value}</div>
                <div className="stat-label">{c.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid-2">
          <div className="chart-card">
            <h3>
              <FiTrendingUp /> Revenue Trend (Last 6 Months)
            </h3>
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <defs>
                    <linearGradient
                      id="colorRevenue"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#8f5a3c" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#8f5a3c" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#e5e7eb"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 12, fill: "#6b7280" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 12, fill: "#6b7280" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    formatter={(v) => `BDT ${v.toLocaleString()}`}
                    contentStyle={{
                      background: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#8f5a3c"
                    strokeWidth={3}
                    dot={{ fill: "#8f5a3c", r: 5 }}
                    activeDot={{ r: 7 }}
                    fillOpacity={1}
                    fill="url(#colorRevenue)"
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p
                style={{
                  textAlign: "center",
                  color: "#9ca3af",
                  padding: "40px 0",
                }}
              >
                No data available
              </p>
            )}
          </div>

          <div className="chart-card">
            <h3>Order Status Distribution</h3>
            {ordersByStatus.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={ordersByStatus.map((o) => ({
                      name: o._id,
                      value: o.count,
                    }))}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {ordersByStatus.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value} orders`} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p
                style={{
                  textAlign: "center",
                  color: "#9ca3af",
                  padding: "40px 0",
                }}
              >
                No data available
              </p>
            )}
          </div>
        </div>

        {/* Recent Orders & Alerts */}
        <div className="grid-2">
          <div className="recent-orders-wrap">
            <div className="orders-header">
              <h3>Recent Orders</h3>
              <Link
                to="/admin/orders"
                style={{
                  color: "#8f5a3c",
                  textDecoration: "none",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                View All <FiArrowRight size={16} />
              </Link>
            </div>
            <div style={{ overflowX: "auto" }}>
              <table className="order-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.slice(0, 8).map((o) => {
                    const customer = typeof o.user === "object" ? o.user : { name: "Guest" };
                    return (
                      <tr key={o._id}>
                        <td>
                          <Link
                            to={`/admin/orders/${o._id}`}
                            style={{
                              color: "#8f5a3c",
                              textDecoration: "none",
                              fontWeight: 700,
                              fontSize: "13px",
                            }}
                          >
                            #{o.orderNumber}
                          </Link>
                        </td>
                        <td>{customer.name}</td>
                        <td style={{ fontWeight: 600, color: "#059669" }}>
                        BDT {o.totalPrice.toLocaleString()}
                      </td>
                      <td>
                        <span
                          style={{
                            display: "inline-block",
                            background: statusColors[o.orderStatus],
                            color: "white",
                            padding: "6px 12px",
                            borderRadius: "6px",
                            fontSize: "12px",
                            fontWeight: 600,
                            textTransform: "capitalize",
                          }}
                        >
                          {o.orderStatus}
                        </span>
                      </td>
                      <td>
                        <Link
                          to={`/admin/orders/${o._id}`}
                          style={{
                            color: "#8f5a3c",
                            textDecoration: "none",
                            fontWeight: 600,
                          }}
                        >
                          <FiEye size={16} />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            {/* Low Stock Alert */}
            {lowStockProducts.length > 0 && (
              <div className="alert-box" style={{ marginBottom: "24px" }}>
                <h3>
                  <FiAlertTriangle color="#ef4444" /> Low Stock Alert
                </h3>
                {lowStockProducts.map((p) => (
                  <div key={p._id} className="alert-item">
                    <span className="product-name">{p.name}</span>
                    <span
                      className={`badge-stock ${p.stock === 0 ? "badge-out" : "badge-low"}`}
                    >
                      {p.stock === 0 ? "🔴 Out of Stock" : `⚠️ ${p.stock} left`}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Top Products */}
            {topProducts.length > 0 && (
              <div className="alert-box">
                <h3>🏆 Top Selling Products</h3>
                <div className="top-products-list">
                  {topProducts.map((p, i) => (
                    <div key={p._id} className="product-item">
                      <span className="product-rank">#{i + 1}</span>
                      <span className="product-name">{p.name}</span>
                      <span className="product-sold">
                        {p.totalSold}{" "}
                        <FiTrendingUp size={12} style={{ display: "inline" }} />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div
          style={{
            marginTop: "40px",
            background: "linear-gradient(135deg, #ffffff 0%, #f9fafb 100%)",
            borderRadius: "16px",
            boxShadow: "0 8px 24px rgba(0, 0, 0, 0.1)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              background:
                "linear-gradient(135deg, rgba(143, 90, 60, 0.08), rgba(200, 130, 90, 0.08))",
              padding: "24px",
              borderBottom: "2px solid rgba(143, 90, 60, 0.1)",
            }}
          >
            <h3
              style={{
                padding: 0,
                margin: 0,
                fontSize: "20px",
                fontWeight: 700,
                color: "#1f2937",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              ⚡ Quick Actions
            </h3>
          </div>
          <div className="quick-actions">
            <Link to="/admin/products" className="action-btn">
              <FiPackage /> Add Product
            </Link>
            <Link to="/admin/categories" className="action-btn">
              <FiShoppingBag /> Categories
            </Link>
            <Link to="/admin/orders" className="action-btn">
              <FiEye /> View Orders
            </Link>
            <Link to="/admin/users" className="action-btn">
              <FiUsers /> View Users
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;

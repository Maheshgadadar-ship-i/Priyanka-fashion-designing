import { useState, useEffect, useCallback } from 'react';
import {
  FiDownload, FiRefreshCw, FiTrash2, FiEye, FiX,
  FiInbox, FiClock, FiCheckCircle, FiAlertTriangle,
  FiSearch, FiFilter
} from 'react-icons/fi';
import toast from 'react-hot-toast';
import { getOrders, updateOrderStatus, deleteOrder, downloadCSV } from '../services/sheetService';
import './Dashboard.css';

const statusColors = {
  'Pending': { bg: 'rgba(240, 173, 78, 0.12)', color: '#f0ad4e', icon: <FiClock /> },
  'In Progress': { bg: 'rgba(91, 192, 222, 0.12)', color: '#5bc0de', icon: <FiRefreshCw /> },
  'Completed': { bg: 'rgba(92, 184, 92, 0.12)', color: '#5cb85c', icon: <FiCheckCircle /> },
  'Cancelled': { bg: 'rgba(217, 83, 79, 0.12)', color: '#d9534f', icon: <FiAlertTriangle /> },
};

const Dashboard = () => {
  const [orders, setOrders] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'Priyanka123') {
      setIsAuthenticated(true);
      setLoginError('');
      toast.success('Welcome back, Admin!');
    } else {
      setLoginError('Incorrect password');
      toast.error('Authentication failed');
    }
  };

  const loadOrders = useCallback(() => {
    setOrders(getOrders());
  }, []);

  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  const handleStatusChange = (orderId, newStatus) => {
    updateOrderStatus(orderId, newStatus);
    loadOrders();
    toast.success(`Status updated to "${newStatus}"`);
  };

  const handleDelete = (orderId) => {
    if (window.confirm('Are you sure you want to delete this order?')) {
      deleteOrder(orderId);
      loadOrders();
      setSelectedOrder(null);
      toast.success('Order deleted successfully');
    }
  };

  const handleExportCSV = () => {
    if (orders.length === 0) {
      toast.error('No orders to export');
      return;
    }
    downloadCSV();
    toast.success('CSV exported! You can import this into Google Sheets.');
  };

  const filteredOrders = orders
    .filter(o => statusFilter === 'All' || o.status === statusFilter)
    .filter(o => {
      if (!searchTerm) return true;
      const term = searchTerm.toLowerCase();
      return (
        o.customerName?.toLowerCase().includes(term) ||
        o.email?.toLowerCase().includes(term) ||
        o.id?.toLowerCase().includes(term) ||
        o.designType?.toLowerCase().includes(term)
      );
    });

  const statCounts = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'Pending').length,
    inProgress: orders.filter(o => o.status === 'In Progress').length,
    completed: orders.filter(o => o.status === 'Completed').length,
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '—';
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="dashboard" id="dashboard-page">
        <div className="dashboard__bg-glow"></div>
        <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
          <div className="glass-card animate-fade-in-up" style={{ padding: 'var(--space-3xl)', maxWidth: '450px', width: '100%', textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: 'var(--space-md)' }}>🔐</div>
            <span className="section-subtitle">Admin Access Required</span>
            <h2 className="section-title" style={{ fontSize: '2rem', marginBottom: 'var(--space-xl)' }}>Shop Owner Panel</h2>

            <form onSubmit={handleLogin}>
              <div className="form-group" style={{ textAlign: 'left' }}>
                <label className="form-label" htmlFor="admin-password">Dashboard Password</label>
                <input
                  type="password"
                  id="admin-password"
                  className="form-input"
                  placeholder="Enter admin password (admin123)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoFocus
                />
                {loginError && <p style={{ color: 'var(--clr-danger)', fontSize: '0.85rem', marginTop: 'var(--space-sm)' }}>{loginError}</p>}
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Access Dashboard
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard" id="dashboard-page">
      <div className="dashboard__bg-glow"></div>

      <div className="container">
        {/* Header */}
        <div className="dashboard__header animate-fade-in-up">
          <div>
            <span className="section-subtitle">Shop Owner Panel</span>
            <h1 className="section-title">Order Dashboard</h1>
          </div>
          <div className="dashboard__header-actions">
            <button className="btn btn-outline btn-sm" onClick={loadOrders} id="btn-refresh">
              <FiRefreshCw /> Refresh
            </button>
            <button className="btn btn-primary btn-sm" onClick={handleExportCSV} id="btn-export-csv">
              <FiDownload /> Export to CSV
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="dashboard__stats animate-fade-in-up delay-1">
          <div className="dashboard__stat-card">
            <div className="dashboard__stat-icon" style={{ background: 'rgba(200, 149, 108, 0.12)', color: 'var(--clr-primary)' }}>
              <FiInbox />
            </div>
            <div>
              <span className="dashboard__stat-number">{statCounts.total}</span>
              <span className="dashboard__stat-label">Total Orders</span>
            </div>
          </div>
          <div className="dashboard__stat-card">
            <div className="dashboard__stat-icon" style={{ background: statusColors['Pending'].bg, color: statusColors['Pending'].color }}>
              <FiClock />
            </div>
            <div>
              <span className="dashboard__stat-number">{statCounts.pending}</span>
              <span className="dashboard__stat-label">Pending</span>
            </div>
          </div>
          <div className="dashboard__stat-card">
            <div className="dashboard__stat-icon" style={{ background: statusColors['In Progress'].bg, color: statusColors['In Progress'].color }}>
              <FiRefreshCw />
            </div>
            <div>
              <span className="dashboard__stat-number">{statCounts.inProgress}</span>
              <span className="dashboard__stat-label">In Progress</span>
            </div>
          </div>
          <div className="dashboard__stat-card">
            <div className="dashboard__stat-icon" style={{ background: statusColors['Completed'].bg, color: statusColors['Completed'].color }}>
              <FiCheckCircle />
            </div>
            <div>
              <span className="dashboard__stat-number">{statCounts.completed}</span>
              <span className="dashboard__stat-label">Completed</span>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="dashboard__toolbar animate-fade-in-up delay-2">
          <div className="dashboard__search">
            <FiSearch className="dashboard__search-icon" />
            <input
              type="text"
              className="form-input dashboard__search-input"
              placeholder="Search by name, email, order ID, or design type..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              id="dashboard-search"
            />
          </div>
          <div className="dashboard__filter">
            <FiFilter className="dashboard__filter-icon" />
            <select
              className="form-select dashboard__filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              id="dashboard-status-filter"
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Orders Table */}
        {filteredOrders.length > 0 ? (
          <div className="dashboard__table-wrap glass-card animate-fade-in-up delay-3">
            <table className="dashboard__table" id="orders-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Design Type</th>
                  <th>Fabric</th>
                  <th>Budget</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="dashboard__table-row">
                    <td className="dashboard__order-id">{order.id}</td>
                    <td>
                      <div className="dashboard__customer">
                        <span className="dashboard__customer-name">{order.customerName}</span>
                        <span className="dashboard__customer-email">{order.email}</span>
                      </div>
                    </td>
                    <td>{order.designType || '—'}</td>
                    <td>{order.fabric || '—'}</td>
                    <td>{order.budget || '—'}</td>
                    <td>
                      <select
                        className="dashboard__status-badge"
                        style={{
                          background: statusColors[order.status]?.bg || statusColors['Pending'].bg,
                          color: statusColors[order.status]?.color || statusColors['Pending'].color,
                          borderColor: statusColors[order.status]?.color || statusColors['Pending'].color,
                        }}
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      >
                        <option value="Pending">⏳ Pending</option>
                        <option value="In Progress">🔄 In Progress</option>
                        <option value="Completed">✅ Completed</option>
                        <option value="Cancelled">❌ Cancelled</option>
                      </select>
                    </td>
                    <td className="dashboard__date">{formatDate(order.createdAt)}</td>
                    <td>
                      <div className="dashboard__actions">
                        <button
                          className="dashboard__action-btn dashboard__action-btn--view"
                          onClick={() => setSelectedOrder(order)}
                          title="View Details"
                        >
                          <FiEye />
                        </button>
                        <button
                          className="dashboard__action-btn dashboard__action-btn--delete"
                          onClick={() => handleDelete(order.id)}
                          title="Delete Order"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="dashboard__empty glass-card animate-fade-in-up delay-3">
            <div className="dashboard__empty-icon">📭</div>
            <h3>No Orders Found</h3>
            <p>
              {orders.length === 0
                ? 'No design requests yet. Orders will appear here when customers submit requests.'
                : 'No orders match your current filters.'}
            </p>
          </div>
        )}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="dashboard__modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="dashboard__modal glass-card animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <div className="dashboard__modal-header">
              <h2>Order Details</h2>
              <button className="dashboard__modal-close" onClick={() => setSelectedOrder(null)} id="modal-close">
                <FiX />
              </button>
            </div>
            <div className="dashboard__modal-body">
              <div className="dashboard__modal-grid">
                <div className="dashboard__modal-field">
                  <span className="dashboard__modal-label">Order ID</span>
                  <span className="dashboard__modal-value">{selectedOrder.id}</span>
                </div>
                <div className="dashboard__modal-field">
                  <span className="dashboard__modal-label">Status</span>
                  <span
                    className="dashboard__modal-status"
                    style={{
                      background: statusColors[selectedOrder.status]?.bg,
                      color: statusColors[selectedOrder.status]?.color,
                    }}
                  >
                    {selectedOrder.status}
                  </span>
                </div>
                <div className="dashboard__modal-field">
                  <span className="dashboard__modal-label">Customer Name</span>
                  <span className="dashboard__modal-value">{selectedOrder.customerName}</span>
                </div>
                <div className="dashboard__modal-field">
                  <span className="dashboard__modal-label">Email</span>
                  <span className="dashboard__modal-value">{selectedOrder.email}</span>
                </div>
                <div className="dashboard__modal-field">
                  <span className="dashboard__modal-label">Phone</span>
                  <span className="dashboard__modal-value">{selectedOrder.phone}</span>
                </div>
                <div className="dashboard__modal-field">
                  <span className="dashboard__modal-label">Design Type</span>
                  <span className="dashboard__modal-value">{selectedOrder.designType || '—'}</span>
                </div>
                <div className="dashboard__modal-field">
                  <span className="dashboard__modal-label">Fabric</span>
                  <span className="dashboard__modal-value">{selectedOrder.fabric || '—'}</span>
                </div>
                <div className="dashboard__modal-field">
                  <span className="dashboard__modal-label">Color Preference</span>
                  <span className="dashboard__modal-value">{selectedOrder.colorPreference || '—'}</span>
                </div>
                <div className="dashboard__modal-field">
                  <span className="dashboard__modal-label">Size</span>
                  <span className="dashboard__modal-value">{selectedOrder.size || '—'}</span>
                </div>
                <div className="dashboard__modal-field">
                  <span className="dashboard__modal-label">Budget</span>
                  <span className="dashboard__modal-value">{selectedOrder.budget || '—'}</span>
                </div>
                <div className="dashboard__modal-field">
                  <span className="dashboard__modal-label">Reference Style</span>
                  <span className="dashboard__modal-value">{selectedOrder.referenceStyle || '—'}</span>
                </div>
                <div className="dashboard__modal-field">
                  <span className="dashboard__modal-label">Urgency</span>
                  <span className="dashboard__modal-value">{selectedOrder.urgency || 'Normal'}</span>
                </div>
                <div className="dashboard__modal-field">
                  <span className="dashboard__modal-label">Deadline</span>
                  <span className="dashboard__modal-value">{selectedOrder.deadline || '—'}</span>
                </div>
                <div className="dashboard__modal-field">
                  <span className="dashboard__modal-label">Created</span>
                  <span className="dashboard__modal-value">{formatDate(selectedOrder.createdAt)}</span>
                </div>
              </div>
              <div className="dashboard__modal-field dashboard__modal-field--full">
                <span className="dashboard__modal-label">Design Description</span>
                <p className="dashboard__modal-desc">{selectedOrder.description || 'No description provided.'}</p>
              </div>
              {selectedOrder.measurements && (
                <div className="dashboard__modal-field dashboard__modal-field--full">
                  <span className="dashboard__modal-label">Measurements</span>
                  <p className="dashboard__modal-desc">{selectedOrder.measurements}</p>
                </div>
              )}
            </div>
            <div className="dashboard__modal-footer">
              <button
                className="btn btn-outline btn-sm"
                onClick={() => handleDelete(selectedOrder.id)}
              >
                <FiTrash2 /> Delete Order
              </button>
              <select
                className="dashboard__status-badge dashboard__status-badge--modal"
                style={{
                  background: statusColors[selectedOrder.status]?.bg || statusColors['Pending'].bg,
                  color: statusColors[selectedOrder.status]?.color || statusColors['Pending'].color,
                  borderColor: statusColors[selectedOrder.status]?.color || statusColors['Pending'].color,
                }}
                value={selectedOrder.status}
                onChange={(e) => {
                  handleStatusChange(selectedOrder.id, e.target.value);
                  setSelectedOrder({ ...selectedOrder, status: e.target.value });
                }}
              >
                <option value="Pending">⏳ Pending</option>
                <option value="In Progress">🔄 In Progress</option>
                <option value="Completed">✅ Completed</option>
                <option value="Cancelled">❌ Cancelled</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;

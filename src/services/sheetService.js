// ===== Google Sheets Integration via SheetDB API =====
// We use SheetDB (free tier) as a bridge to Google Sheets
// Alternatively, you can use Google Apps Script web app

const SHEET_API_URL = 'https://sheetdb.io/api/v1/your_api_id'; // Replace with your SheetDB API URL

// For demo purposes, we'll use localStorage as fallback
const LOCAL_STORAGE_KEY = 'elite_couture_orders';

// Get all orders from storage
export const getOrders = () => {
  try {
    const data = localStorage.getItem(LOCAL_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

// Save a new order
export const saveOrder = async (orderData) => {
  try {
    // Try to send to Google Sheets via SheetDB
    if (SHEET_API_URL !== 'https://sheetdb.io/api/v1/your_api_id') {
      await fetch(SHEET_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ data: orderData }),
      });
    }
  } catch (error) {
    console.log('Sheet API not configured, using local storage:', error.message);
  }

  // Always save locally as backup
  const orders = getOrders();
  const newOrder = {
    ...orderData,
    id: `ORD-${Date.now().toString(36).toUpperCase()}`,
    status: 'Pending',
    createdAt: new Date().toISOString(),
  };
  orders.unshift(newOrder);
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(orders));
  return newOrder;
};

// Update order status
export const updateOrderStatus = (orderId, status) => {
  const orders = getOrders();
  const updated = orders.map(o =>
    o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString() } : o
  );
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
  return updated;
};

// Delete an order
export const deleteOrder = (orderId) => {
  const orders = getOrders();
  const filtered = orders.filter(o => o.id !== orderId);
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(filtered));
  return filtered;
};

// Export orders as CSV for Google Sheets import
export const exportToCSV = () => {
  const orders = getOrders();
  if (orders.length === 0) return '';

  const headers = [
    'Order ID', 'Customer Name', 'Email', 'Phone', 'Design Type',
    'Fabric', 'Color Preference', 'Size', 'Budget', 'Deadline',
    'Description', 'Reference Style', 'Status', 'Created At'
  ];

  const rows = orders.map(o => [
    o.id, o.customerName, o.email, o.phone, o.designType,
    o.fabric, o.colorPreference, o.size, o.budget, o.deadline,
    `"${(o.description || '').replace(/"/g, '""')}"`,
    o.referenceStyle, o.status, o.createdAt
  ]);

  return [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
};

// Download CSV file
export const downloadCSV = () => {
  const csv = exportToCSV();
  if (!csv) return;

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `elite_couture_orders_${new Date().toISOString().split('T')[0]}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
};

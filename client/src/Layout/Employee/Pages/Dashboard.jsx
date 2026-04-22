import GroupIcon from "@mui/icons-material/Group";
import BadgeIcon from "@mui/icons-material/Badge";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import { Box, Container, Paper } from "@mui/material";
import React from "react";
import PageBanner from "../Components/PageBanner";
import { useContext } from "react";
import { useEffect } from "react";
import { Employee } from "../Context/EmployeeContext";

const MetricCard = ({ title, value, icon, growth, color = "#1976d2" }) => (
  <div
    style={{
      backgroundColor: "white",
      borderRadius: "8px",
      padding: "24px",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      height: "100%",
      border: "1px solid #e0e0e0",
    }}
  >
    <div
      style={{ display: "flex", alignItems: "center", marginBottom: "16px" }}
    >
      <div
        style={{
          backgroundColor: color,
          width: "56px",
          height: "56px",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginRight: "16px",
          color: "white",
          fontSize: "24px",
        }}
      >
        {icon}
      </div>
      <div>
        <div
          style={{
            fontSize: "2rem",
            fontWeight: "bold",
            color: "#333",
            marginBottom: "4px",
          }}
        >
          {typeof value === "number" && value > 1000
            ? `${(value / 1000).toFixed(1)}k`
            : value}
        </div>
        <div
          style={{
            color: "#666",
            fontSize: "14px",
            fontWeight: "500",
          }}
        >
          {title}
        </div>
      </div>
    </div>
    {growth && (
      <div style={{ display: "flex", alignItems: "center", marginTop: "8px" }}>
        <span style={{ color: "#4caf50", marginRight: "4px" }}>↗</span>
        <span
          style={{
            fontSize: "14px",
            color: "#4caf50",
            fontWeight: "500",
          }}
        >
          +{growth}% from last month
        </span>
      </div>
    )}
  </div>
);

const StatusChip = ({ status }) => {
  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "completed":
        return { bg: "#e8f5e8", color: "#2e7d32", border: "#4caf50" };
      case "processing":
        return { bg: "#fff3e0", color: "#f57c00", border: "#ff9800" };
      case "shipped":
        return { bg: "#e3f2fd", color: "#1565c0", border: "#2196f3" };
      case "cancelled":
        return { bg: "#ffebee", color: "#c62828", border: "#f44336" };
      default:
        return { bg: "#f5f5f5", color: "#666", border: "#ccc" };
    }
  };

  const colors = getStatusColor(status);

  return (
    <span
      style={{
        padding: "4px 12px",
        borderRadius: "16px",
        fontSize: "12px",
        fontWeight: "500",
        backgroundColor: colors.bg,
        color: colors.color,
        border: `1px solid ${colors.border}`,
        display: "inline-block",
      }}
    >
      {status}
    </span>
  );
};

const Avatar = ({ name }) => {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("");
  return (
    <div
      style={{
        width: "32px",
        height: "32px",
        borderRadius: "50%",
        backgroundColor: "#1976d2",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "12px",
        fontWeight: "bold",
        marginRight: "12px",
      }}
    >
      {initials}
    </div>
  );
};

export default function Dashboard() {
  const { getDashboardStats, dashboardData } = useContext(Employee);
  useEffect(() => {
    getDashboardStats();
  }, []);
  // console.log(dashboardData);
  return (
    <div>
      <Box sx={{ minHeight: "91vh" }}>
        <Box sx={{ backgroundColor: "white", py: 3 }}>
          <Container maxWidth="xl">
            <PageBanner
              firstTitle={"Home"}
              secondTitle={"Dashboard"}
              secondTitleLink={"/admin/"}
            />
          </Container>
        </Box>
        <Box sx={{ py: 3 }}>
          <Container maxWidth="xl">
            <div style={{ minHeight: "91vh", backgroundColor: "#f5f5f5" }}>
              <div style={{ padding: "0px 0" }}>
                <div
                  style={
                    {
                      // maxWidth: "1200px",
                      // margin: "0 auto",
                      // padding: "0 16px",
                    }
                  }
                >
                  {/* Metrics Cards */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(250px, 1fr))",
                      gap: "24px",
                      marginBottom: "32px",
                    }}
                  >
                    <MetricCard
                      title="Total Customers"
                      value={dashboardData.totalCustomers}
                      icon={<GroupIcon />}
                      // growth={dashboardData.customerGrowth}
                      color="#1976d2"
                    />
                    <MetricCard
                      title="Total Employees"
                      value={dashboardData.totalEmployees}
                      icon={<BadgeIcon />}
                      // growth={dashboardData.employeeGrowth}
                      color="#9c27b0"
                    />
                    <MetricCard
                      title="Total Orders"
                      value={dashboardData.totalOrders}
                      icon={<ShoppingCartIcon />}
                      // growth={dashboardData.orderGrowth}
                      color="#2196f3"
                    />
                    <MetricCard
                      title="Total Revenue"
                      value={`${dashboardData.totalRevenue.toLocaleString()}`}
                      icon={<CurrencyRupeeIcon />}
                      // growth={dashboardData.revenueGrowth}
                      color="#4caf50"
                    />
                  </div>

                  {/* Recent Orders */}
                  <div
                    style={{
                      backgroundColor: "white",
                      borderRadius: "8px",
                      padding: "24px",
                      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                      border: "1px solid #e0e0e0",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        marginBottom: "24px",
                      }}
                    >
                      <h2
                        style={{
                          margin: 0,
                          fontSize: "20px",
                          fontWeight: "bold",
                          color: "#333",
                        }}
                      >
                        Recent Orders
                      </h2>
                    </div>

                    <div style={{ overflowX: "auto" }}>
                      <table
                        style={{
                          width: "100%",
                          borderCollapse: "collapse",
                          fontSize: "14px",
                        }}
                      >
                        <thead>
                          <tr style={{ borderBottom: "2px solid #e0e0e0" }}>
                            <th
                              style={{
                                padding: "12px",
                                textAlign: "left",
                                fontWeight: "bold",
                                color: "#333",
                              }}
                            >
                              Date
                            </th>
                            <th
                              style={{
                                padding: "12px",
                                textAlign: "left",
                                fontWeight: "bold",
                                color: "#333",
                              }}
                            >
                              Order ID
                            </th>
                            <th
                              style={{
                                padding: "12px",
                                textAlign: "left",
                                fontWeight: "bold",
                                color: "#333",
                              }}
                            >
                              Customer
                            </th>
                            <th
                              style={{
                                padding: "12px",
                                textAlign: "left",
                                fontWeight: "bold",
                                color: "#333",
                              }}
                            >
                              Items
                            </th>
                            <th
                              style={{
                                padding: "12px",
                                textAlign: "left",
                                fontWeight: "bold",
                                color: "#333",
                              }}
                            >
                              Amount
                            </th>
                            <th
                              style={{
                                padding: "12px",
                                textAlign: "left",
                                fontWeight: "bold",
                                color: "#333",
                              }}
                            >
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {dashboardData?.recentOrders?.map((order, index) => (
                            <tr
                              key={order?.id}
                              style={{
                                borderBottom: "1px solid #f0f0f0",
                                backgroundColor:
                                  index % 2 === 0 ? "#fafafa" : "white",
                              }}
                            >
                              <td style={{ padding: "12px", color: "#666" }}>
                                {new Date(order?.date).toLocaleDateString()}
                              </td>
                              <td style={{ padding: "12px" }}>
                                <span
                                  style={{ fontWeight: "500", color: "#333" }}
                                >
                                  {order?.id}
                                </span>
                              </td>
                              <td style={{ padding: "12px" }}>
                                <div
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                  }}
                                >
                                  <Avatar name={order?.customer} />
                                  <span style={{ color: "#333" }}>
                                    {order?.customer}
                                  </span>
                                </div>
                              </td>
                              <td style={{ padding: "12px", color: "#666" }}>
                                {order?.items} items
                              </td>
                              <td style={{ padding: "12px" }}>
                                <span
                                  style={{ fontWeight: "500", color: "#333" }}
                                >
                                  ₹{order?.amount}
                                </span>
                              </td>
                              <td style={{ padding: "12px" }}>
                                <StatusChip status={order?.status} />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </Box>
      </Box>
    </div>
  );
}

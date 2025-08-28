import React from "react";

interface ComplexDashboardLayoutProps {
  children: React.ReactNode;
  users?: React.ReactNode;
  revenue?: React.ReactNode;
  notification?: React.ReactNode;
  login?: React.ReactNode;
}

const ComplexDashboardLayout = ({
  children,
  users,
  revenue,
  notification,
  login,
}: ComplexDashboardLayoutProps) => {
  const isLoggedIn = true;

  return isLoggedIn ? (
    <div>
      <div>{children}</div>
      <div style={{ display: "flex" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div>{users}</div>
          <div>{revenue}</div>
        </div>
        <div style={{ flex: 1, display: "flex" }}>{notification}</div>
      </div>
    </div>
  ) : (
    login
  );
};

export default ComplexDashboardLayout;

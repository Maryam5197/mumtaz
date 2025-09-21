import React from "react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "Trebuchet MS, sans-serif",
          backgroundColor: "#fafafa",
          color: "#2c3e50",
        }}
      >
        <main style={{ padding: "50px" }}>{children}</main>

        <footer
          style={{
            backgroundColor: "#2c3e50",
            color: "#fff",
            textAlign: "center",
            padding: "20px",
            marginTop: "50px",
          }}
        >
          <p>© 2025 RoyalStay Hotels. All Rights Reserved.</p>
        </footer>
      </body>
    </html>
  );
}

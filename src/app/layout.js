
export const metadata = {
  title: {
    template: "%s | Technical Agency",
    default: "Technical Agency"
  }
}
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header style={{ backgroundColor: 'teal', color: 'white' }}>Header</header>
        {children}
        <footer style={{ backgroundColor: 'teal', color: 'white' }}>Footer</footer>
      </body>
    </html>
  );
}

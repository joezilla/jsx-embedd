export const metadata = {
  title: "Enterprise Multi-Agent Orchestration Platform",
  description: "Reference architecture for running autonomous AI agent workloads at enterprise scale",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}

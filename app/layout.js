export const metadata = {
  title: 'قوانين الآلات الحرارية - Thermodynamic Machines Laws',
  description: 'ملخص شامل لجميع قوانين الآلات الحرارية',
}

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body style={{ margin: 0, padding: 0, fontFamily: 'Arial, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}

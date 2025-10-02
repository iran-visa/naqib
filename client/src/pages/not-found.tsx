
function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-muted-foreground">404</h1>
        <h2 className="text-2xl font-semibold">صفحه یافت نشد</h2>
        <p className="text-muted-foreground">
          صفحه‌ای که به دنبال آن می‌گردید وجود ندارد.
        </p>
        <div className="space-x-4">
          <a 
            href="/" 
            className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
          >
            بازگشت به صفحه اصلی
          </a>
        </div>
      </div>
    </div>
  )
}

export default NotFound

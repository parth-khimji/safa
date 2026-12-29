export default function Toast({ message }) {
  if (!message) return null

  return (
    <div
      data-testid="toast"
      className="toast-enter pointer-events-none fixed inset-x-0 top-20 z-[70] flex justify-center px-4"
      role="status"
    >
      <p className="rounded-full bg-espresso px-4 py-2.5 text-sm font-medium text-alabaster shadow-lg">
        {message}
      </p>
    </div>
  )
}

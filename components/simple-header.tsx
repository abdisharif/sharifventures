import Link from "next/link"

export default function SimpleHeader() {
  return (
    <div className="w-full px-4 py-6">
      <div className="mx-auto max-w-2xl text-center">
        <Link href="/" className="text-sm font-medium text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors duration-200">
          sharif ventures
        </Link>
        <div className="text-xs text-zinc-400 mt-1 opacity-0 hover:opacity-100 transition-opacity duration-300">
          Navigate with the floating menu ↘
        </div>
      </div>
    </div>
  )
}
import { ArrowUpRight, Home } from 'lucide-react'
import Link from 'next/link'
import { loanPrograms, iconMap } from '@/app/data/loanPrograms'

export default function LoanPrograms() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
      <div className="text-center">
        <p className="font-mono text-xs uppercase tracking-[.25em] text-primary">
          Our Loan Programs
        </p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          Find the right mortgage for you
        </h2>
        <p className="mt-4 text-muted-foreground">
          Whether you're buying your first home or refinancing, we have a solution.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {loanPrograms.map((program) => {
          const Icon = iconMap[program.icon] ?? Home
          return (
            <Link
              key={program.slug}
              href={`/loan-programs/${program.slug}`}
              className="group rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="mb-3 rounded-lg bg-primary/10 p-2.5 w-fit text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Icon className="size-5" />
              </div>
              <h3 className="font-medium group-hover:text-primary transition-colors">
                {program.title}
              </h3>
              {program.accent && (
                <p className="mt-1 text-xs text-muted-foreground">{program.accent}</p>
              )}
              <span className="mt-3 inline-flex items-center text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                Learn more <ArrowUpRight className="ml-1 size-3" />
              </span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
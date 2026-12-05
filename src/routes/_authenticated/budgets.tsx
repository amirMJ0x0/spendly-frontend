import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/budgets')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_authenticated/budgets"!</div>
}

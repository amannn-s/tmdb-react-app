import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

const LoadingCard = () => {
  return (
    <Card className="overflow-hidden border border-white/8 bg-white/75 py-0 shadow-lg shadow-slate-950/5 dark:border-white/10 dark:bg-slate-900/75">
      <Skeleton className="aspect-[2/3] w-full rounded-none" />
      <CardHeader className="space-y-3">
        <Skeleton className="h-5 w-4/5" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
      </CardHeader>
      <CardContent className="flex items-center justify-between pb-6">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-16" />
      </CardContent>
    </Card>
  )
}

export default LoadingCard

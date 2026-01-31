import { Metadata } from "next"
import { createClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, TrendingUp, Clock, CheckCircle } from "lucide-react"
import { RecentLeads } from "@/components/admin/recent-leads"

export const metadata: Metadata = {
  title: "Dashboard | Nexus Admin",
}

export default async function AdminDashboard() {
  const supabase = await createClient()

  // Get lead stats
  const { count: totalLeads } = await supabase
    .from("leads")
    .select("*", { count: "exact", head: true })

  const { count: newLeads } = await supabase
    .from("leads")
    .select("*", { count: "exact", head: true })
    .eq("status", "new")

  const { count: contactedLeads } = await supabase
    .from("leads")
    .select("*", { count: "exact", head: true })
    .eq("status", "contacted")

  const { count: convertedLeads } = await supabase
    .from("leads")
    .select("*", { count: "exact", head: true })
    .eq("status", "converted")

  // Get recent leads
  const { data: recentLeads } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(5)

  const stats = [
    {
      title: "Total Leads",
      value: totalLeads || 0,
      icon: Users,
      description: "All time leads",
    },
    {
      title: "New Leads",
      value: newLeads || 0,
      icon: TrendingUp,
      description: "Awaiting contact",
    },
    {
      title: "Contacted",
      value: contactedLeads || 0,
      icon: Clock,
      description: "In progress",
    },
    {
      title: "Converted",
      value: convertedLeads || 0,
      icon: CheckCircle,
      description: "Successful conversions",
    },
  ]

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1
          className="text-3xl font-bold"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Dashboard
        </h1>
        <p className="mt-1 text-muted-foreground">
          Overview of your leads and conversions.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
                {stat.value}
              </div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-8">
        <h2 className="mb-4 text-xl font-semibold" style={{ fontFamily: 'var(--font-display)' }}>
          Recent Leads
        </h2>
        <RecentLeads leads={recentLeads || []} />
      </div>
    </div>
  )
}

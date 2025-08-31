interface PageHeaderProps {
  title: string
  description?: string
}

export function PageHeader({
  title,
  description
}: PageHeaderProps) {
  return (
    <div className="border-b bg-background px-8 py-4">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-foreground">{title}</h1>
        {description && (
          <p className="text-base text-muted-foreground">{description}</p>
        )}
      </div>
    </div>
  )
}
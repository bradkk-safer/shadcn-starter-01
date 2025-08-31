import { Calendar } from "lucide-react"

interface InjuryHeaderProps {
  name: string
  injuryDate: string
  injuryId: string
  claimNumber: string
  injuryDescription: string
  location: string
  office: string
}

export function InjuryHeader({
  name = "David Smith",
  injuryDate = "1/Jul/2026", 
  injuryId = "INJ-2025-001",
  claimNumber = "TRG45920",
  injuryDescription = "Sprained right wrist",
  location = "WA",
  office = "Head office"
}: Partial<InjuryHeaderProps>) {
  return (
    <div className="border-b bg-background px-8 py-4">
      <div className="space-y-1">
        {/* Row 1: Name, Date, ID, Claim */}
        <div className="flex items-center gap-4">
          <h1 className="text-3xl font-bold text-foreground">{name}</h1>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{injuryDate}</span>
          </div>
          <div className="text-base font-semibold text-foreground">{injuryId}</div>
          <div className="text-sm text-muted-foreground">(Claim #: {claimNumber})</div>
        </div>
        
        {/* Row 2: Description, Location, Office */}
        <div className="flex items-center gap-4">
          <div className="flex-1 text-base text-foreground">{injuryDescription}</div>
          <div className="text-base font-semibold text-foreground">{location}</div>
          <div className="text-sm text-muted-foreground">({office})</div>
        </div>
      </div>
    </div>
  )
}
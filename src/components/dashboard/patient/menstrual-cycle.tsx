'use client'

interface MenstrualCycleProps {
  currentDay: number
  cycleLength: number
  lastPeriod: string
  ovulation: string
  nextPeriod: string
}

export function MenstrualCycle({ 
  currentDay, 
  cycleLength, 
  lastPeriod, 
  ovulation, 
  nextPeriod 
}: MenstrualCycleProps) {
  const progressPercentage = (currentDay / cycleLength) * 100

  return (
    <div className="bg-card p-6 rounded-lg border border-border">
      <h2 className="text-xl font-semibold mb-4">Menstrual Cycle</h2>
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-2">
          <span>Current Cycle Progress</span>
          <span>Day {currentDay} of {cycleLength}</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-500" 
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4 text-center">
        <div className="p-3 bg-muted/50 rounded-lg">
          <div className="text-sm text-muted-foreground">Last Period</div>
          <div className="font-semibold">{lastPeriod}</div>
        </div>
        <div className="p-3 bg-muted/50 rounded-lg">
          <div className="text-sm text-muted-foreground">Ovulation</div>
          <div className="font-semibold">{ovulation}</div>
        </div>
        <div className="p-3 bg-muted/50 rounded-lg">
          <div className="text-sm text-muted-foreground">Next Period</div>
          <div className="font-semibold">{nextPeriod}</div>
        </div>
      </div>
    </div>
  )
}

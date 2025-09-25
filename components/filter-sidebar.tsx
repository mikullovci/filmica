import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

export function FilterSidebar() {
  return (
    <div className="w-full lg:w-64 space-y-6">
      <Card className="p-4 bg-card border-border">
        <h3 className="font-semibold text-card-foreground mb-4">SORT BY</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox id="best-match" defaultChecked />
            <Label htmlFor="best-match" className="text-sm">
              Best Match
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="newest" />
            <Label htmlFor="newest" className="text-sm">
              Newest
            </Label>
          </div>
        </div>
      </Card>

      <Card className="p-4 bg-card border-border">
        <h3 className="font-semibold text-card-foreground mb-4">ACTORS</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox id="voice-over" />
            <Label htmlFor="voice-over" className="text-sm">
              Voice Over
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="body-doubles" />
            <Label htmlFor="body-doubles" className="text-sm">
              Body Doubles
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="stuntmen" />
            <Label htmlFor="stuntmen" className="text-sm">
              Stuntmen
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="extras" />
            <Label htmlFor="extras" className="text-sm">
              Extras
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="presenters" />
            <Label htmlFor="presenters" className="text-sm">
              Presenters
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="singers" />
            <Label htmlFor="singers" className="text-sm">
              Singers
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="models" />
            <Label htmlFor="models" className="text-sm">
              Models
            </Label>
          </div>
        </div>
      </Card>

      <Card className="p-4 bg-card border-border">
        <h3 className="font-semibold text-card-foreground mb-4">SKILLS</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox id="acrobatics" />
            <Label htmlFor="acrobatics" className="text-sm">
              Acrobatics
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="archery" />
            <Label htmlFor="archery" className="text-sm">
              Archery
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="athletic" />
            <Label htmlFor="athletic" className="text-sm">
              Athletic
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="basketball" />
            <Label htmlFor="basketball" className="text-sm">
              Basketball
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="bodybuilder" />
            <Label htmlFor="bodybuilder" className="text-sm">
              Bodybuilder
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="boxing" />
            <Label htmlFor="boxing" className="text-sm">
              Boxing
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="combat" />
            <Label htmlFor="combat" className="text-sm">
              Combat
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="fencing" />
            <Label htmlFor="fencing" className="text-sm">
              Fencing
            </Label>
          </div>
        </div>
      </Card>
    </div>
  )
}

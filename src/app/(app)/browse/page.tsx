import { ProfileCard } from '@/components/profile-card';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { users } from '@/lib/data';
import { Filter, Search } from 'lucide-react';

export default function BrowsePage() {
  return (
    <div className="flex flex-col h-full">
      <header className="p-4 border-b sticky top-0 bg-background/80 backdrop-blur-sm z-10">
        <h1 className="text-2xl font-bold font-headline">Discover</h1>
        <p className="text-muted-foreground">
          Find your perfect match on uandinotai.com
        </p>

        <div className="mt-4 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search by interest (e.g., Hiking)"
              className="pl-10"
            />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Filter className="mr-2" />
                Filters
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-64 p-4">
              <DropdownMenuLabel>Filter Profiles</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <div className="space-y-4">
                <div>
                  <Label>Age Range</Label>
                  <Slider
                    defaultValue={[24, 40]}
                    max={65}
                    min={18}
                    step={1}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label>Distance (miles)</Label>
                  <Slider
                    defaultValue={[25]}
                    max={100}
                    step={5}
                    className="mt-2"
                  />
                </div>
                <DropdownMenuRadioGroup value="all">
                  <Label>Verified</Label>
                   <DropdownMenuRadioItem value="verified_only">Verified Only</DropdownMenuRadioItem>
                  <DropdownMenuRadioItem value="all">Show All</DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-6 overflow-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {users.map((user) => (
            <ProfileCard key={user.id} user={user} />
          ))}
        </div>
      </main>
    </div>
  );
}

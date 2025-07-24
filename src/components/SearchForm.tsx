import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { MapPin, CalendarIcon, Search, Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { format, differenceInDays } from "date-fns";
import { countries } from "@/data/mockCountries";
import type { DateRange } from "react-day-picker";

interface SearchFormProps {
  onSearch: (destination: string, duration: string) => void;
  isAuthenticated: boolean;
}

export const SearchForm = ({ onSearch, isAuthenticated }: SearchFormProps) => {
  const [destination, setDestination] = useState("");
  const [openDestination, setOpenDestination] = useState(false);
  const [dateRange, setDateRange] = useState<DateRange>({ from: undefined, to: undefined });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (destination && dateRange.from && dateRange.to) {
      const days = differenceInDays(dateRange.to, dateRange.from);
      onSearch(destination, `${days} days`);
    }
  };

  const filteredCountries = countries.filter(country =>
    country.toLowerCase().includes(destination.toLowerCase())
  );

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">
      <div className="relative">
        <Popover open={openDestination} onOpenChange={setOpenDestination}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={openDestination}
              className="w-full justify-between pl-10 bg-glass-bg backdrop-blur-sm border-glass-border text-white hover:bg-glass-bg/80"
            >
              <MapPin className="absolute left-3 h-5 w-5 text-muted-foreground" />
              {destination || "Where do you want to go?"}
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-full p-0">
            <Command>
              <CommandInput 
                placeholder="Search countries..." 
                value={destination}
                onValueChange={setDestination}
              />
              <CommandList>
                <CommandEmpty>No country found.</CommandEmpty>
                <CommandGroup>
                  {filteredCountries.map((country) => (
                    <CommandItem
                      key={country}
                      value={country}
                      onSelect={(currentValue) => {
                        setDestination(currentValue);
                        setOpenDestination(false);
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          destination === country ? "opacity-100" : "opacity-0"
                        )}
                      />
                      {country}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </div>
      
      <div className="relative">
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="w-full justify-start pl-10 bg-glass-bg backdrop-blur-sm border-glass-border text-white hover:bg-glass-bg/80"
            >
              <CalendarIcon className="absolute left-3 h-5 w-5 text-muted-foreground" />
              {dateRange.from ? (
                dateRange.to ? (
                  <>
                    {format(dateRange.from, "LLL dd, y")} - {format(dateRange.to, "LLL dd, y")}
                  </>
                ) : (
                  format(dateRange.from, "LLL dd, y")
                )
              ) : (
                <span>Pick travel dates</span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              initialFocus
              mode="range"
              defaultMonth={dateRange.from}
              selected={dateRange}
              onSelect={setDateRange}
              numberOfMonths={2}
              className="pointer-events-auto"
            />
          </PopoverContent>
        </Popover>
      </div>

      <Button 
        type="submit" 
        className="w-full bg-adventure-gradient text-white font-semibold py-3 hover:opacity-90 transition-opacity"
        disabled={!isAuthenticated || !destination || !dateRange.from || !dateRange.to}
      >
        <Search className="w-5 h-5 mr-2" />
        Search AI-Curated Trips
      </Button>
      
      {!isAuthenticated && (
        <p className="text-center text-sm text-gray-300 mt-2">
          Please login to access personalized trip planning
        </p>
      )}
    </form>
  );
};
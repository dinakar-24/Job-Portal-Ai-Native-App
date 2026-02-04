import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, X, ChevronDown, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { skills as allSkills } from '@/data/mockJobs';
import { JobFilter } from '@/types/job';
import { cn } from '@/lib/utils';

interface JobFiltersProps {
  filters: JobFilter;
  onFilterChange: (filters: JobFilter) => void;
  className?: string;
}

const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Freelance', 'Internship'];
const experienceLevels = ['Entry', 'Mid', 'Senior', 'Lead', 'Executive'];

export function JobFilters({ filters, onFilterChange, className }: JobFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<string[]>(['type', 'location']);

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section) ? prev.filter((s) => s !== section) : [...prev, section]
    );
  };

  const updateFilter = <K extends keyof JobFilter>(key: K, value: JobFilter[K]) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const toggleArrayFilter = (key: 'type' | 'experienceLevel' | 'skills', value: string) => {
    const current = filters[key];
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    updateFilter(key, updated);
  };

  const clearFilters = () => {
    onFilterChange({
      search: '',
      location: '',
      type: [],
      experienceLevel: [],
      skills: [],
      isRemote: null,
      salaryMin: null,
      salaryMax: null,
    });
  };

  const activeFilterCount =
    filters.type.length +
    filters.experienceLevel.length +
    filters.skills.length +
    (filters.isRemote !== null ? 1 : 0) +
    (filters.salaryMin !== null ? 1 : 0);

  const FilterSection = ({
    title,
    id,
    children,
  }: {
    title: string;
    id: string;
    children: React.ReactNode;
  }) => (
    <div className="border-b border-border pb-4">
      <button
        onClick={() => toggleSection(id)}
        className="flex items-center justify-between w-full py-2 text-sm font-medium text-foreground"
      >
        {title}
        <ChevronDown
          className={cn(
            "w-4 h-4 text-muted-foreground transition-transform",
            expandedSections.includes(id) && "rotate-180"
          )}
        />
      </button>
      <AnimatePresence>
        {expandedSections.includes(id) && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pt-2">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  const filtersContent = (
    <div className="space-y-4">
      {/* Location */}
      <FilterSection title="Location" id="location">
        <div className="relative mb-4">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="City or region"
            value={filters.location}
            onChange={(e) => updateFilter('location', e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="remote"
            checked={filters.isRemote === true}
            onCheckedChange={(checked) =>
              updateFilter('isRemote', checked ? true : null)
            }
          />
          <label htmlFor="remote" className="text-sm text-foreground cursor-pointer">
            Remote only
          </label>
        </div>
      </FilterSection>

      {/* Job Type */}
      <FilterSection title="Job Type" id="type">
        <div className="space-y-2">
          {jobTypes.map((type) => (
            <div key={type} className="flex items-center space-x-2">
              <Checkbox
                id={`type-${type}`}
                checked={filters.type.includes(type)}
                onCheckedChange={() => toggleArrayFilter('type', type)}
              />
              <label htmlFor={`type-${type}`} className="text-sm text-foreground cursor-pointer">
                {type}
              </label>
            </div>
          ))}
        </div>
      </FilterSection>

      {/* Experience Level */}
      <FilterSection title="Experience Level" id="experience">
        <div className="space-y-2">
          {experienceLevels.map((level) => (
            <div key={level} className="flex items-center space-x-2">
              <Checkbox
                id={`exp-${level}`}
                checked={filters.experienceLevel.includes(level)}
                onCheckedChange={() => toggleArrayFilter('experienceLevel', level)}
              />
              <label htmlFor={`exp-${level}`} className="text-sm text-foreground cursor-pointer">
                {level}
              </label>
            </div>
          ))}
        </div>
      </FilterSection>

      {/* Salary Range */}
      <FilterSection title="Salary Range" id="salary">
        <div className="space-y-4">
          <Slider
            defaultValue={[50000, 200000]}
            min={0}
            max={300000}
            step={10000}
            onValueChange={([min, max]) => {
              updateFilter('salaryMin', min);
              updateFilter('salaryMax', max);
            }}
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>${(filters.salaryMin || 0).toLocaleString()}</span>
            <span>${(filters.salaryMax || 300000).toLocaleString()}</span>
          </div>
        </div>
      </FilterSection>

      {/* Skills */}
      <FilterSection title="Skills" id="skills">
        <div className="flex flex-wrap gap-2">
          {allSkills.slice(0, 10).map((skill) => (
            <button
              key={skill}
              onClick={() => toggleArrayFilter('skills', skill)}
              className={cn(
                "px-3 py-1 text-sm rounded-full transition-colors",
                filters.skills.includes(skill)
                  ? "bg-coral text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-coral/20"
              )}
            >
              {skill}
            </button>
          ))}
        </div>
      </FilterSection>
    </div>
  );

  return (
    <>
      {/* Mobile Filter Button */}
      <div className="lg:hidden mb-4">
        <Button
          variant="outline"
          onClick={() => setIsOpen(true)}
          className="w-full justify-between"
        >
          <span className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filters
          </span>
          {activeFilterCount > 0 && (
            <Badge variant="default" className="ml-2">
              {activeFilterCount}
            </Badge>
          )}
        </Button>
      </div>

      {/* Mobile Filter Sheet */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-foreground/50 z-40 lg:hidden"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed inset-y-0 left-0 w-80 bg-card z-50 lg:hidden overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-foreground">Filters</h2>
                  <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                    <X className="w-5 h-5" />
                  </Button>
                </div>
                {filtersContent}
                <div className="mt-6 space-y-3">
                  <Button className="w-full" onClick={() => setIsOpen(false)}>
                    Apply Filters
                  </Button>
                  <Button variant="outline" className="w-full" onClick={clearFilters}>
                    Clear All
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Filters */}
      <div className={cn("hidden lg:block", className)}>
        <div className="bg-card rounded-2xl border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-foreground">Filters</h2>
            {activeFilterCount > 0 && (
              <button
                onClick={clearFilters}
                className="text-sm text-coral hover:underline"
              >
                Clear all
              </button>
            )}
          </div>
          {filtersContent}
        </div>
      </div>
    </>
  );
}

export type TabId = 'overview' | 'itinerary' | 'trackers';

export type PrepStatus = 'Todo' | 'Done';

export interface PrepItem {
  id: string;
  title: string;
  category: string;
  status: PrepStatus;
  notes: string;
  url: string;
}

export type BlockStatus = 'Planned' | 'Booked' | 'Done' | 'Skipped';

export interface ItineraryBlock {
  id: string;
  time: string;
  title: string;
  details: string;
  status: BlockStatus;
  note: string;
}

export interface DayPlan {
  dayNum: number;
  date: string;
  title: string;
  location: string;
  summary: string;
  blocks: ItineraryBlock[];
}

export type LinkStatus = 'Active' | 'Booked' | 'Planned' | 'Idea' | 'Reference' | 'Done';

export interface SavedLink {
  id: string;
  title: string;
  category: string;
  url: string;
  status: LinkStatus;
  notes: string;
}

export interface GroupBookingSummary {
  id: string;
  label: string;
  detail: string;
  status: string;
}

export interface TripState {
  activeTab: TabId;
  selectedDay: number;
  trackerFilter: string;
  trackerSearch: string;
  prepItems: PrepItem[];
  days: DayPlan[];
  links: SavedLink[];
  crew: string[];
  groupBookings: GroupBookingSummary[];
}

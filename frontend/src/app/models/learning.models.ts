export interface KidProfile {
  id: number;
  name: string;
  avatar: string;
  favorite_color: string;
  age: number;
  stars: number;
  smilies: number;
  created_at?: string;
}

export interface SubjectSummary {
  id: string;
  title: string;
  hindi_title: string;
  subtitle: string;
  icon: string;
  color: string;
  gradient: string;
  badge: string;
  item_count: number;
}

export interface LearningItem {
  id: string;
  label: string;
  word?: string;
  hindi?: string;
  english?: string;
  emoji: string;
  phonics?: string;
  fact?: string;
  action?: string;
  season?: string;
  sound?: string;
  count?: number;
  color: string;
  motion?: string;
  sfx?: string;
  speak: string;
}

export interface SubjectDetail extends SubjectSummary {
  items: LearningItem[];
}

export interface DayItem {
  id: string;
  label: string;
  hindi: string;
  emoji: string;
  color: string;
}

export interface Artwork {
  id: number;
  profile_id: number;
  kid_name: string;
  kid_avatar: string;
  title: string;
  subject: string;
  mode: string;
  image_data: string;
  created_at: string;
}

export interface AvatarOption {
  id: string;
  name: string;
  emoji: string;
  bg: string;
}

export const AVATAR_OPTIONS: AvatarOption[] = [
  { id: 'lion', name: 'Leo Lion', emoji: '🦁', bg: '#FFB703' },
  { id: 'panda', name: 'Pip Panda', emoji: '🐼', bg: '#4CC9F0' },
  { id: 'bunny', name: 'Bella Bunny', emoji: '🐰', bg: '#FF85A1' },
  { id: 'dino', name: 'Dino Rex', emoji: '🦕', bg: '#06D6A0' },
  { id: 'unicorn', name: 'Uni Sparkle', emoji: '🦄', bg: '#9B5DE5' },
];

export const CRAYON_COLORS: { name: string; hex: string }[] = [
  { name: 'Cherry Red', hex: '#FF3B5C' },
  { name: 'Crimson Apple', hex: '#E63946' },
  { name: 'Coral Melon', hex: '#FF6B6B' },
  { name: 'Juicy Orange', hex: '#FB5607' },
  { name: 'Tangerine', hex: '#FF9F1C' },
  { name: 'Golden Mango', hex: '#FFB703' },
  { name: 'Sunny Yellow', hex: '#FFD166' },
  { name: 'Lemon Pop', hex: '#FFEE32' },
  { name: 'Lime Leaf', hex: '#80ED99' },
  { name: 'Mint Green', hex: '#06D6A0' },
  { name: 'Forest Green', hex: '#2A9D8F' },
  { name: 'Jungle Green', hex: '#38B000' },
  { name: 'Ocean Teal', hex: '#00BBF9' },
  { name: 'Ice Blue', hex: '#4CC9F0' },
  { name: 'Sky Blue', hex: '#3A86FF' },
  { name: 'Royal Blue', hex: '#4361EE' },
  { name: 'Indigo Night', hex: '#3F37C9' },
  { name: 'Magic Purple', hex: '#9B5DE5' },
  { name: 'Grape Violet', hex: '#7209B7' },
  { name: 'Lavender', hex: '#C77DFF' },
  { name: 'Bubblegum Pink', hex: '#FF85A1' },
  { name: 'Hot Magenta', hex: '#FF006E' },
  { name: 'Peach Cream', hex: '#FFADAD' },
  { name: 'Teddy Brown', hex: '#A98467' },
  { name: 'Chocolate', hex: '#6F4E37' },
  { name: 'Silver Cloud', hex: '#CBD5E1' },
  { name: 'Midnight Black', hex: '#1E1B4B' },
  { name: 'Pure White', hex: '#FFFFFF' },
];

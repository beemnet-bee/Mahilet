
export type IconType = 'book' | 'tech' | 'mic' | 'lightbulb' | 'chat' | 'movie' | 'hike' | 'fitness' | 'heart' | 'newspaper' | 'podcast';

export interface Feature {
  icon: IconType;
  title: string;
  description: string;
  color: string;
}

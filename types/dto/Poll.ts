export interface Poll {
  id: number;
  title: string;
  multiChoice?: boolean;
  options: PollOption[];
}

export interface PollOption {
  id: number;
  text: string;
  votes: string[];
}

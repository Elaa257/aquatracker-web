export interface Poll {
  title: string;
  multiChoice?: boolean;
  options: PollOption[];
}

export interface PollOption {
  text: string;
  votes: string[];
}

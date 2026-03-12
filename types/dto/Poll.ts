export interface Poll {
  title: string;
  multiChoice?: boolean;
  options: PollOption[];
}

export interface PollOption {
    text: string;
    votedBy: string[];  // TODO: This should be changed out with a User list type
}
export interface StatsContent {
    title: string;
    statsItems: StatsItem[];
}

export interface StatsItem {
  readonly value: string;
  readonly label: string;
}

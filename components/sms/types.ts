export type Screen = "filters" | "list" | "conversation";

export type Filter = "all" | "known" | "unknown" | "unread" | "junk" | "deleted";

export type FilterCounts = Record<Filter, number>;

export interface Topics {
  id: number;
  title: string;
  creator_id: string | null;
  create_time: Date;
}

export interface Posts {
  id: number;
  content: string;
  poster_id: string | null;
  create_time: Date;
  topic_id: number;
}

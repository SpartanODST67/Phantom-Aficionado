export interface Topics {
  id: number;
  title: string;
  creator_id: number | null;
  create_time: Date;
}

export interface Posts {
  id: number;
  content: string;
  poster_id: number | null;
  create_time: Date;
  topic_id: number;
}

export interface Users {
  id: number;
  username: string;
  cognito_sub: string | null;
}

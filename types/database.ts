export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      LaunchAnApp: {
        Row: {
          id: string;
          created_at: string;
          number_input: number;
        };
        Insert: {
          id?: string;
          created_at?: string;
          number_input: number;
        };
        Update: {
          id?: string;
          created_at?: string;
          number_input?: number;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}

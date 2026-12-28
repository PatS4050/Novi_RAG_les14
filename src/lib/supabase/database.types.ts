export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      arts: {
        Row: {
          id: number
          naam: string
          type: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          id?: number
          naam: string
          type: string
          user_id?: string | null
        }
        Update: {
          id?: number
          naam?: string
          type?: string
          user_id?: string | null
        }
        Relationships: []
      }
      behandelingen: {
        Row: {
          duur: number
          id: number
          slug: string
          type: string
        }
        ComputedFields: never
        Insert: {
          duur: number
          id?: number
          slug: string
          type: string
        }
        Update: {
          duur?: number
          id?: number
          slug?: string
          type?: string
        }
        Relationships: []
      }
      beschikbaarheid: {
        Row: {
          arts_id: number
          datum: string
          eindtijd: string
          id: number
          starttijd: string
        }
        ComputedFields: never
        Insert: {
          arts_id: number
          datum: string
          eindtijd: string
          id?: number
          starttijd: string
        }
        Update: {
          arts_id?: number
          datum?: string
          eindtijd?: string
          id?: number
          starttijd?: string
        }
        Relationships: [
          {
            foreignKeyName: "beschikbaarheid_arts_id_fkey"
            columns: ["arts_id"]
            isOneToOne: false
            referencedRelation: "arts"
            referencedColumns: ["id"]
          },
        ]
      }
      chats: {
        Row: {
          id: string
          messages: Json | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id: string
          messages?: Json | null
          updated_at?: string
        }
        Update: {
          id?: string
          messages?: Json | null
          updated_at?: string
        }
        Relationships: []
      }
      chats_ai_bot: {
        Row: {
          id: string
          messages: Json | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id: string
          messages?: Json | null
          updated_at?: string
        }
        Update: {
          id?: string
          messages?: Json | null
          updated_at?: string
        }
        Relationships: []
      }
      client: {
        Row: {
          email: string
          id: number
          naam: string
          type: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          email: string
          id?: number
          naam: string
          type?: string | null
          user_id?: string | null
        }
        Update: {
          email?: string
          id?: number
          naam?: string
          type?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      ondersteuning: {
        Row: {
          id: number
          naam: string
          type: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          id?: number
          naam: string
          type: string
          user_id?: string | null
        }
        Update: {
          id?: number
          naam?: string
          type?: string
          user_id?: string | null
        }
        Relationships: []
      }
      reserveringen: {
        Row: {
          aangemaakt_op: string
          arts_id: number
          behandeling_id: number
          client_id: string | null
          datum: string
          eindtijd: string
          email: string
          id: number
          naam: string
          starttijd: string
        }
        ComputedFields: never
        Insert: {
          aangemaakt_op?: string
          arts_id: number
          behandeling_id: number
          client_id?: string | null
          datum: string
          eindtijd: string
          email: string
          id?: number
          naam: string
          starttijd: string
        }
        Update: {
          aangemaakt_op?: string
          arts_id?: number
          behandeling_id?: number
          client_id?: string | null
          datum?: string
          eindtijd?: string
          email?: string
          id?: number
          naam?: string
          starttijd?: string
        }
        Relationships: [
          {
            foreignKeyName: "reserveringen_arts_id_fkey"
            columns: ["arts_id"]
            isOneToOne: false
            referencedRelation: "arts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reserveringen_behandeling_id_fkey"
            columns: ["behandeling_id"]
            isOneToOne: false
            referencedRelation: "behandelingen"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reserveringen_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "client"
            referencedColumns: ["user_id"]
          },
        ]
      }
      vacature_chuncks: {
        Row: {
          created_at: string
          embedding: string | null
          id: string
          inhoud: string | null
          positie: number | null
          vacature_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          embedding?: string | null
          id?: string
          inhoud?: string | null
          positie?: number | null
          vacature_id?: string | null
        }
        Update: {
          created_at?: string
          embedding?: string | null
          id?: string
          inhoud?: string | null
          positie?: number | null
          vacature_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "vacature_chuncks_vacature_id_fkey"
            columns: ["vacature_id"]
            isOneToOne: false
            referencedRelation: "vacatures"
            referencedColumns: ["id"]
          },
        ]
      }
      vacatures: {
        Row: {
          bedrijf: string | null
          created_at: string
          embedding: string | null
          functietitel: string
          id: string
          niveau: string
          remote: boolean
          salaris_max: number | null
          salaris_min: number | null
          tekst: string
          vaardigheden: string[]
        }
        ComputedFields: never
        Insert: {
          bedrijf?: string | null
          created_at?: string
          embedding?: string | null
          functietitel: string
          id?: string
          niveau: string
          remote: boolean
          salaris_max?: number | null
          salaris_min?: number | null
          tekst: string
          vaardigheden?: string[]
        }
        Update: {
          bedrijf?: string | null
          created_at?: string
          embedding?: string | null
          functietitel?: string
          id?: string
          niveau?: string
          remote?: boolean
          salaris_max?: number | null
          salaris_min?: number | null
          tekst?: string
          vaardigheden?: string[]
        }
        Relationships: []
      }
      "vacatures-les13": {
        Row: {
          bedrijf: string | null
          created_at: string
          embedding: string | null
          functietitel: string
          id: string
          niveau: string
          remote: boolean
          salaris_max: number | null
          salaris_min: number | null
          tekst: string
          vaardigheden: string[]
        }
        ComputedFields: never
        Insert: {
          bedrijf?: string | null
          created_at?: string
          embedding?: string | null
          functietitel: string
          id?: string
          niveau: string
          remote?: boolean
          salaris_max?: number | null
          salaris_min?: number | null
          tekst: string
          vaardigheden?: string[]
        }
        Update: {
          bedrijf?: string | null
          created_at?: string
          embedding?: string | null
          functietitel?: string
          id?: string
          niveau?: string
          remote?: boolean
          salaris_max?: number | null
          salaris_min?: number | null
          tekst?: string
          vaardigheden?: string[]
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      beschikbare_tijden: {
        Args: {
          p_behandeling: string
          p_datum: string
          p_interval_minuten?: number
        }
        Returns: {
          starttijd: string
        }[]
      }
      boek_afspraak: {
        Args: {
          p_behandeling: string
          p_datum: string
          p_email: string
          p_naam: string
          p_starttijd: string
        }
        Returns: {
          aangemaakt_op: string
          arts_id: number
          behandeling_id: number
          client_id: string | null
          datum: string
          eindtijd: string
          email: string
          id: number
          naam: string
          starttijd: string
        }
        SetofOptions: {
          from: "*"
          to: "reserveringen"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      heeft_rol: { Args: { rol: string }; Returns: boolean }
      match_vacatures:
        | {
            Args: {
              functie_filter?: string
              match_count?: number
              match_threshold?: number
              niveau_filter?: string
              query_embedding: string
            }
            Returns: {
              bedrijf: string
              functietitel: string
              id: string
              niveau: string
              remote: boolean
              similarity: number
              vaardigheden: string[]
            }[]
          }
        | {
            Args: {
              filter_niveau?: string
              match_count: number
              match_threshold: number
              query_embedding: string
            }
            Returns: {
              bedrijf: string
              functietitel: string
              id: string
              niveau: string
              similarity: number
            }[]
          }
      match_vergelijkbare_vacatures: {
        Args: {
          match_count?: number
          match_threshold?: number
          vacature_id: string
        }
        Returns: {
          bedrijf: string
          functietitel: string
          id: string
          niveau: string
          remote: boolean
          similarity: number
          vaardigheden: string[]
        }[]
      }
      vergelijkbare_vacatures: {
        Args: { match_count?: number; vacature_id: string }
        Returns: {
          bedrijf: string
          functietitel: string
          id: string
          niveau: string
          similarity: number
        }[]
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const

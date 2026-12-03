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
      portfolio_stats: {
        Row: { id: number; total_visits: number; updated_at: string }
        Insert: { id?: number; total_visits?: number; updated_at?: string }
        Update: { id?: number; total_visits?: number; updated_at?: string }
        Relationships: []
      }
      admin_users: {
        Row: {
          created_at: string
          is_active: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          is_active?: boolean
          user_id: string
        }
        Update: {
          created_at?: string
          is_active?: boolean
          user_id?: string
        }
        Relationships: []
      }
      categories: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_published: boolean
          name: string
          slug: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_published?: boolean
          name: string
          slug: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_published?: boolean
          name?: string
          slug?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      contact_settings: {
        Row: {
          contact_intro: string | null
          created_at: string
          id: number
          is_published: boolean
          public_email: string | null
          sort_order: number
          updated_at: string
          whatsapp_number: string | null
        }
        ComputedFields: never
        Insert: {
          contact_intro?: string | null
          created_at?: string
          id?: number
          is_published?: boolean
          public_email?: string | null
          sort_order?: number
          updated_at?: string
          whatsapp_number?: string | null
        }
        Update: {
          contact_intro?: string | null
          created_at?: string
          id?: number
          is_published?: boolean
          public_email?: string | null
          sort_order?: number
          updated_at?: string
          whatsapp_number?: string | null
        }
        Relationships: []
      }
      education_experience: {
        Row: {
          created_at: string
          description: string | null
          end_date: string | null
          entry_type: string
          id: string
          is_current: boolean
          is_published: boolean
          location: string | null
          organization: string | null
          sort_order: number
          start_date: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          end_date?: string | null
          entry_type: string
          id?: string
          is_current?: boolean
          is_published?: boolean
          location?: string | null
          organization?: string | null
          sort_order?: number
          start_date?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          end_date?: string | null
          entry_type?: string
          id?: string
          is_current?: boolean
          is_published?: boolean
          location?: string | null
          organization?: string | null
          sort_order?: number
          start_date?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      profil: {
        Row: {
          about_text: string | null
          created_at: string
          cv_url: string | null
          display_name: string
          id: number
          is_published: boolean
          logo_url: string | null
          photo_alt: string | null
          photo_storage_path: string | null
          photo_url: string | null
          professional_title: string
          sort_order: number
          tagline: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          about_text?: string | null
          created_at?: string
          cv_url?: string | null
          display_name: string
          id?: number
          is_published?: boolean
          logo_url?: string | null
          photo_alt?: string | null
          photo_storage_path?: string | null
          photo_url?: string | null
          professional_title: string
          sort_order?: number
          tagline?: string | null
          updated_at?: string
        }
        Update: {
          about_text?: string | null
          created_at?: string
          cv_url?: string | null
          display_name?: string
          id?: number
          is_published?: boolean
          logo_url?: string | null
          photo_alt?: string | null
          photo_storage_path?: string | null
          photo_url?: string | null
          professional_title?: string
          sort_order?: number
          tagline?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      project_media: {
        Row: {
          alt_text: string
          bucket_id: string
          caption: string | null
          created_at: string
          id: string
          is_cover: boolean
          is_published: boolean
          media_type: string
          project_id: string
          sort_order: number
          storage_path: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          alt_text: string
          bucket_id?: string
          caption?: string | null
          created_at?: string
          id?: string
          is_cover?: boolean
          is_published?: boolean
          media_type: string
          project_id: string
          sort_order?: number
          storage_path: string
          updated_at?: string
        }
        Update: {
          alt_text?: string
          bucket_id?: string
          caption?: string | null
          created_at?: string
          id?: string
          is_cover?: boolean
          is_published?: boolean
          media_type?: string
          project_id?: string
          sort_order?: number
          storage_path?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_media_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          category_id: string
          created_at: string
          deliverables: string[]
          demo_url: string | null
          description: string | null
          id: string
          intention: string | null
          is_fictional: boolean
          is_published: boolean
          slug: string
          sort_order: number
          source_url: string | null
          summary: string | null
          technologies: string[]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          created_at?: string
          deliverables?: string[]
          demo_url?: string | null
          description?: string | null
          id?: string
          intention?: string | null
          is_fictional?: boolean
          is_published?: boolean
          slug: string
          sort_order?: number
          source_url?: string | null
          summary?: string | null
          technologies?: string[]
          title: string
          updated_at?: string
        }
        Update: {
          category_id?: string
          created_at?: string
          deliverables?: string[]
          demo_url?: string | null
          description?: string | null
          id?: string
          intention?: string | null
          is_fictional?: boolean
          is_published?: boolean
          slug?: string
          sort_order?: number
          source_url?: string | null
          summary?: string | null
          technologies?: string[]
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "projects_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      skills: {
        Row: {
          category_id: string | null
          created_at: string
          description: string | null
          icon_name: string | null
          id: string
          is_published: boolean
          level_description: string | null
          name: string
          sort_order: number
          tools: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category_id?: string | null
          created_at?: string
          description?: string | null
          icon_name?: string | null
          id?: string
          is_published?: boolean
          level_description?: string | null
          name: string
          sort_order?: number
          tools?: string[]
          updated_at?: string
        }
        Update: {
          category_id?: string | null
          created_at?: string
          description?: string | null
          icon_name?: string | null
          id?: string
          is_published?: boolean
          level_description?: string | null
          name?: string
          sort_order?: number
          tools?: string[]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "skills_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      social_links: {
        Row: {
          created_at: string
          id: string
          is_published: boolean
          label: string | null
          platform: string
          sort_order: number
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_published?: boolean
          label?: string | null
          platform: string
          sort_order?: number
          updated_at?: string
          url: string
        }
        Update: {
          created_at?: string
          id?: string
          is_published?: boolean
          label?: string | null
          platform?: string
          sort_order?: number
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      portfolio_is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      record_portfolio_visit: { Args: Record<PropertyKey, never>; Returns: undefined }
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


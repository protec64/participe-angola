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
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      checkout_consents: {
        Row: {
          accepted_at: string | null
          advertising: boolean
          analytics: boolean
          capability_hash: string
          created_at: string
          deleted_at: string | null
          id: string
          notice: string
          notice_version: string
          updated_at: string
          withdrawn_at: string | null
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          advertising?: boolean
          analytics?: boolean
          capability_hash: string
          created_at?: string
          deleted_at?: string | null
          id?: string
          notice: string
          notice_version?: string
          updated_at?: string
          withdrawn_at?: string | null
        }
        Update: {
          accepted_at?: string | null
          advertising?: boolean
          analytics?: boolean
          capability_hash?: string
          created_at?: string
          deleted_at?: string | null
          id?: string
          notice?: string
          notice_version?: string
          updated_at?: string
          withdrawn_at?: string | null
        }
        Relationships: []
      }
      checkout_products: {
        Row: {
          active: boolean
          created_at: string
          deleted_at: string | null
          description: string
          id: string
          image_url: string
          is_test: boolean
          legacy_id: number
          name: string
          price_cents: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          deleted_at?: string | null
          description?: string
          id?: string
          image_url?: string
          is_test?: boolean
          legacy_id: number
          name: string
          price_cents?: number | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          deleted_at?: string | null
          description?: string
          id?: string
          image_url?: string
          is_test?: boolean
          legacy_id?: number
          name?: string
          price_cents?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      checkout_settings: {
        Row: {
          checkout_color: string
          created_at: string
          deleted_at: string | null
          id: number
          logo_url: string
          manual_enabled: boolean
          pixel_id: string
          store_name: string
          updated_at: string
          whatsapp: string
          whatsapp_message: string
        }
        ComputedFields: never
        Insert: {
          checkout_color?: string
          created_at?: string
          deleted_at?: string | null
          id?: number
          logo_url?: string
          manual_enabled?: boolean
          pixel_id?: string
          store_name?: string
          updated_at?: string
          whatsapp?: string
          whatsapp_message?: string
        }
        Update: {
          checkout_color?: string
          created_at?: string
          deleted_at?: string | null
          id?: number
          logo_url?: string
          manual_enabled?: boolean
          pixel_id?: string
          store_name?: string
          updated_at?: string
          whatsapp?: string
          whatsapp_message?: string
        }
        Relationships: []
      }
      checkout_visits: {
        Row: {
          consent_id: string
          created_at: string
          deleted_at: string | null
          event_id: string
          id: string
          is_test: boolean
          kind: string
          updated_at: string
          visitor_id: string
        }
        ComputedFields: never
        Insert: {
          consent_id: string
          created_at?: string
          deleted_at?: string | null
          event_id: string
          id?: string
          is_test?: boolean
          kind: string
          updated_at?: string
          visitor_id: string
        }
        Update: {
          consent_id?: string
          created_at?: string
          deleted_at?: string | null
          event_id?: string
          id?: string
          is_test?: boolean
          kind?: string
          updated_at?: string
          visitor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "checkout_visits_consent_id_fkey"
            columns: ["consent_id"]
            isOneToOne: false
            referencedRelation: "checkout_consents"
            referencedColumns: ["id"]
          },
        ]
      }
      meta_events: {
        Row: {
          attempted_at: string | null
          created_at: string
          deleted_at: string | null
          event_id: string
          event_name: string
          event_time: string
          id: string
          last_error: string | null
          order_id: string
          sent_at: string | null
          state: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempted_at?: string | null
          created_at?: string
          deleted_at?: string | null
          event_id: string
          event_name: string
          event_time?: string
          id?: string
          last_error?: string | null
          order_id: string
          sent_at?: string | null
          state?: string
          updated_at?: string
        }
        Update: {
          attempted_at?: string | null
          created_at?: string
          deleted_at?: string | null
          event_id?: string
          event_name?: string
          event_time?: string
          id?: string
          last_error?: string | null
          order_id?: string
          sent_at?: string | null
          state?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "meta_events_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      meta_visit_events: {
        Row: {
          attempted_at: string | null
          client_ip: string | null
          client_user_agent: string
          consent_id: string
          created_at: string
          deleted_at: string | null
          event_id: string
          event_name: string
          event_time: string
          fbc: string | null
          fbp: string | null
          id: string
          is_test: boolean
          last_error: string | null
          product_id: string
          sent_at: string | null
          source_url: string
          state: string
          updated_at: string
          visitor_id: string
        }
        ComputedFields: never
        Insert: {
          attempted_at?: string | null
          client_ip?: string | null
          client_user_agent: string
          consent_id: string
          created_at?: string
          deleted_at?: string | null
          event_id: string
          event_name: string
          event_time?: string
          fbc?: string | null
          fbp?: string | null
          id?: string
          is_test?: boolean
          last_error?: string | null
          product_id: string
          sent_at?: string | null
          source_url: string
          state?: string
          updated_at?: string
          visitor_id: string
        }
        Update: {
          attempted_at?: string | null
          client_ip?: string | null
          client_user_agent?: string
          consent_id?: string
          created_at?: string
          deleted_at?: string | null
          event_id?: string
          event_name?: string
          event_time?: string
          fbc?: string | null
          fbp?: string | null
          id?: string
          is_test?: boolean
          last_error?: string | null
          product_id?: string
          sent_at?: string | null
          source_url?: string
          state?: string
          updated_at?: string
          visitor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "meta_visit_events_consent_id_fkey"
            columns: ["consent_id"]
            isOneToOne: false
            referencedRelation: "checkout_consents"
            referencedColumns: ["id"]
          },
        ]
      }
      order_contacts: {
        Row: {
          created_at: string
          deleted_at: string | null
          event_id: string
          id: string
          order_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          deleted_at?: string | null
          event_id: string
          id?: string
          order_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          event_id?: string
          id?: string
          order_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_contacts_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      order_history: {
        Row: {
          actor_id: string | null
          created_at: string
          deleted_at: string | null
          id: string
          new_status: string
          note: string
          old_status: string | null
          order_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actor_id?: string | null
          created_at?: string
          deleted_at?: string | null
          id?: string
          new_status: string
          note?: string
          old_status?: string | null
          order_id: string
          updated_at?: string
        }
        Update: {
          actor_id?: string | null
          created_at?: string
          deleted_at?: string | null
          id?: string
          new_status?: string
          note?: string
          old_status?: string | null
          order_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_history_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          advertising_at_order: boolean
          capability_hash: string
          city: string
          client_ip: string | null
          client_user_agent: string
          consent_id: string
          created_at: string
          currency: string
          customer_name: string
          deleted_at: string | null
          email: string | null
          fbc: string | null
          fbclid: string | null
          fbp: string | null
          house_number: string
          id: string
          is_test: boolean
          neighbourhood: string
          notes: string
          order_number: string
          paid_at: string | null
          paid_by: string | null
          phone: string
          product_id: string
          product_image: string
          product_name: string
          province: string
          quantity: number
          reference_point: string
          shipping_cents: number
          shipping_id: string
          shipping_name: string
          source_url: string
          status: string
          street: string
          total_cents: number
          unit_price_cents: number
          updated_at: string
          utm: NonNullable<Json>
          whatsapp_clicked_at: string | null
        }
        ComputedFields: never
        Insert: {
          advertising_at_order?: boolean
          capability_hash: string
          city: string
          client_ip?: string | null
          client_user_agent?: string
          consent_id: string
          created_at?: string
          currency?: string
          customer_name: string
          deleted_at?: string | null
          email?: string | null
          fbc?: string | null
          fbclid?: string | null
          fbp?: string | null
          house_number?: string
          id?: string
          is_test?: boolean
          neighbourhood: string
          notes?: string
          order_number?: string
          paid_at?: string | null
          paid_by?: string | null
          phone: string
          product_id: string
          product_image?: string
          product_name: string
          province: string
          quantity: number
          reference_point: string
          shipping_cents: number
          shipping_id: string
          shipping_name: string
          source_url?: string
          status?: string
          street?: string
          total_cents: number
          unit_price_cents: number
          updated_at?: string
          utm?: NonNullable<Json>
          whatsapp_clicked_at?: string | null
        }
        Update: {
          advertising_at_order?: boolean
          capability_hash?: string
          city?: string
          client_ip?: string | null
          client_user_agent?: string
          consent_id?: string
          created_at?: string
          currency?: string
          customer_name?: string
          deleted_at?: string | null
          email?: string | null
          fbc?: string | null
          fbclid?: string | null
          fbp?: string | null
          house_number?: string
          id?: string
          is_test?: boolean
          neighbourhood?: string
          notes?: string
          order_number?: string
          paid_at?: string | null
          paid_by?: string | null
          phone?: string
          product_id?: string
          product_image?: string
          product_name?: string
          province?: string
          quantity?: number
          reference_point?: string
          shipping_cents?: number
          shipping_id?: string
          shipping_name?: string
          source_url?: string
          status?: string
          street?: string
          total_cents?: number
          unit_price_cents?: number
          updated_at?: string
          utm?: NonNullable<Json>
          whatsapp_clicked_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "orders_consent_id_fkey"
            columns: ["consent_id"]
            isOneToOne: false
            referencedRelation: "checkout_consents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "checkout_products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_shipping_id_fkey"
            columns: ["shipping_id"]
            isOneToOne: false
            referencedRelation: "shipping_methods"
            referencedColumns: ["id"]
          },
        ]
      }
      shipping_methods: {
        Row: {
          active: boolean
          created_at: string
          deleted_at: string | null
          estimated_days: string
          id: string
          name: string
          nationwide: boolean
          price_cents: number
          product_legacy_ids: number[] | null
          provinces: string[]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          deleted_at?: string | null
          estimated_days: string
          id?: string
          name: string
          nationwide?: boolean
          price_cents: number
          product_legacy_ids?: number[] | null
          provinces?: string[]
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          deleted_at?: string | null
          estimated_days?: string
          id?: string
          name?: string
          nationwide?: boolean
          price_cents?: number
          product_legacy_ids?: number[] | null
          provinces?: string[]
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      change_order_status: {
        Args: { p_confirm?: boolean; p_order: string; p_status: string }
        Returns: {
          advertising_at_order: boolean
          capability_hash: string
          city: string
          client_ip: string | null
          client_user_agent: string
          consent_id: string
          created_at: string
          currency: string
          customer_name: string
          deleted_at: string | null
          email: string | null
          fbc: string | null
          fbclid: string | null
          fbp: string | null
          house_number: string
          id: string
          is_test: boolean
          neighbourhood: string
          notes: string
          order_number: string
          paid_at: string | null
          paid_by: string | null
          phone: string
          product_id: string
          product_image: string
          product_name: string
          province: string
          quantity: number
          reference_point: string
          shipping_cents: number
          shipping_id: string
          shipping_name: string
          source_url: string
          status: string
          street: string
          total_cents: number
          unit_price_cents: number
          updated_at: string
          utm: NonNullable<Json>
          whatsapp_clicked_at: string | null
        }
        SetofOptions: {
          from: "*"
          to: "orders"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      checkout_metrics: {
        Args: { p_from: string; p_to: string }
        Returns: Json
      }
      create_manual_order: {
        Args: { p_data: Json; p_hash: string }
        Returns: {
          advertising_at_order: boolean
          capability_hash: string
          city: string
          client_ip: string | null
          client_user_agent: string
          consent_id: string
          created_at: string
          currency: string
          customer_name: string
          deleted_at: string | null
          email: string | null
          fbc: string | null
          fbclid: string | null
          fbp: string | null
          house_number: string
          id: string
          is_test: boolean
          neighbourhood: string
          notes: string
          order_number: string
          paid_at: string | null
          paid_by: string | null
          phone: string
          product_id: string
          product_image: string
          product_name: string
          province: string
          quantity: number
          reference_point: string
          shipping_cents: number
          shipping_id: string
          shipping_name: string
          source_url: string
          status: string
          street: string
          total_cents: number
          unit_price_cents: number
          updated_at: string
          utm: NonNullable<Json>
          whatsapp_clicked_at: string | null
        }
        SetofOptions: {
          from: "*"
          to: "orders"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      record_order_contact: {
        Args: { p_event: string; p_hash: string }
        Returns: {
          advertising_at_order: boolean
          capability_hash: string
          city: string
          client_ip: string | null
          client_user_agent: string
          consent_id: string
          created_at: string
          currency: string
          customer_name: string
          deleted_at: string | null
          email: string | null
          fbc: string | null
          fbclid: string | null
          fbp: string | null
          house_number: string
          id: string
          is_test: boolean
          neighbourhood: string
          notes: string
          order_number: string
          paid_at: string | null
          paid_by: string | null
          phone: string
          product_id: string
          product_image: string
          product_name: string
          province: string
          quantity: number
          reference_point: string
          shipping_cents: number
          shipping_id: string
          shipping_name: string
          source_url: string
          status: string
          street: string
          total_cents: number
          unit_price_cents: number
          updated_at: string
          utm: NonNullable<Json>
          whatsapp_clicked_at: string | null
        }
        SetofOptions: {
          from: "*"
          to: "orders"
          isOneToOne: true
          isSetofReturn: false
        }
      }
    }
    Enums: {
      app_role: "admin"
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
    Enums: {
      app_role: ["admin"],
    },
  },
} as const

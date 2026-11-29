export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  api: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          operationName?: string
          query?: string
          variables?: Json
          extensions?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      acts: {
        Row: {
          act: string | null
          act_id: number | null
          id: number
          ngraph: number
          tooth_id: number
        }
        Insert: {
          act?: string | null
          act_id?: number | null
          id?: number
          ngraph: number
          tooth_id: number
        }
        Update: {
          act?: string | null
          act_id?: number | null
          id?: number
          ngraph?: number
          tooth_id?: number
        }
        Relationships: []
      }
      acts_duplicate: {
        Row: {
          act: string | null
          act_id: number | null
          id: number
          ngraph: number
          tooth_id: number
        }
        Insert: {
          act?: string | null
          act_id?: number | null
          id?: number
          ngraph: number
          tooth_id: number
        }
        Update: {
          act?: string | null
          act_id?: number | null
          id?: number
          ngraph?: number
          tooth_id?: number
        }
        Relationships: []
      }
      cases: {
        Row: {
          clinic_id: number
          created_at: string | null
          created_by: string | null
          delivery_request_date: string
          first_name_patient: string | null
          gdrive_files: Json | null
          gdrive_folder_id: string | null
          id: number
          laboratory_id: number
          last_name_patient: string | null
          ndiag: number | null
          note: string | null
          payment_price: number | null
          payment_status:
            | Database["public"]["Enums"]["payment_state_enum"]
            | null
          payment_type: Database["public"]["Enums"]["payment_type_enum"] | null
          PopupPrat: number | null
          PopupProth: number | null
          praticien: string | null
          status: Database["public"]["Enums"]["case_state_enum"]
        }
        Insert: {
          clinic_id: number
          created_at?: string | null
          created_by?: string | null
          delivery_request_date: string
          first_name_patient?: string | null
          gdrive_files?: Json | null
          gdrive_folder_id?: string | null
          id?: number
          laboratory_id: number
          last_name_patient?: string | null
          ndiag?: number | null
          note?: string | null
          payment_price?: number | null
          payment_status?:
            | Database["public"]["Enums"]["payment_state_enum"]
            | null
          payment_type?: Database["public"]["Enums"]["payment_type_enum"] | null
          PopupPrat?: number | null
          PopupProth?: number | null
          praticien?: string | null
          status?: Database["public"]["Enums"]["case_state_enum"]
        }
        Update: {
          clinic_id?: number
          created_at?: string | null
          created_by?: string | null
          delivery_request_date?: string
          first_name_patient?: string | null
          gdrive_files?: Json | null
          gdrive_folder_id?: string | null
          id?: number
          laboratory_id?: number
          last_name_patient?: string | null
          ndiag?: number | null
          note?: string | null
          payment_price?: number | null
          payment_status?:
            | Database["public"]["Enums"]["payment_state_enum"]
            | null
          payment_type?: Database["public"]["Enums"]["payment_type_enum"] | null
          PopupPrat?: number | null
          PopupProth?: number | null
          praticien?: string | null
          status?: Database["public"]["Enums"]["case_state_enum"]
        }
        Relationships: [
          {
            foreignKeyName: "case_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "case_laboratory_id_fkey"
            columns: ["laboratory_id"]
            isOneToOne: false
            referencedRelation: "laboratories"
            referencedColumns: ["id"]
          },
        ]
      }
      cases_acts: {
        Row: {
          act: string
          act_id: number
          case_id: number
          created_at: string
          details: Json | null
          ngraph: number
          price: number
          tooth_id: number
        }
        Insert: {
          act: string
          act_id?: number
          case_id: number
          created_at?: string
          details?: Json | null
          ngraph?: number
          price?: number
          tooth_id: number
        }
        Update: {
          act?: string
          act_id?: number
          case_id?: number
          created_at?: string
          details?: Json | null
          ngraph?: number
          price?: number
          tooth_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "cases_acts_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
        ]
      }
      cases_acts_prices: {
        Row: {
          act_id: number
          created_at: string
          id: number
          laboratory_id: number
          materiaux: string
          price: number
          tooth_id: number | null
        }
        Insert: {
          act_id?: number
          created_at?: string
          id?: number
          laboratory_id: number
          materiaux: string
          price?: number
          tooth_id?: number | null
        }
        Update: {
          act_id?: number
          created_at?: string
          id?: number
          laboratory_id?: number
          materiaux?: string
          price?: number
          tooth_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "cases_acts_prices_act_id_fkey"
            columns: ["act_id"]
            isOneToOne: false
            referencedRelation: "acts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cases_acts_prices_laboratory_id_fkey"
            columns: ["laboratory_id"]
            isOneToOne: false
            referencedRelation: "laboratories"
            referencedColumns: ["id"]
          },
        ]
      }
      cases_comments: {
        Row: {
          case_id: number
          comment: string | null
          created_at: string
          id: number
          is_praticien: number | null
          user: string | null
        }
        Insert: {
          case_id: number
          comment?: string | null
          created_at?: string
          id?: number
          is_praticien?: number | null
          user?: string | null
        }
        Update: {
          case_id?: number
          comment?: string | null
          created_at?: string
          id?: number
          is_praticien?: number | null
          user?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cases_comments_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cases_comments_user_fkey"
            columns: ["user"]
            isOneToOne: false
            referencedRelation: "users_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      cases_drive_files: {
        Row: {
          case_id: number
          id: string
          name: string
          type: string
        }
        Insert: {
          case_id: number
          id: string
          name: string
          type: string
        }
        Update: {
          case_id?: number
          id?: string
          name?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "cases_drive_files_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
        ]
      }
      clinics: {
        Row: {
          created_at: string | null
          id: number
          name: string
        }
        Insert: {
          created_at?: string | null
          id?: never
          name: string
        }
        Update: {
          created_at?: string | null
          id?: never
          name?: string
        }
        Relationships: []
      }
      clinics_labs: {
        Row: {
          approved: boolean
          clinic_id: number
          created_at: string
          created_by: string | null
          id: number
          laboratory_id: number
        }
        Insert: {
          approved?: boolean
          clinic_id: number
          created_at?: string
          created_by?: string | null
          id?: number
          laboratory_id: number
        }
        Update: {
          approved?: boolean
          clinic_id?: number
          created_at?: string
          created_by?: string | null
          id?: number
          laboratory_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "clinic_lab_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clinic_lab_laboratory_id_fkey"
            columns: ["laboratory_id"]
            isOneToOne: false
            referencedRelation: "laboratories"
            referencedColumns: ["id"]
          },
        ]
      }
      graph: {
        Row: {
          image: string | null
          ndent: number
          ngraph: number
          soin: string | null
        }
        Insert: {
          image?: string | null
          ndent: number
          ngraph: number
          soin?: string | null
        }
        Update: {
          image?: string | null
          ndent?: number
          ngraph?: number
          soin?: string | null
        }
        Relationships: []
      }
      laboratories: {
        Row: {
          created_at: string | null
          id: number
          name: string
        }
        Insert: {
          created_at?: string | null
          id?: never
          name: string
        }
        Update: {
          created_at?: string | null
          id?: never
          name?: string
        }
        Relationships: []
      }
      users_profiles: {
        Row: {
          clinic_id: number | null
          first_name: string | null
          id: string
          laboratory_id: number | null
          last_name: string | null
          type: Database["public"]["Enums"]["user_type_enum"]
        }
        Insert: {
          clinic_id?: number | null
          first_name?: string | null
          id?: string
          laboratory_id?: number | null
          last_name?: string | null
          type?: Database["public"]["Enums"]["user_type_enum"]
        }
        Update: {
          clinic_id?: number | null
          first_name?: string | null
          id?: string
          laboratory_id?: number | null
          last_name?: string | null
          type?: Database["public"]["Enums"]["user_type_enum"]
        }
        Relationships: [
          {
            foreignKeyName: "user_laboratory_id_fkey"
            columns: ["laboratory_id"]
            isOneToOne: false
            referencedRelation: "laboratories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "users_clinic_id_fkey"
            columns: ["clinic_id"]
            isOneToOne: false
            referencedRelation: "clinics"
            referencedColumns: ["id"]
          },
        ]
      }
      users_roles: {
        Row: {
          id: number
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: number
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: number
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "users_roles_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      users_roles_permissions: {
        Row: {
          action: Database["public"]["Enums"]["app_permission"]
          id: number
          role: Database["public"]["Enums"]["app_role"]
          subject: Database["public"]["Enums"]["app_module"]
        }
        Insert: {
          action: Database["public"]["Enums"]["app_permission"]
          id?: number
          role: Database["public"]["Enums"]["app_role"]
          subject: Database["public"]["Enums"]["app_module"]
        }
        Update: {
          action?: Database["public"]["Enums"]["app_permission"]
          id?: number
          role?: Database["public"]["Enums"]["app_role"]
          subject?: Database["public"]["Enums"]["app_module"]
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      delete_claim: {
        Args: {
          uid: string
          claim: string
        }
        Returns: string
      }
      get_claim: {
        Args: {
          uid: string
          claim: string
        }
        Returns: Json
      }
      get_claims: {
        Args: {
          uid: string
        }
        Returns: Json
      }
      get_my_claim: {
        Args: {
          claim: string
        }
        Returns: Json
      }
      get_my_claims: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      is_claims_admin: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
      set_claim: {
        Args: {
          uid: string
          claim: string
          value: Json
        }
        Returns: string
      }
    }
    Enums: {
      app_module: "cases" | "comments" | "patients"
      app_permission: "delete" | "add" | "read" | "update"
      app_role: "dentiste" | "prothesiste" | "admin"
      case_detail_type_enum: "Teinte" | "Matière"
      case_state_enum: "Nouveau" | "En cours" | "Terminé" | "Livraison"
      payment_state_enum: "Réglé" | "A régler"
      payment_type_enum: "Virement" | "Espèces"
      user_type_enum: "Prothésiste" | "Dentiste"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  realtime: {
    Tables: {
      messages: {
        Row: {
          extension: string
          id: number
          inserted_at: string
          topic: string
          updated_at: string
        }
        Insert: {
          extension: string
          id?: number
          inserted_at: string
          topic: string
          updated_at: string
        }
        Update: {
          extension?: string
          id?: number
          inserted_at?: string
          topic?: string
          updated_at?: string
        }
        Relationships: []
      }
      schema_migrations: {
        Row: {
          inserted_at: string | null
          version: number
        }
        Insert: {
          inserted_at?: string | null
          version: number
        }
        Update: {
          inserted_at?: string | null
          version?: number
        }
        Relationships: []
      }
      subscription: {
        Row: {
          claims: Json
          claims_role: unknown
          created_at: string
          entity: unknown
          filters: Database["realtime"]["CompositeTypes"]["user_defined_filter"][]
          id: number
          subscription_id: string
        }
        Insert: {
          claims: Json
          claims_role?: unknown
          created_at?: string
          entity: unknown
          filters?: Database["realtime"]["CompositeTypes"]["user_defined_filter"][]
          id?: never
          subscription_id: string
        }
        Update: {
          claims?: Json
          claims_role?: unknown
          created_at?: string
          entity?: unknown
          filters?: Database["realtime"]["CompositeTypes"]["user_defined_filter"][]
          id?: never
          subscription_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      apply_rls: {
        Args: {
          wal: Json
          max_record_bytes?: number
        }
        Returns: Database["realtime"]["CompositeTypes"]["wal_rls"][]
      }
      build_prepared_statement_sql: {
        Args: {
          prepared_statement_name: string
          entity: unknown
          columns: Database["realtime"]["CompositeTypes"]["wal_column"][]
        }
        Returns: string
      }
      cast: {
        Args: {
          val: string
          type_: unknown
        }
        Returns: Json
      }
      check_equality_op: {
        Args: {
          op: Database["realtime"]["Enums"]["equality_op"]
          type_: unknown
          val_1: string
          val_2: string
        }
        Returns: boolean
      }
      is_visible_through_filters: {
        Args: {
          columns: Database["realtime"]["CompositeTypes"]["wal_column"][]
          filters: Database["realtime"]["CompositeTypes"]["user_defined_filter"][]
        }
        Returns: boolean
      }
      list_changes: {
        Args: {
          publication: unknown
          slot_name: unknown
          max_changes: number
          max_record_bytes: number
        }
        Returns: Database["realtime"]["CompositeTypes"]["wal_rls"][]
      }
      quote_wal2json: {
        Args: {
          entity: unknown
        }
        Returns: string
      }
      to_regrole: {
        Args: {
          role_name: string
        }
        Returns: unknown
      }
      topic: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
    }
    Enums: {
      action: "INSERT" | "UPDATE" | "DELETE" | "TRUNCATE" | "ERROR"
      equality_op: "eq" | "neq" | "lt" | "lte" | "gt" | "gte" | "in"
    }
    CompositeTypes: {
      user_defined_filter: {
        column_name: string | null
        op: Database["realtime"]["Enums"]["equality_op"] | null
        value: string | null
      }
      wal_column: {
        name: string | null
        type_name: string | null
        type_oid: unknown | null
        value: Json | null
        is_pkey: boolean | null
        is_selectable: boolean | null
      }
      wal_rls: {
        wal: Json | null
        is_rls_enabled: boolean | null
        subscription_ids: string[] | null
        errors: string[] | null
      }
    }
  }
  storage: {
    Tables: {
      buckets: {
        Row: {
          allowed_mime_types: string[] | null
          avif_autodetection: boolean | null
          created_at: string | null
          file_size_limit: number | null
          id: string
          name: string
          owner: string | null
          owner_id: string | null
          public: boolean | null
          updated_at: string | null
        }
        Insert: {
          allowed_mime_types?: string[] | null
          avif_autodetection?: boolean | null
          created_at?: string | null
          file_size_limit?: number | null
          id: string
          name: string
          owner?: string | null
          owner_id?: string | null
          public?: boolean | null
          updated_at?: string | null
        }
        Update: {
          allowed_mime_types?: string[] | null
          avif_autodetection?: boolean | null
          created_at?: string | null
          file_size_limit?: number | null
          id?: string
          name?: string
          owner?: string | null
          owner_id?: string | null
          public?: boolean | null
          updated_at?: string | null
        }
        Relationships: []
      }
      migrations: {
        Row: {
          executed_at: string | null
          hash: string
          id: number
          name: string
        }
        Insert: {
          executed_at?: string | null
          hash: string
          id: number
          name: string
        }
        Update: {
          executed_at?: string | null
          hash?: string
          id?: number
          name?: string
        }
        Relationships: []
      }
      objects: {
        Row: {
          bucket_id: string | null
          created_at: string | null
          id: string
          last_accessed_at: string | null
          metadata: Json | null
          name: string | null
          owner: string | null
          owner_id: string | null
          path_tokens: string[] | null
          updated_at: string | null
          user_metadata: Json | null
          version: string | null
        }
        Insert: {
          bucket_id?: string | null
          created_at?: string | null
          id?: string
          last_accessed_at?: string | null
          metadata?: Json | null
          name?: string | null
          owner?: string | null
          owner_id?: string | null
          path_tokens?: string[] | null
          updated_at?: string | null
          user_metadata?: Json | null
          version?: string | null
        }
        Update: {
          bucket_id?: string | null
          created_at?: string | null
          id?: string
          last_accessed_at?: string | null
          metadata?: Json | null
          name?: string | null
          owner?: string | null
          owner_id?: string | null
          path_tokens?: string[] | null
          updated_at?: string | null
          user_metadata?: Json | null
          version?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "objects_bucketId_fkey"
            columns: ["bucket_id"]
            isOneToOne: false
            referencedRelation: "buckets"
            referencedColumns: ["id"]
          },
        ]
      }
      s3_multipart_uploads: {
        Row: {
          bucket_id: string
          created_at: string
          id: string
          in_progress_size: number
          key: string
          owner_id: string | null
          upload_signature: string
          user_metadata: Json | null
          version: string
        }
        Insert: {
          bucket_id: string
          created_at?: string
          id: string
          in_progress_size?: number
          key: string
          owner_id?: string | null
          upload_signature: string
          user_metadata?: Json | null
          version: string
        }
        Update: {
          bucket_id?: string
          created_at?: string
          id?: string
          in_progress_size?: number
          key?: string
          owner_id?: string | null
          upload_signature?: string
          user_metadata?: Json | null
          version?: string
        }
        Relationships: [
          {
            foreignKeyName: "s3_multipart_uploads_bucket_id_fkey"
            columns: ["bucket_id"]
            isOneToOne: false
            referencedRelation: "buckets"
            referencedColumns: ["id"]
          },
        ]
      }
      s3_multipart_uploads_parts: {
        Row: {
          bucket_id: string
          created_at: string
          etag: string
          id: string
          key: string
          owner_id: string | null
          part_number: number
          size: number
          upload_id: string
          version: string
        }
        Insert: {
          bucket_id: string
          created_at?: string
          etag: string
          id?: string
          key: string
          owner_id?: string | null
          part_number: number
          size?: number
          upload_id: string
          version: string
        }
        Update: {
          bucket_id?: string
          created_at?: string
          etag?: string
          id?: string
          key?: string
          owner_id?: string | null
          part_number?: number
          size?: number
          upload_id?: string
          version?: string
        }
        Relationships: [
          {
            foreignKeyName: "s3_multipart_uploads_parts_bucket_id_fkey"
            columns: ["bucket_id"]
            isOneToOne: false
            referencedRelation: "buckets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "s3_multipart_uploads_parts_upload_id_fkey"
            columns: ["upload_id"]
            isOneToOne: false
            referencedRelation: "s3_multipart_uploads"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      can_insert_object: {
        Args: {
          bucketid: string
          name: string
          owner: string
          metadata: Json
        }
        Returns: undefined
      }
      extension: {
        Args: {
          name: string
        }
        Returns: string
      }
      filename: {
        Args: {
          name: string
        }
        Returns: string
      }
      foldername: {
        Args: {
          name: string
        }
        Returns: string[]
      }
      get_size_by_bucket: {
        Args: Record<PropertyKey, never>
        Returns: {
          size: number
          bucket_id: string
        }[]
      }
      list_multipart_uploads_with_delimiter: {
        Args: {
          bucket_id: string
          prefix_param: string
          delimiter_param: string
          max_keys?: number
          next_key_token?: string
          next_upload_token?: string
        }
        Returns: {
          key: string
          id: string
          created_at: string
        }[]
      }
      list_objects_with_delimiter: {
        Args: {
          bucket_id: string
          prefix_param: string
          delimiter_param: string
          max_keys?: number
          start_after?: string
          next_token?: string
        }
        Returns: {
          name: string
          id: string
          metadata: Json
          updated_at: string
        }[]
      }
      operation: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      search: {
        Args: {
          prefix: string
          bucketname: string
          limits?: number
          levels?: number
          offsets?: number
          search?: string
          sortcolumn?: string
          sortorder?: string
        }
        Returns: {
          name: string
          id: string
          updated_at: string
          created_at: string
          last_accessed_at: string
          metadata: Json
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

type PublicSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  PublicTableNameOrOptions extends
    | keyof (PublicSchema["Tables"] & PublicSchema["Views"])
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
      Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : PublicTableNameOrOptions extends keyof (PublicSchema["Tables"] &
        PublicSchema["Views"])
    ? (PublicSchema["Tables"] &
        PublicSchema["Views"])[PublicTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  PublicEnumNameOrOptions extends
    | keyof PublicSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = PublicEnumNameOrOptions extends { schema: keyof Database }
  ? Database[PublicEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : PublicEnumNameOrOptions extends keyof PublicSchema["Enums"]
    ? PublicSchema["Enums"][PublicEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof PublicSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof PublicSchema["CompositeTypes"]
    ? PublicSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

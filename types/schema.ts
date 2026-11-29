import { title } from 'process';

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
    public: {
        Tables: {
            cases: {
                Row: {
                    case_details_id: number;
                    clinic_id: number;
                    comment_id: number;
                    created_at: string | null;
                    delivery_request_date: string;
                    diagnostic_id: number | null;
                    id: number;
                    laboratory_id: number;
                    patient_id: number;
                    payment: Database['public']['Enums']['payment_state_enum'];
                    praticien_id: number;
                    price: number;
                    status: Database['public']['Enums']['case_state_enum'];
                };
                Insert: {
                    case_details_id: number;
                    clinic_id: number;
                    comment_id: number;
                    created_at?: string | null;
                    delivery_request_date: string;
                    diagnostic_id?: number | null;
                    id?: never;
                    laboratory_id: number;
                    patient_id: number;
                    payment: Database['public']['Enums']['payment_state_enum'];
                    praticien_id: number;
                    price: number;
                    status: Database['public']['Enums']['case_state_enum'];
                };
                Update: {
                    case_details_id?: number;
                    clinic_id?: number;
                    comment_id?: number;
                    created_at?: string | null;
                    delivery_request_date?: string;
                    diagnostic_id?: number | null;
                    id?: never;
                    laboratory_id?: number;
                    patient_id?: number;
                    payment?: Database['public']['Enums']['payment_state_enum'];
                    praticien_id?: number;
                    price?: number;
                    status?: Database['public']['Enums']['case_state_enum'];
                };
                Relationships: [
                    {
                        foreignKeyName: 'case_clinic_id_fkey';
                        columns: ['clinic_id'];
                        isOneToOne: false;
                        referencedRelation: 'clinics';
                        referencedColumns: ['id'];
                    },
                    {
                        foreignKeyName: 'case_laboratory_id_fkey';
                        columns: ['laboratory_id'];
                        isOneToOne: false;
                        referencedRelation: 'laboratories';
                        referencedColumns: ['id'];
                    },
                    {
                        foreignKeyName: 'case_patient_id_fkey';
                        columns: ['patient_id'];
                        isOneToOne: false;
                        referencedRelation: 'patients';
                        referencedColumns: ['id'];
                    },
                    {
                        foreignKeyName: 'cases_comment_id_fkey';
                        columns: ['comment_id'];
                        isOneToOne: false;
                        referencedRelation: 'cases_comments';
                        referencedColumns: ['id'];
                    },
                    {
                        foreignKeyName: 'cases_praticien_id_fkey';
                        columns: ['praticien_id'];
                        isOneToOne: false;
                        referencedRelation: 'users';
                        referencedColumns: ['id'];
                    }
                ];
            };
            cases_payments: {
                Row: {
                    case_id: number;
                    created_at: string;
                    id: number;
                    price: number | null;
                    status: Database['public']['Enums']['payment_state_enum'];
                    updated_at: string | null;
                };
                Insert: {
                    case_id: number;
                    created_at?: string;
                    id?: number;
                    price?: number | null;
                    status?: Database['public']['Enums']['payment_state_enum'];
                    updated_at?: string | null;
                };
                Update: {
                    case_id?: number;
                    created_at?: string;
                    id?: number;
                    price?: number | null;
                    status?: Database['public']['Enums']['payment_state_enum'];
                    updated_at?: string | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'cases_payments_case_id_fkey';
                        columns: ['case_id'];
                        isOneToOne: false;
                        referencedRelation: 'cases';
                        referencedColumns: ['id'];
                    }
                ];
            };
            cases_comments: {
                Row: {
                    case_id: number;
                    comment: string | null;
                    created_at: string;
                    id: number;
                    user_id: number;
                };
                Insert: {
                    case_id: number;
                    comment?: string | null;
                    created_at?: string;
                    id?: number;
                    user_id: number;
                };
                Update: {
                    case_id?: number;
                    comment?: string | null;
                    created_at?: string;
                    id?: number;
                    user_id?: number;
                };
                Relationships: [
                    {
                        foreignKeyName: 'cases_comments_case_id_fkey';
                        columns: ['case_id'];
                        isOneToOne: false;
                        referencedRelation: 'cases';
                        referencedColumns: ['id'];
                    },
                    {
                        foreignKeyName: 'cases_comments_user_id_fkey';
                        columns: ['user_id'];
                        isOneToOne: false;
                        referencedRelation: 'users';
                        referencedColumns: ['id'];
                    }
                ];
            };
            cases_details: {
                Row: {
                    case_id: number;
                    created_at: string | null;
                    exchange: string;
                    id: number;
                    is_praticien: boolean | null;
                };
                Insert: {
                    case_id: number;
                    created_at?: string | null;
                    exchange: string;
                    id?: never;
                    is_praticien?: boolean | null;
                };
                Update: {
                    case_id?: number;
                    created_at?: string | null;
                    exchange?: string;
                    id?: never;
                    is_praticien?: boolean | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'case_details_case_id_fkey';
                        columns: ['case_id'];
                        isOneToOne: false;
                        referencedRelation: 'cases';
                        referencedColumns: ['id'];
                    }
                ];
            };
            cases_diasgnostics: {
                Row: {
                    case_id: number;
                    created_at: string | null;
                    exchange: string;
                    id: number;
                    is_praticien: boolean | null;
                };
                Insert: {
                    case_id: number;
                    created_at?: string | null;
                    exchange: string;
                    id?: never;
                    is_praticien?: boolean | null;
                };
                Update: {
                    case_id?: number;
                    created_at?: string | null;
                    exchange?: string;
                    id?: never;
                    is_praticien?: boolean | null;
                };
                Relationships: [
                    {
                        foreignKeyName: 'cases_diasgnostics_case_id_fkey';
                        columns: ['case_id'];
                        isOneToOne: false;
                        referencedRelation: 'cases';
                        referencedColumns: ['id'];
                    }
                ];
            };
            clinics: {
                Row: {
                    created_at: string | null;
                    id: number;
                    name: string;
                };
                Insert: {
                    created_at?: string | null;
                    id?: never;
                    name: string;
                };
                Update: {
                    created_at?: string | null;
                    id?: never;
                    name?: string;
                };
                Relationships: [];
            };
            clinics_labs: {
                Row: {
                    clinic_id: number;
                    created_at: string;
                    created_by: string | null;
                    id: number;
                    laboratory_id: number;
                };
                Insert: {
                    clinic_id: number;
                    created_at?: string;
                    created_by?: string | null;
                    id?: number;
                    laboratory_id: number;
                };
                Update: {
                    clinic_id?: number;
                    created_at?: string;
                    created_by?: string | null;
                    id?: number;
                    laboratory_id?: number;
                };
                Relationships: [
                    {
                        foreignKeyName: 'clinic_lab_clinic_id_fkey';
                        columns: ['clinic_id'];
                        isOneToOne: false;
                        referencedRelation: 'clinics';
                        referencedColumns: ['id'];
                    },
                    {
                        foreignKeyName: 'clinic_lab_laboratory_id_fkey';
                        columns: ['laboratory_id'];
                        isOneToOne: false;
                        referencedRelation: 'laboratories';
                        referencedColumns: ['id'];
                    }
                ];
            };
            laboratories: {
                Row: {
                    created_at: string | null;
                    id: number;
                    name: string;
                };
                Insert: {
                    created_at?: string | null;
                    id?: never;
                    name: string;
                };
                Update: {
                    created_at?: string | null;
                    id?: never;
                    name?: string;
                };
                Relationships: [];
            };
            patients: {
                Row: {
                    created_at: string;
                    created_by: string;
                    first_name: string | null;
                    id: number;
                    last_name: string | null;
                };
                Insert: {
                    created_at?: string;
                    created_by?: string;
                    first_name?: string | null;
                    id?: number;
                    last_name?: string | null;
                };
                Update: {
                    created_at?: string;
                    created_by?: string;
                    first_name?: string | null;
                    id?: number;
                    last_name?: string | null;
                };
                Relationships: [];
            };
            users: {
                Row: {
                    clinic_id: number | null;
                    id: number;
                    laboratory_id: number | null;
                    type: Database['public']['Enums']['user_type_enum'];

                };
                Insert: {
                    clinic_id?: number | null;
                    id?: never;
                    laboratory_id?: number | null;
                    type?: Database['public']['Enums']['user_type_enum'];
                };
                Update: {
                    clinic_id?: number | null;
                    id?: never;
                    laboratory_id?: number | null;
                    type?: Database['public']['Enums']['user_type_enum'];
                };
                Relationships: [
                    {
                        foreignKeyName: 'user_laboratory_id_fkey';
                        columns: ['laboratory_id'];
                        isOneToOne: false;
                        referencedRelation: 'laboratories';
                        referencedColumns: ['id'];
                    },
                    {
                        foreignKeyName: 'user_user_fkey';
                        columns: ['user'];
                        isOneToOne: true;
                        referencedRelation: 'users';
                        referencedColumns: ['id'];
                    },
                    {
                        foreignKeyName: 'users_clinic_id_fkey';
                        columns: ['clinic_id'];
                        isOneToOne: false;
                        referencedRelation: 'clinics';
                        referencedColumns: ['id'];
                    }
                ];
            };
        };
        Views: {
            [_ in never]: never;
        };
        Functions: {
            [_ in never]: never;
        };
        Enums: {
            case_state_enum: 'Nouveau' | 'En cours' | 'Terminé';
            payment_state_enum: 'Réglé' | 'A régler';
            user_type_enum: 'Prothésiste' | 'Dentiste';
        };
        CompositeTypes: {
            [_ in never]: never;
        };
    };
}

type PublicSchema = Database[Extract<keyof Database, 'public'>];

export type Tables<
    PublicTableNameOrOptions extends keyof (PublicSchema['Tables'] & PublicSchema['Views']) | { schema: keyof Database },
    TableName extends PublicTableNameOrOptions extends { schema: keyof Database } ? keyof (Database[PublicTableNameOrOptions['schema']]['Tables'] & Database[PublicTableNameOrOptions['schema']]['Views']) : never = never
> = PublicTableNameOrOptions extends { schema: keyof Database }
    ? (Database[PublicTableNameOrOptions['schema']]['Tables'] & Database[PublicTableNameOrOptions['schema']]['Views'])[TableName] extends {
          Row: infer R;
      }
        ? R
        : never
    : PublicTableNameOrOptions extends keyof (PublicSchema['Tables'] & PublicSchema['Views'])
    ? (PublicSchema['Tables'] & PublicSchema['Views'])[PublicTableNameOrOptions] extends {
          Row: infer R;
      }
        ? R
        : never
    : never;

export type TablesInsert<
    PublicTableNameOrOptions extends keyof PublicSchema['Tables'] | { schema: keyof Database },
    TableName extends PublicTableNameOrOptions extends { schema: keyof Database } ? keyof Database[PublicTableNameOrOptions['schema']]['Tables'] : never = never
> = PublicTableNameOrOptions extends { schema: keyof Database }
    ? Database[PublicTableNameOrOptions['schema']]['Tables'][TableName] extends {
          Insert: infer I;
      }
        ? I
        : never
    : PublicTableNameOrOptions extends keyof PublicSchema['Tables']
    ? PublicSchema['Tables'][PublicTableNameOrOptions] extends {
          Insert: infer I;
      }
        ? I
        : never
    : never;

export type TablesUpdate<
    PublicTableNameOrOptions extends keyof PublicSchema['Tables'] | { schema: keyof Database },
    TableName extends PublicTableNameOrOptions extends { schema: keyof Database } ? keyof Database[PublicTableNameOrOptions['schema']]['Tables'] : never = never
> = PublicTableNameOrOptions extends { schema: keyof Database }
    ? Database[PublicTableNameOrOptions['schema']]['Tables'][TableName] extends {
          Update: infer U;
      }
        ? U
        : never
    : PublicTableNameOrOptions extends keyof PublicSchema['Tables']
    ? PublicSchema['Tables'][PublicTableNameOrOptions] extends {
          Update: infer U;
      }
        ? U
        : never
    : never;

export type Enums<
    PublicEnumNameOrOptions extends keyof PublicSchema['Enums'] | { schema: keyof Database },
    EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database } ? keyof Database[PublicEnumNameOrOptions['schema']]['Enums'] : never = never
> = PublicEnumNameOrOptions extends { schema: keyof Database } ? Database[PublicEnumNameOrOptions['schema']]['Enums'][EnumName] : PublicEnumNameOrOptions extends keyof PublicSchema['Enums'] ? PublicSchema['Enums'][PublicEnumNameOrOptions] : never;

// Schema: public
// Tables
export const $CasesComments = {
    properties: {
        case_id: {
            type: 'number',
            title: 'N° Cas'
        },
        comment: {
            type: 'string',
            title: 'Commentaire'
        },
        created_at: {
            type: 'string',
            title: 'Crée'
        },
        id: {
            type: 'number'
        },
        user_id: {
            type: 'number'
        }
    }
};
export const $Users = {
    properties: {
        id: {
            type: 'number'
        },
       
       
        clinic_id: {
            type: 'number',
            title: 'Clinique'
        },
       
        laboratory_id: {
            type: 'number',
            title: 'Laboratoire'
        },

        first_name: {
            type: 'string',
            title: 'Prénom'
        },
        last_name: {
            type: 'string',
            title: 'Nom'
        },
        email: {
            type: 'string',
            title: 'email'
        },
    }
};
export const $Laboratories = {
    properties: {
        id: {
            type: 'number'
        },
        name: {
            type: 'string',
            title: 'Nom'
        },
        created_at: {
            type: 'string',
            format: 'date',
            title: 'Crée'
        }
    }
};
export const $Clinics = {
    properties: {
        id: {
            type: 'number'
        },
        name: {
            type: 'string',
            title: 'Nom'
        },
        created_at: {
            type: 'string',
            format: 'date',
            title: 'Crée'
        }
    }
};
export const $CasesPayments = {
    properties: {
        id: {
            type: 'number'
        },
        case_id: {
            type: 'number',
            title: 'N° Cas'
        },
        price: {
            type: 'number',
            title: 'Prix'
        },
        status: {
            type: 'string',
            title: 'Statut'
        },
        created_by: {
            type: 'string',
            title: 'Crée par'
        },
        updated_at: {
            type: 'string',
            format: 'date',
            title: 'Modifié'
        }
    }
};
export const $Patients = {
    properties: {
        id: {
            type: 'number'
        },

        last_name: {
            type: 'string',
            title: 'Nom'
        },
        first_name: {
            type: 'string',
            title: 'Prénom'
        },
        created_at: {
            type: 'string',
            format: 'date',
            title: 'Crée'
        },
        created_by: {
            type: 'string',
            title: 'Crée par'
        }
    }
};
export type Cases = {
    case_details_id: number;
    clinic_id: number;
    comment_id: number;
    created_at: string | null;
    delivery_request_date: string;
    diagnostic_id: number | null;
    id: number;
    laboratory_id: number;
    first_name_patient: string;
    last_name_patient: string;
    payment_status: string;
    payment_price: number;
    odonto: object[];
    praticien: string;
    status: Database['public']['Enums']['case_state_enum'];
    ndiag: number;
};
export const $Cases = {
    properties: {
        id: {
            type: 'number',
            title: 'id'
        },

        status: {
            type: 'string',
            title: 'Statut'
        },
        delivery_request_date: {
            type: 'string',

            format: 'date',
            title: 'Date de livraison'
        },
        payment_status: {
            type: 'string',
            title: 'Paiement'
        },
        payment_price: {
            type: 'number',
            title: 'Prix'
        },
        first_name_patient: {
            type: 'string',
            title: 'Prénom Patient'
        },
        last_name_patient: {
            type: 'string',
            title: 'Nom Patient'
        },
        praticien: {
            type: 'string',
            title: 'Praticien'
        },
        laboratory_id: {
            type: 'number',
            title: 'Laboratoire'
        },
        clinic_id: {
            type: 'number',
            title: 'Clinique'
        },
        odonto: {
            type: 'array',
            title: 'Odontogramme'
        },
        created_at: {
            type: 'string',
            format: 'date',
            title: 'Crée'
        }
    }
};
export const $ActsPrices = {
    properties: {
        
        created_at: {
            type: 'number',
            title: 'created_at'
        },
        id: {
            type: 'number',
            title: 'id'
        },
        act_id: {
            type: 'number',
            title: 'act_id'
        },
        tooth_id: {
            type: 'number',
            title: 'N° Dent'
        },
        laboratory_id: {
            type: 'number',
            title: 'Laboratoire'
        },
        materiaux: {
            type: 'number',
            title: 'Matériaux'
        },
        price: {
            type: 'number',
            title: 'Tarif'
        },
      
    }
};
export type InsertCases = Database['public']['Tables']['cases']['Insert'];
export type UpdateCases = Database['public']['Tables']['cases']['Update'];
export type CasesPayments = Database['public']['Tables']['cases_payments']['Row'];
export type CasesComments = Database['public']['Tables']['cases_comments']['Row'];
export type InsertCasesComments = Database['public']['Tables']['cases_comments']['Insert'];
export type UpdateCasesComments = Database['public']['Tables']['cases_comments']['Update'];

export type CasesDetails = Database['public']['Tables']['cases_details']['Row'];
export type InsertCasesDetails = Database['public']['Tables']['cases_details']['Insert'];
export type UpdateCasesDetails = Database['public']['Tables']['cases_details']['Update'];

export type CasesDiasgnostics = Database['public']['Tables']['cases_diasgnostics']['Row'];
export type InsertCasesDiasgnostics = Database['public']['Tables']['cases_diasgnostics']['Insert'];
export type UpdateCasesDiasgnostics = Database['public']['Tables']['cases_diasgnostics']['Update'];

export type Clinics = Database['public']['Tables']['clinics']['Row'];
export type InsertClinics = Database['public']['Tables']['clinics']['Insert'];
export type UpdateClinics = Database['public']['Tables']['clinics']['Update'];

export type ClinicsLabs = Database['public']['Tables']['clinics_labs']['Row'];
export type InsertClinicsLabs = Database['public']['Tables']['clinics_labs']['Insert'];
export type UpdateClinicsLabs = Database['public']['Tables']['clinics_labs']['Update'];

export type Laboratories = Database['public']['Tables']['laboratories']['Row'];
export type InsertLaboratories = Database['public']['Tables']['laboratories']['Insert'];
export type UpdateLaboratories = Database['public']['Tables']['laboratories']['Update'];

export type Patients = Database['public']['Tables']['patients']['Row'];
export type InsertPatients = Database['public']['Tables']['patients']['Insert'];
export type UpdatePatients = Database['public']['Tables']['patients']['Update'];

export type Users = Database['public']['Tables']['users']['Row'];
export type InsertUsers = Database['public']['Tables']['users']['Insert'];
export type UpdateUsers = Database['public']['Tables']['users']['Update'];

'use client';
import { LayoutContext, LayoutProvider } from '../layout/context/layoutcontext';
import { PrimeReactProvider } from 'primereact/api';
import 'primereact/resources/primereact.css';
import 'primeflex/primeflex.css';
import 'primeicons/primeicons.css';
import '../styles/layout/layout.scss';
import '../styles/demo/Demos.scss';
import ability from './ability';
import { createClient } from '@/utils/supabase/client';
import { config } from '@fortawesome/fontawesome-svg-core'
import '@fortawesome/fontawesome-svg-core/styles.css'
import { Inter } from "next/font/google";
import { PHProvider } from './providers';
import PostHogPageView from './PostHogPageView';
import useLocalStorage from '@/utils/hooks/useLocalStorage';
import { LayoutConfig } from '@/types';
import useSound from 'use-sound';
import { locale, addLocale, updateLocaleOption, updateLocaleOptions, localeOption, localeOptions } from 'primereact/api';

import LoadingConfig from '@/components/LoadingData';
import { AbilityContext } from './Can';
import { useEffect, useState } from 'react';
import { AuthSession } from '@supabase/supabase-js';
import { useSWRConfig } from 'swr';
import { usePathname } from 'next/navigation';
import { ToastProvider } from '@/layout/context/toastcontext';
import AuthProvider from '@/layout/context/authcontext';
// import boopSfx from '../public/sound/notification-sound.mp3'
config.autoAddCss = false

const inter = Inter({ subsets: ["latin"] });
interface RootLayoutProps {
    children: React.ReactNode;
}


export default function RootLayout({ children }: RootLayoutProps) {
    const [play] = useSound('/sound/notification-sound.mp3');
    const supabase = createClient()
    // const [supaSession, setSupaSession] = useState<AuthSession | null>(null);
    const [permissions, setPermissions] = useState([]);
    const pathname = usePathname()

    const [theme, setTheme] = useState(
        'tailwind-light'
    );
    const { mutate } = useSWRConfig()

    addLocale('fr', {
        "accept": "Oui",
        "addRule": "Ajouter une règle",
        "am": "am",
        "apply": "Appliquer",
        "cancel": "Annuler",
        "choose": "Choisir",
        "chooseDate": "Choisir une date",
        "chooseMonth": "Choisir un mois",
        "chooseYear": "Choisir une année",
        "clear": "Effacer",
        "completed": "Terminé",
        "contains": "Contient",
        "custom": "Personnalisé",
        "dateAfter": "Après le",
        "dateBefore": "Avant le",
        "dateFormat": "dd/mm/yy",
        "dateIs": "La date est",
        "dateIsNot": "La date n'est pas",
        "dayNames": [
            "dimanche",
            "lundi",
            "mardi",
            "mercredi",
            "jeudi",
            "vendredi",
            "samedi"
        ],
        "dayNamesMin": [
            "dim",
            "lun",
            "mar",
            "mer",
            "jeu",
            "ven",
            "sam"
        ],
        "dayNamesShort": [
            "dim",
            "lundi",
            "mardi",
            "mercr",
            "jeudi",
            "vendr",
            "sam"
        ],
        "emptyFilterMessage": "Aucun résultat trouvé",
        "emptyMessage": "Aucune option disponible",
        "emptySearchMessage": "Aucun résultat trouvé",
        "emptySelectionMessage": "Aucun élément sélectionné",
        "endsWith": "Se termine par",
        "equals": "Égal à",
        "fileSizeTypes": [
            "o",
            "Ko",
            "Mo",
            "Go",
            "To",
            "Po",
            "Eo",
            "Zo",
            "Yo"
        ],
        "filter": "Filtre",
        "firstDayOfWeek": 1,
        "gt": "Supérieur à",
        "gte": "Supérieur ou égal à",
        "lt": "Inférieur à",
        "lte": "Inférieur ou égal à",
        "matchAll": "Correspond à tous",
        "matchAny": "Au moins un Correspond",
        "medium": "Moyen",
        "monthNames": [
            "janvier",
            "février",
            "mars",
            "avril",
            "mai",
            "juin",
            "juillet",
            "août",
            "septembre",
            "octobre",
            "novembre",
            "décembre"
        ],
        "monthNamesShort": [
            "janv",
            "févr",
            "mars",
            "avr",
            "mai",
            "juin",
            "juill",
            "août",
            "sept",
            "oct",
            "nov",
            "déc"
        ],
        "nextDecade": "Décennie suivante",
        "nextHour": "Heure suivante",
        "nextMinute": "Minute suivante",
        "nextMonth": "Mois suivant",
        "nextSecond": "Seconde suivante",
        "nextYear": "Année suivante",
        "noFilter": "Aucun filtre",
        "notContains": "Ne contient pas",
        "notEquals": "Différent de",
        "now": "Maintenant",
        "passwordPrompt": "Saisissez un mot de passe",
        "pending": "En attente",
        "pm": "pm",
        "prevDecade": "Décennie précédente",
        "prevHour": "Heure précédente",
        "prevMinute": "Minute précédente",
        "prevMonth": "Mois précédent",
        "prevSecond": "Seconde précédente",
        "prevYear": "Année précédente",
        "reject": "Non",
        "removeRule": "Retirer une règle",
        "searchMessage": "{0} résultats disponibles",
        "selectionMessage": "{0} éléments sélectionnés",
        "showMonthAfterYear": false,
        "startsWith": "Commence par",
        "strong": "Fort",
        "today": "Aujourd'hui",
        "upload": "Envoyer",
        "weak": "Faible",
        "weekHeader": "Sem",
        "aria": {
            "cancelEdit": "Annule l'édition",
            "close": "Fermer",
            "collapseLabel": "Effondrement",
            "collapseRow": "Ligne repliée",
            "editRow": "Édite une ligne",
            "expandLabel": "Développer",
            "expandRow": "Ligne dépliée",
            "falseLabel": "Faux",
            "filterConstraint": "Contrainte de filtrage",
            "filterOperator": "Opérateur de filtrage",
            "firstPageLabel": "Première page",
            "gridView": "Vue en grille",
            "hideFilterMenu": "Masque le menu des filtres",
            "jumpToPageDropdownLabel": "Aller à la page",
            "jumpToPageInputLabel": "Aller à la page",
            "lastPageLabel": "Dernière page",
            "listView": "Vue en liste",
            "moveAllToSource": "Tout déplacer vers la source",
            "moveAllToTarget": "Tout déplacer vers la cible",
            "moveBottom": "Déplacer tout en bas",
            "moveDown": "Déplacer vers le bas",
            "moveTop": "Déplacer tout en haut",
            "moveToSource": "Déplacer vers la source",
            "moveToTarget": "Déplacer vers la cible",
            "moveUp": "Déplacer vers le haut",
            "navigation": "Navigation",
            "next": "Suivant",
            "nextPageLabel": "Page suivante",
            "nullLabel": "Aucune sélection",
            "otpLabel": "Veuillez saisir le caractère de mot de passe à usage unique {0}",
            "pageLabel": "Page {page}",
            "passwordHide": "Masquer le mot de passe",
            "passwordShow": "Montrer le mot de passe",
            "previous": "Précédent",
            "previousPageLabel": "Page précédente",
            "removeLabel": "Retirer",
            "rotateLeft": "Tourner vers la gauche",
            "rotateRight": "Tourner vers la droite",
            "rowsPerPageLabel": "Lignes par page",
            "saveEdit": "Sauvegarde l'édition",
            "scrollTop": "Défiler tout en haut",
            "selectAll": "Tous éléments sélectionnés",
            "selectLabel": "Sélectionner",
            "selectRow": "Ligne sélectionnée",
            "showFilterMenu": "Montre le menu des filtres",
            "slide": "Diapositive",
            "slideNumber": "{slideNumber}",
            "star": "1 étoile",
            "stars": "{star} étoiles",
            "trueLabel": "Vrai",
            "unselectAll": "Tous éléments désélectionnés",
            "unselectLabel": "Désélectionner",
            "unselectRow": "Ligne désélectionnée",
            "zoomImage": "Zoomer l'image",
            "zoomIn": "Zoomer",
            "zoomOut": "Dézoomer"
        }
    }
    )
    locale('fr')
    // const [layoutConfigLS, setLayoutConfigLS] = useLocalStorage<LayoutConfig>('layoutConfig', {
    //     ripple: false,
    //     inputStyle: 'outlined',
    //     menuMode: 'static',
    //     colorScheme: 'light',
    //     theme: 'lara-light-teal',
    //     scale: 12
    // });
    const [layoutConfig, setLayoutConfig] = useState<LayoutConfig>({
        ripple: false,
        inputStyle: 'outlined',
        menuMode: 'static',
        colorScheme: 'light',
        theme: 'tailwind-light',
        scale: 12
    });
    useEffect(() => {
        const getAbility = async () => {
            const user = await supabase.auth.getUser();
            const { data: permissions, error } = await supabase.from('users_roles_permissions').select(`*`).eq('role', user.data.user?.app_metadata.role);
            const rules = permissions
                ?.map(({ role, subject, read, update, delete: delete_, create, import: import_, export: export_, print }) => {
                    let v = [{ read: read }, { update: update }, { delete: delete_ }, { create: create }, { import: import_ }, { export: export_ }, { print: print }];
                    console.log(v)
                    return v
                        .filter((action) => action[Object.keys(action)[0]])
                        .map((action_) => {
                            return {
                                action: Object.keys(action_)[0],
                                subject: subject
                            };
                        });
                })
                .flat();
            setPermissions(rules);
            console.log("permisssions", rules);
            ability.update(rules)
        };
        console.log("+++++++++++++++++++pathname", pathname)
        if (pathname !== '/') getAbility()
    }, [supabase, pathname])
    // useEffect(() => {
    //     const getSession = async () => {
    //         const { data, error } = await supabase.auth.getSession()
    //         if (data.session) {
    //             setSupaSession(data.session)
    //             console.log("~~~~~~~~~~~~~~~~~~~~~~~~~@@@@@@@@", data.session)
    //         }
    //     }
    //     getSession()
    // }, [])
    useEffect(() => {
        supabase
            .channel('schema-db-changes')
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'users_roles'
                },
                async (payload) => {
                    const { data, error } = await supabase.auth.getSession()
                    // console.log(payload, supaSession?.user.id)
                    if (data.session?.user.id === payload.new.user_id)
                        setTimeout(async () => {
                            console.log("Delayed for 1 second.");
                            const { data, error } = await supabase.auth.refreshSession()
                            console.log(data, error)
                            // Force refresh the page
                            window.location.reload();
                        }, 10000);
                }
            )
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'cases_comments'
                },
                (payload) => {
                    mutate('/test0/case_comments')
                    mutate('/chat/cases_comments_notifs')
                    mutate('/test0/cases_comments_notifs')
                    play()
                }

            )
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'users_profiles'
                },
                async (payload) => {
                    const { data, error } = await supabase.auth.getSession()
                    // console.log(payload, supaSession?.user.id)
                    if (data.session?.user.id === payload.new.user_id)
                        setTimeout(async () => {
                            console.log("Delayed for 1 second.");
                            const { data, error } = await supabase.auth.refreshSession()
                            console.log(data, error)
                            // Force refresh the page
                            window.location.reload();
                        }, 10000);
                }
            )
            .subscribe()
    }, [supabase])
    useEffect(() => { setTheme(layoutConfig.theme) }, [layoutConfig.theme])
    return (
        <html lang="fr" suppressHydrationWarning>
            <head>
                <link id="theme-css" href={`/themes/${theme}/theme.css`} rel="stylesheet"></link>
                {/* <script src="/tinymce/tinymce.min.js"></script> */}
                {/* <script src="/js/isBetween.min.js"></script> */}
            </head>
            {/* <PHProvider> */}
            <body className={inter.className}>
                <PrimeReactProvider value={{ locale: 'fr' }}>
                    <AuthProvider>
                        <AbilityContext.Provider value={ability}>
                            <ToastProvider>
                                <LayoutProvider>
                                    {/* <PostHogPageView /> */}
                                    {children}
                                </LayoutProvider>
                            </ToastProvider>
                        </AbilityContext.Provider>
                    </AuthProvider>
                </PrimeReactProvider>
            </body>
            {/* </PHProvider> */}
        </html>
    );
}

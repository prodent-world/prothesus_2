// "use client";

// import React, { createContext, useState, useEffect } from "react";
// import { Ability } from "@casl/ability";
// import { createClient } from "@/utils/supabase/client";

// export const AbilityContext = createContext(null);

// export const AbilityProvider = ({ userId, children }) => {
//     const [ability, setAbility] = useState(new Ability());
//     const supabase = createClient()
//     useEffect(() => {

//         const getAbility = async () => {
//             const user = await supabase.auth.getUser();

//             const { data: permissions, error } = await supabase.from('users_roles_permissions')
//                 .select(`*`).eq('role', user.data.user?.app_metadata.role)

//             const rules = permissions?.map(({ role, subject, read, update, delete_, create, import_, export_, print_ }) => {
//                 let v = [{read:read}, {update:update}, {delete:delete_}, {create:create}, {import:import_}, {export:export_}, {print:print_}];
//                 return v.filter((action)=>action[Object.keys(action)[0]]).map((action_) => {return {
//                     action: Object.keys(action_)[0],
//                         subject: subject,
//                 }});
//             }

//             ).flat();


//             return rules && rules.length
//                 ? new Ability(rules)
//                 : undefined;
//         };

//         if (user) {
//             getAbility().then((caslAbility) => {
//                 setAbility(caslAbility);
//             });
//         }
//     }, [userId]);

//     return (
//         <AbilityContext.Provider value={ability}>
//             {children}
//         </AbilityContext.Provider>
//     );
// };
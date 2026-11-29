'use client;';
import { createMongoAbility, Ability, defineAbility } from '@casl/ability';
// TODO get user permissions from localstorage or api
// and generate the casl abilities

export default createMongoAbility();

// can('read', 'Prothesus');
// can('read', 'Actes');
// can('read', 'Tarifs des soins');
// can('read', 'Cas');
// can('read', 'Tous');
// can('read', 'Nouveaux');
// can('read', 'En cours');
// can('read', 'Terminés');
// can('read', 'Paiements');
// can('read', 'Général');
// can('read', 'Toutes');
// can('read', 'Paramètres');
// can('add', 'Commentaires');
// // can("read", "ProDents");
// can('read', 'Rendez-Vous');
// can('update', 'Missions');
// can('delete', 'Missions');
// can('read', 'Laboratoires');
// can('read', 'Cliniques');
// can('read', 'Utilisateurs');
// can('read', 'Commandées');
// can('read', 'Tableau de bord');

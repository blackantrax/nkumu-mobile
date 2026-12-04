# NKUMU mobile : vérifications avant distribution

## Environnement reproductible

- Node.js 24 et Expo SDK 58. Ne pas mélanger des versions Expo, React et React Native d'autres SDK.
- Installer avec `npm ci`. Toute modification de dépendance doit conserver un `package-lock.json` cohérent.
- Suivre la [procédure officielle Expo](https://docs.expo.dev/workflow/upgrading-expo-sdk-walkthrough/) lors des prochaines mises à jour.
- Avant une demande de fusion, exécuter :

  ```sh
  npm ci
  npm run verify:dependencies
  npx --yes expo-doctor@1.21.9
  npm run typecheck
  npm run bundle:android
  npm run bundle:ios
  npm audit --omit=dev --audit-level=high
  ```

- Ne pas lancer `npm audit fix --force` : au 4 décembre 2026, npm propose un retour à Expo 52 pour des alertes modérées d'une dépendance utilisée par le calcul d'empreinte d'Expo. Suivre la correction amont et refaire l'audit à chaque mise à jour.
- Les commandes de bundle ne fabriquent ni APK ni IPA, et ne valident pas l'exécution sur appareil.

## Conditions de sortie

1. Remplacer la connexion de démonstration par la véritable authentification NKUMU, avec confirmation requise, stockage de session sécurisé et déconnexion vérifiée.
2. Brancher le catalogue approuvé et un vrai moteur audio. Vérifier Lecture/Pause, changement de piste, reprise et erreurs réseau sur appareils. Les contrôles actuels ne garantissent pas l'émission de son.
3. Vérifier l'accès propriétaire au projet Expo, le compte Apple Developer et Google Play Console, et l'association de l'identifiant `com.nkumu.music` aux applications voulues. Ne pas soumettre avec les identifiants fictifs présents dans le profil iOS.
4. Après validation des points précédents, construire le profil `preview` avec EAS pour un APK Android interne et des iPhone enregistrés. Pour TestFlight et Google Play interne, utiliser une build signée et les identifiants de leurs consoles. Voir [distribution interne Expo](https://docs.expo.dev/build/internal-distribution/) et [soumission aux stores](https://docs.expo.dev/deploy/submit-to-app-stores/).
5. Le projet ne demande plus l'accès au microphone et au stockage externe ni le mode audio de fond alors que ces fonctions ne sont pas implémentées. Réintroduire uniquement les permissions ou capacités justifiées et les tester sur appareil avant déclaration aux stores.

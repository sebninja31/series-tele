# series-tele

Carte Home Assistant : les affiches des prochains épisodes de vos séries (Trakt), un bandeau le jour de sortie et une notification à 18 h.

## Installation
1. Installer l'intégration **Trakt** (dylandoamaral/trakt-integration) depuis la Marketplace.
2. Ajouter dans `configuration.yaml`, puis redémarrer :

```yaml
trakt_tv:
  language: fr
  timezone: Europe/Paris
  sensors:
    upcoming:
      show:
        days_to_fetch: 30
        max_medias: 10

frontend:
  extra_module_url:
    - /local/series-tele.js
```

(Si une section `frontend:` existe déjà, y ajouter seulement `extra_module_url`.)

3. Ajouter l'intégration Trakt dans Appareils et services avec vos propres identifiants d'application Trakt.
4. Copier `series-tele.js` dans `/config/www/`.
5. Ajouter une vue de type « panneau » avec la carte :

```yaml
type: custom:series-tele
retour: /lovelace
```

6. Copier le contenu de `automatisation.yaml` dans `automations.yaml` et remplacer `telephone_1` et `telephone_2` par les noms de vos téléphones.

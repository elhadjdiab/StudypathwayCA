# StudyPathwayCA

Guides pour étudier au Canada, en Next.js et React. Le contenu vit dans le code : il n’y a pas de base de données.

## Lancer le site

```bash
npm install
npm run dev
```

Puis ouvre [http://localhost:3000](http://localhost:3000).

Avant un déploiement, définis `NEXT_PUBLIC_SITE_URL` (voir `.env.example`) pour que les liens canoniques, Open Graph et `sitemap.xml` pointent vers le vrai domaine.

L’ancien site statique est conservé dans `legacy/`.

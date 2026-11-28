/**
 * Registre centralisé des visuels ComeUp du portfolio.
 * Pour remplacer une miniature, modifier uniquement l'URL associée au service.
 */
export const PROFILE_IMAGE =
  "https://thumbor.comeup.com/vVLmQrF5PIGSY8nZxM4CqNvf0C8%3D/28x28/filters%3Aquality%2890%29%3Ano_upscale%28%29/user/0844a5f5-6a1b-495f-b122-10bee6ec7dab.png";

const SERVICE_THUMBNAILS: Record<string, string> = {
  "Automatisation business avec Make, Zapier et n8n": "https://thumbor.comeup.com/5J2ylMAck5bMpe-V6GsKWQInnXg%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-09-20/f7f4fe30-file-0000000060c881f49599187b8b278924-6aaf9990bd3d0.png",
  "Flyers, affiches, brochures et dépliants": "https://thumbor.comeup.com/0u3Ht-DkfMCVvjQWQdUA2deRqLk%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-09-20/eb2a1c8b-file-000000000a84820e8fe9baeee2895967-6aafd819d625c.png",
  "Plan 2D professionnel et meublé": "https://thumbor.comeup.com/rpG2QkadW8RC-7wxWZ44FWZ44Lk%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-11-26/143cd2bb-file-000000009d0081f4b09f345bcc9af788-6b08b62a3d50d.png",
  "Mise à jour et correction de site WordPress": "https://thumbor.comeup.com/-mFQ3mQ_EaVK-LLZ4VXwmtQTsDw%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-11-27/bb5b5fde-file-000000007f488246abbfd99a3af80f7b-6b093e8a74f60.png",
  "Formulaire PDF professionnel remplissable": "https://thumbor.comeup.com/xM2GL778dZ5FHklyo-l7nTNMRD0%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-11-27/c6f7d63e-file-00000000219082469fd6d883f516e04c-6b094128584cd.png",
  "Connexion Google Sheets et notifications automatisées": "https://thumbor.comeup.com/zDd3YJtNmDiTaTU-4xpn6_r2GpY%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-11-27/9a7ff7e2-file-00000000a27881f4ad7d5d7585a3591f-6b0943d8c9733.png",
  "Création de logo professionnel": "https://thumbor.comeup.com/J8XgAPNsYQ-HWbWbgsxVW1zKOfE%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-11-27/d709dae2-file-0000000092988210b968e2aae3ff07de-6b0945aea6de8.png",
  "Optimisation SEO pour Google": "https://thumbor.comeup.com/qmEPomNz4MqAcE4QOoIhR3wCuk8%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-09-21/22c52625-file-000000007f20821080fc2cf22ec67f7e-6ab094d0d88f4.png",
  "Recherche de mots-clés SEO": "https://thumbor.comeup.com/iz1ymIbqCx4fcDr58DgACGXPcxw%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-09-21/98ec2032-file-000000009558824698414c3bcf05cb9c-6ab09aef9559c.png",
  "Application mobile Android sur mesure": "https://thumbor.comeup.com/zTVjzo5zZ28xPfFPn5UOnZqVr0E%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-09-21/fc2da1c8-file-00000000705c820ebbae62d452b05790-6ab196eb343c3.png",
  "Optimisation Google Business Profile": "https://thumbor.comeup.com/uMDEtdN7ZSWzn32BP_MavZ2kkZA%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-09-21/2c392ace-file-00000000d1648210887f964b8b3ff135-6ab0a20cb711f.png",
  "Modèle 3D avec intelligence artificielle": "https://thumbor.comeup.com/d4NGYxKCByLdF91Zw-m3s-wNPec%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-11-27/c8c6cd9f-file-000000008bd48210a839c277e6a1f128-6b09495896e9f.png",
  "Étiquette et packaging professionnel": "https://thumbor.comeup.com/AjI1bqE1Gzt382-3x_95YZZQn6c%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-11-27/3e60f440-file-00000000a8308210b167dc10f1ee8be9-6b094c008e196.png",
  "Site web de restaurant avec menu et commande": "https://thumbor.comeup.com/cklfKQwpaO984CdCLWPBv5n3hg4%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-11-27/757337b5-file-000000007f7481f4bae31444aabadfcf-6b0957d695876.png",
  "Suppression de fond photo et fond transparent": "https://thumbor.comeup.com/LSLgdvuPHnglsB8jByKZ3XudXVM%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-11-27/d7e37377-file-00000000aaf081f49fba3fd509d03cab-6b0981bc6bae4.png",
  "Modification et correction de document PDF": "https://thumbor.comeup.com/0FkH5JrZBsQfICVddjBx5lv-0Nc%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-11-27/65380581-file-000000000cd482109b4b8ccd741fc21c-6b09855838bbf.png",
  "5 miniatures YouTube professionnelles": "https://thumbor.comeup.com/qxn338uGVFUN0T6wpsD2ta_lgwo%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-11-27/ab57afee-file-00000000f6a081f4bb890335067c9c67-6b098ba834fdd.png",
  "Création ou amélioration de CV professionnel": "https://thumbor.comeup.com/meD5efTGJAqim56sBch0vzYeQOE%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-11-27/80e6da85-file-00000000a7008210abfa6b6db18404f2-6b098f30a767b.png",
  "Site web professionnel, moderne et responsive": "https://thumbor.comeup.com/pOyRBOAaxIdkQ2mA36kM60bkBAc%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-11-27/d40e25c2-file-00000000885881f4b0ed959631c52c30-6b09dc6d6ed5e.png",
  "Landing page moderne": "https://thumbor.comeup.com/pW4hnZNlDnTBU1wJIs19Ol3KVLo%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-11-27/22b46c3d-file-00000000455481f4a096710727d69fa9-6b09e13839a66.png",
  "Fonctionnalité JavaScript personnalisée": "https://thumbor.comeup.com/5PQy92UYdhmFws-iF0rIJ55jgZM%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-11-27/ada4c4d3-file-00000000aef881f4b9fca51f8176a233-6b09e644931d9.png",
  "Boutique en ligne moderne et responsive": "https://thumbor.comeup.com/Sqb4aoifJsafzBV1MicwGggc3vA%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-11-27/1412056e-file-000000007ff081f4b32def98abcaea13-6b09e8d06825c.png",
  "Chatbot IA pour entreprise": "https://thumbor.comeup.com/v9X-U8eGig5giPSOzKQ_ACV3O-A%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-11-27/be7a0ad7-file-00000000dcc481f484ee2727b412bc0a-6b09eaeaf0820.png",
  "Agent IA personnalisé": "https://thumbor.comeup.com/WqCObxvC93f7oE1FhzcxG8fHO-0%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-11-27/7fd97b1a-file-00000000f9308246808d71ac5c0c9f37-6b09ed02d7249.png",
  "Automatisation de tâches avec Python": "https://thumbor.comeup.com/RMyB2C1UxhMtAwp1m53sFN4m89g%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-11-27/227cdc98-file-000000004ea881f4bcf3251912cd8e5e-6b09ef4f4aa6d.png",
  "Déploiement application web sur Railway ou Render": "https://thumbor.comeup.com/JfDUlVKc1cq1sAhIH71HrgNuecg%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-11-27/07bd2eee-file-000000000ddc81f4ac228bf6e07a0d6d-6b09f16fd55af.png",
  "Installation et configuration VPS Ubuntu": "https://thumbor.comeup.com/le3nRTlBUxrFJigSoIEOW-wU3_A%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-11-27/81f95643-file-00000000fc2081f48c476489face6680-6b09f76d13eab.png",
  "Installation et configuration VPS Linux": "https://thumbor.comeup.com/06AExQEhG6alCqiiM81EOgEeES4%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-11-27/82f576d1-file-00000000225081f4a48cc3a8d9819241-6b09fa57df6b1.png",
  "Affiche publicitaire professionnelle Photoshop": "https://thumbor.comeup.com/kDM9W8XZknSKrrrd1mpC5HMtuCs%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-11-27/907bcea2-file-00000000e1a0824387731df71f93b442-6b0a00f5f421d.png",
  "Script vidéo TikTok, Instagram et YouTube": "https://thumbor.comeup.com/_ajxceHRnPGE5O1PBX43uttEDeA%3D/390x219/filters%3Aformat%28webp%29%3Aquality%2890%29/uploads/media/picture/2026-11-27/8d2d4fd3-file-0000000078e0824388b77a788bc8d2b5-6b0a0330a0026.png"
};

export function getServiceThumbnail(title: string): string | undefined {
  return SERVICE_THUMBNAILS[title];
}

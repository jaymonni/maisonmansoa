// Maison Mansoa — choix manuel FR / EN, conservé sur toutes les pages.
(() => {
  const translations = {
    "Une jolie pochette à livre blanche aux fleurs délicates, cousue à la main et fermée par un lien vert. Elle protège vos lectures avec douceur lors de vos déplacements. Détails : pour livres de poche jusqu’à 2,5 cm d’épaisseur.": "A handmade white book sleeve with delicate flowers and a green tie. Protects your book on the go. Fits paperbacks up to 2.5 cm thick.",
    "Une besace pleine de douceur, confectionnée à la main en suédine taupe et velours côtelé vert d’eau. Son fermoir en forme de cœur et sa doublure fleurie lui donnent tout son charme. Détails : bandoulière réglable, poche intérieure, dimensions 23 × 20 × 8 cm. Pièce unique.": "A handmade satchel in taupe faux suede and seafoam corduroy, with a heart-shaped clasp and floral lining. Adjustable strap, inside pocket and dimensions of 23 × 20 × 8 cm. One of a kind.",
    "Une pochette à livre en velours côtelé vert et tissu fleuri, confectionnée à la main pour accompagner vos lectures. Elle protège aussi une liseuse de format adapté. Détails : pour livres de poche jusqu’à environ 2 cm d’épaisseur ; vérifiez les dimensions de votre liseuse.": "A handmade sleeve in green corduroy and floral fabric. Fits paperbacks up to approximately 2 cm thick and compatible e-readers. Check the dimensions of your device.",
    "Une pochette douce en velours côtelé vert d’eau et tissu fleuri multicolore, cousue à la main. Son rabat à nouer protège joliment vos lectures. Détails : pour livres de poche jusqu’à environ 2 cm d’épaisseur et liseuses de format adapté.": "A handmade sleeve in soft seafoam corduroy and multicoloured floral fabric, with a tie flap. Fits paperbacks up to approximately 2 cm thick and compatible e-readers.",
    "Une pochette à livre en velours côtelé rose, doublée de coton turquoise à petites fleurs. Cousue à la main, elle se ferme avec un lien pour maintenir votre livre en place. Détails : pièce unique ; vérifiez les dimensions de votre livre avant de choisir.": "A handmade pink corduroy sleeve lined in turquoise cotton with small flowers. A tie keeps your book in place. One of a kind. Check your book dimensions before ordering.",
    "Un sac bandoulière aux rayures rouges et blanches, inspiré de l’esprit basque. Confectionné à la main en petite série, il accompagne vos journées et vos escapades. Détails : pochon coulissant, doublure en coton, poche intérieure, bandoulière réglable non faite main ; 33 × 23 × 13 cm, jusqu’à 32 cm de haut pochon ouvert.": "A red and white striped Basque-inspired crossbody bag, handmade in small batches. Drawstring pouch, cotton lining, inside pocket and an adjustable, commercially made strap. 33 × 23 × 13 cm, up to 32 cm tall with the pouch open.",
    "Un sac bandoulière à l’esprit marin, avec ses rayures bleues et blanches et sa touche moutarde. Une création cousue à la main en petite série, pleine de fraîcheur au quotidien. Détails : pochon coulissant, doublure en coton, poche intérieure et bandoulière réglable ; 33 × 23 × 13 cm, jusqu’à 32 cm de haut pochon ouvert.": "A nautical crossbody bag with blue and white stripes and a mustard accent, handmade in small batches. Drawstring pouch, cotton lining, inside pocket and adjustable strap. 33 × 23 × 13 cm, up to 32 cm tall with the pouch open.",
    "Une touche d’évasion avec ce sac bandoulière kaki aux motifs hibiscus. Confectionné à la main en petite série, il offre un format pratique au quotidien. Détails : pochon coulissant, doublure en coton, poche intérieure, bandoulière réglable ; 33 × 23 × 13 cm, jusqu’à 32 cm de haut pochon ouvert. Existe aussi en mini.": "A khaki crossbody bag with hibiscus motifs, handmade in small batches. Drawstring pouch, cotton lining, inside pocket and adjustable strap. 33 × 23 × 13 cm, up to 32 cm tall with the pouch open. Also available in a mini size.",
    "Le Tropical Mini kaki apporte une touche d’évasion à vos sorties. Cousu à la main en petite série, son format compact accueille téléphone, portefeuille et clés. Détails : pochon coulissant, poche intérieure, doublure en coton fleuri, bandoulière réglable ; 22 × 16 × 11 cm, 23 cm de haut avec pochon. Motifs variables selon la découpe.": "A compact khaki crossbody bag, handmade in small batches, with room for a phone, wallet and keys. Drawstring pouch, inside pocket, floral cotton lining and adjustable strap. 22 × 16 × 11 cm, 23 cm tall with the pouch. Pattern placement varies.",
    "Le Vert Mini est un petit sac bandoulière cousu à la main, léger et facile à porter. Il garde téléphone, portefeuille et clés à portée de main. Détails : pochon coulissant, poche intérieure, doublure en coton fleuri, bandoulière réglable ; 22 × 16 × 11 cm, 23 cm de haut avec pochon. Motifs variables selon la découpe.": "A lightweight green mini crossbody bag, handmade with room for a phone, wallet and keys. Drawstring pouch, inside pocket, floral cotton lining and adjustable strap. 22 × 16 × 11 cm, 23 cm tall with the pouch. Pattern placement varies.",
    "Une pochette de lecture sobre et élégante, cousue à la main en velours côtelé vert sauge. Son bouton en bois et son élastique noir apportent une jolie touche naturelle. Détails : 20 × 13,5 cm ; pour livres de poche jusqu’à 2 cm d’épaisseur et liseuses de format adapté.": "A handmade sage-green corduroy sleeve with a wooden button and black elastic closure. 20 × 13.5 cm. Fits paperbacks up to 2 cm thick and compatible e-readers.",
    "Une pochette de lecture kaki, confectionnée à la main dans un style sobre et soigné. Son bouton vert nacré strié et sa fermeture élastique ajoutent une touche originale. Détails : 20 × 13,5 cm ; pour livres de poche jusqu’à 2 cm d’épaisseur et liseuses de format adapté.": "A handmade khaki sleeve with a ridged pearlescent green button and elastic closure. 20 × 13.5 cm. Fits paperbacks up to 2 cm thick and compatible e-readers.",
    "Une pochette à livre en velours côtelé beige et tissu provençal fleuri Souleiado, cousue à la main. Son joli nœud assorti maintient vos lectures à l’abri. Détails : 20 × 13,5 cm ; pour livres de poche jusqu’à 2 cm d’épaisseur et liseuses compatibles.": "A handmade beige corduroy sleeve with floral Souleiado Provençal fabric and a matching tie. 20 × 13.5 cm. Fits paperbacks up to 2 cm thick and compatible e-readers.",
    "Une pochette douce en velours côtelé vert amande et tissu fleuri, cousue à la main. Son nœud assorti protège vos lectures avec charme. Détails : 20 × 13,5 cm ; pour livres de poche jusqu’à 2 cm d’épaisseur et liseuses de format adapté.": "A handmade sleeve in soft almond-green corduroy and floral fabric with a matching tie. 20 × 13.5 cm. Fits paperbacks up to 2 cm thick and compatible e-readers.",
    "Une pochette à livre en velours côtelé beige sauge et tissu fleuri bordeaux, confectionnée à la main. Son nœud assorti apporte une jolie finition. Détails : 20 × 13,5 cm ; pour livres de poche jusqu’à 2 cm d’épaisseur et liseuses de format adapté.": "A handmade sleeve in sage-beige corduroy and burgundy floral fabric with a matching tie. 20 × 13.5 cm. Fits paperbacks up to 2 cm thick and compatible e-readers.",
    "Une pochette pleine de charme en velours côtelé bleu et tissu provençal Souleiado, cousue à la main. Son rabat à nouer garde vos lectures bien protégées. Détails : 20 × 13,5 cm ; pour livres de poche jusqu’à environ 2 cm d’épaisseur et liseuses de format adapté.": "A handmade blue corduroy sleeve with Souleiado Provençal fabric and a tie flap. 20 × 13.5 cm. Fits paperbacks up to approximately 2 cm thick and compatible e-readers.",
    "Une pochette lumineuse en velours côtelé rouge et tissu provençal Souleiado, confectionnée à la main. Son rabat à nouer protège vos lectures avec élégance. Détails : 20 × 13,5 cm ; pour livres de poche jusqu’à environ 2 cm d’épaisseur et liseuses de format adapté.": "A handmade red corduroy sleeve with Souleiado Provençal fabric and a tie flap. 20 × 13.5 cm. Fits paperbacks up to approximately 2 cm thick and compatible e-readers.",
    "Une pochette cousue à la main pour garder téléphone et clé de casier accessibles dans le sac à dos. Sa sangle à deux pinces se fixe à l’intérieur de nombreux sacs, notamment de type Eastpak. Détails : 22 × 11 cm, attache et porte-clé intégrés ; vérifiez la taille du téléphone. Téléphone et clé non fournis.": "A handmade pouch that keeps your phone and locker key within reach. Its two-clip strap attaches inside many backpacks, including Eastpak-style bags. 22 × 11 cm, with integrated attachment and keyring. Check your phone dimensions. Phone and key not included.",
    "Une trousse panière en coton, cousue à la main, qui reste ouverte pour garder vos essentiels à portée de main. Parfaite pour le maquillage, les bijoux ou les petits accessoires du quotidien. Détails : tissu extérieur et doublure en coton ; dimensions 12 × 12 × 12 cm.": "A handmade cotton basket that stays open to keep makeup, jewellery or small accessories within easy reach. Cotton outer fabric and lining. 12 × 12 × 12 cm.",
    "Pochettes à livre homme": "Men’s book sleeves",
    "Pochettes téléphone": "Phone pouches",
    "Favoris": "Favourites",
    "Mes favoris": "My favourites",
    "Voir mes favoris": "View my favourites",
    "Ajouter aux favoris": "Add to favourites",
    "Retirer des favoris": "Remove from favourites",
    "Mentions légales": "Legal notice",
    "Confidentialité": "Privacy policy",
    "CGV": "Terms of sale",
    "Retours": "Returns",
    "Notre histoire ♡": "Our story ♡",
    "← Retour à l’accueil": "← Back to home",
    "Découvrir notre histoire →": "Discover our story →",
    "Voir nos créations →": "Browse our creations →",
    "Découvrir la boutique →": "Explore the shop →",
    "Une histoire de tissus, de passion et de cœur": "A story of fabric, passion and heart",
    "Derrière Maison Mansoa se cache une passion pour la couture, une histoire de famille et l'envie de transmettre du bonheur à travers des créations faites main.": "Behind Maison Mansoa are a love of sewing, a family story and a wish to share joy through handmade creations.",
    "De nouvelles créations arrivent bientôt.": "New creations are coming soon.",
    "À calculer": "To be calculated",
    "Poids emballé à confirmer pour un ou plusieurs articles : livraison non calculable.": "Shipping cannot be calculated until the packed weight of one or more items is confirmed.",
    "Colis de plus de 500 g : tarif de livraison à confirmer.": "Shipping rates for parcels over 500 g must be confirmed.",
    "Estimation pour un colis de 500 g maximum, emballage de 25 g inclus. Aucun paiement possible actuellement.": "Estimate for a parcel up to 500 g, including 25 g of packaging. Online payment is currently unavailable.",
    "Estimation pour un seul colis jusqu'à 500 g.": "Estimate for one parcel up to 500 g.",
    "Une question ? Parlons-en !": "Have a question? Let’s talk!",
    "Écrivez-nous": "Write to us",
    "Vous souhaitez un renseignement sur un article ou une création ? N'hésitez pas à nous écrire.": "If you have a question about an item or a creation, we’d love to hear from you.",
    "Une question sur une création, ses dimensions ou sa livraison ? Nous serons ravis de vous renseigner et de vous accompagner dans votre découverte de Maison Mansoa.": "Have a question about an item, its dimensions or shipping? We’ll be happy to help.",
    "Des créations faites avec le cœur": "Creations made with care",
    "Pour connaître les dimensions, les matières et voir les photos, rendez-vous sur la fiche de chaque création.": "See each product page for dimensions, materials and photos.",
    "Consulter les informations de livraison →": "View shipping information →",
    "✉ Écrire un message": "✉ Write a message",
    "Écrire un message": "Write a message",
    "Écrire à Maison Mansoa": "Write to Maison Mansoa",
    "Un petit mot à Maison Mansoa ♡": "A little note to Maison Mansoa ♡",
    "Votre prénom": "Your first name",
    "Votre e-mail": "Your email",
    "Votre message": "Your message",
    "Préparer mon e-mail →": "Compose my email →",
    "Envoyer mon message →": "Send my message →",
    "Revenez avec le même navigateur pour lire la réponse.": "Return using the same browser to read the reply.",
    "Confidentialité de la messagerie": "Messaging privacy",
    "Bonjour et bienvenue chez Maison Mansoa ♡ Posez votre question, nous vous répondrons dès que possible, même si nous ne sommes pas disponibles immédiatement.": "Welcome to Maison Mansoa ♡ Leave us a question and we’ll reply as soon as we can.",
    "Vous pouvez aussi nous laisser un message grâce au bouton « Écrire un message » en bas de la page. Pour lire la réponse, revenez sur cette page avec le même navigateur.": "You can also use the “Write a message” button at the bottom of the page. Return to this page in the same browser to read our reply.",
    "Vous pouvez aussi nous laisser un message grâce au bouton « Écrire un message » en bas de la page. Réponse par e-mail dès que possible.": "You can also use the “Write a message” button at the bottom of the page. We’ll reply by email as soon as possible.",
    "Posez votre question ici. Votre application de messagerie s'ouvrira pour envoyer le message par e-mail. Ce service n'est pas un chat en direct.": "Enter your question here. Your email app will open to send the message. This service is not a live chat.",
    "Aucune donnée n'est enregistrée sur ce site. L'envoi se fait depuis votre messagerie.": "This form does not save your data on the site. Your email app sends the message.",
    "Connexion…": "Connecting…",
    "Nous vous répondrons dès que possible.": "We’ll reply as soon as possible.",
    "Lecture indisponible.": "Messages are unavailable.",
    "Messagerie indisponible pour le moment. Contactez-nous par e-mail.": "Messaging is currently unavailable. Please contact us by email.",
    "Utilisez une fenêtre privée pour tester comme visiteur.": "Use a private browsing window to test as a visitor.",
    "Message envoyé. Revenez ici pour lire notre réponse.": "Message sent. Come back here to read our reply.",
    "Envoi impossible. Réessayez dans quelques instants.": "Could not send your message. Please try again in a moment.",
    "Livraison de vos créations": "Shipping your creations",
    "France et Europe": "France and Europe",
    "Outre-mer et international": "Overseas and international shipping",
    "Colissimo est disponible pour les destinations suivantes :": "Colissimo is available for the following destinations:",
    "Une question sur la livraison ?": "Have a shipping question?",
    "Consultez notre page Contact →": "Visit our contact page →",
    "Conditions générales de vente": "Terms and conditions of sale",
    "Retours et rétractation": "Returns and right of withdrawal",
    "Réclamations et médiation": "Complaints and mediation",
    "Pochette à livre à fleurs": "Floral book sleeve",
    "Sac besace bandoulière taupe et vert d’eau": "Taupe and seafoam crossbody satchel",
    "Pochette à livre en velours côtelé": "Corduroy book sleeve",
    "Sac bandoulière à rayures blanc et rouge, esprit basque": "Red and white striped Basque-style crossbody bag",
    "Sac bandoulière à rayures bleu et blanc, esprit marin": "Blue and white striped nautical crossbody bag",
    "Sac bandoulière kaki à motifs hibiscus": "Khaki hibiscus-print crossbody bag",
    "Sac bandoulière Tropical Mini kaki": "Khaki Tropical Mini crossbody bag",
    "Sac bandoulière Vert Mini": "Green Mini crossbody bag",
    "Pochette à livre homme en velours côtelé vert sauge": "Men’s sage-green corduroy book sleeve",
    "Pochette à livre homme kaki": "Men’s khaki book sleeve",
    "Pochette à livre ou liseuse en velours côtelé beige et tissu provençal Souleiado": "Beige corduroy and Souleiado Provençal print book or e-reader sleeve",
    "Pochette à livre ou liseuse en velours côtelé vert amande et tissu fleuri": "Almond-green corduroy and floral fabric book or e-reader sleeve",
    "Pochette à livre ou liseuse en velours côtelé beige sauge et tissu fleuri bordeaux": "Sage-beige corduroy and burgundy floral fabric book or e-reader sleeve",
    "Pochette à livre ou liseuse en velours côtelé bleu et tissu provençal Souleiado": "Blue corduroy and Souleiado Provençal print book or e-reader sleeve",
    "Pochette à livre ou liseuse en velours côtelé rouge et tissu provençal Souleiado": "Red corduroy and Souleiado Provençal print book or e-reader sleeve",
    "Pochette téléphone pour sac à dos avec porte-clé": "Backpack phone pouch with keyring",
    "Pochette téléphone rose pour sac à dos avec porte-clé": "Pink backpack phone pouch with keyring",
    "Pochette téléphone verte pour sac à dos avec porte-clé": "Green backpack phone pouch with keyring",
    "Trousse panière en coton faite main": "Handmade cotton fabric basket",
    "CRÉATIONS FAITES MAIN":"HANDMADE CREATIONS",
    "Livraison":"Shipping","Vos créations, où que vous soyez.":"Your handmade creations, wherever you are.","Nous préparons la livraison en France, en Europe et à l'international. Les destinations, les tarifs et les délais seront précisés avant l'ouverture des commandes.":"We are preparing shipping to France, Europe and worldwide. Destinations, rates and delivery times will be confirmed before orders open.","France":"France","Europe":"Europe","International":"Worldwide","Les commandes et le paiement en ligne ne sont pas encore disponibles.":"Orders and online payments are not available yet.",
    "France · Mondial Relay : 4,50 €":"France · Mondial Relay: €4.50",
    "France · Colissimo domicile : 8,50 €":"France · Colissimo home delivery: €8.50",
    "Belgique, Luxembourg, Pays-Bas : 5,50 €":"Belgium, Luxembourg, Netherlands: €5.50",
    "Espagne, Portugal, Italie : 7,50 €":"Spain, Portugal, Italy: €7.50",
    "Pologne : 8,50 €":"Poland: €8.50",
    "Livraison Mondial Relay en point relais pour les pays européens indiqués. Prix avec emballage inclus, pour un colis de 500 g maximum. Autres destinations : tarifs à venir.":"Mondial Relay pickup-point delivery for the listed European countries. Packaging included, for parcels up to 500 g. Other destinations: rates coming soon.",
    "Livraison Mondial Relay en point relais pour les pays européens indiqués. Colissimo disponible pour les destinations suivantes :":"Mondial Relay pickup-point delivery for the listed European countries. Colissimo is available for the following destinations:",
    "Outre-mer OM1 · Colissimo : 9,50 €":"French overseas zone OM1 · Colissimo: €9.50",
    "Outre-mer OM2 · Colissimo : 10,50 €":"French overseas zone OM2 · Colissimo: €10.50",
    "Europe UE / Suisse · Colissimo : 16,00 €":"EU / Switzerland · Colissimo: €16.00",
    "Royaume-Uni · Colissimo : 20,00 €":"United Kingdom · Colissimo: €20.00",
    "Monde zone B · Colissimo : 25,00 €":"Worldwide zone B · Colissimo: €25.00",
    "Monde zone C · Colissimo : 36,50 €":"Worldwide zone C · Colissimo: €36.50",
    "Prix avec emballage compris pour un seul colis de 500 g maximum. Destination et zone à confirmer avant expédition. Taxes et frais de douane éventuels non compris.":"Prices include packaging for one parcel up to 500 g. Destination and shipping zone must be confirmed before dispatch. Any customs duties and taxes are excluded.",
    "Pays ou zone de livraison":"Shipping country or zone",
    "Mode de livraison":"Shipping method",
    "Livraison, emballage compris":"Shipping, packaging included",
    "Total estimé":"Estimated total",
    "À confirmer":"To be confirmed",
    "France métropolitaine":"Mainland France",
    "Belgique / Luxembourg / Pays-Bas":"Belgium / Luxembourg / Netherlands",
    "Espagne / Portugal / Italie":"Spain / Portugal / Italy",
    "Pologne":"Poland",
    "Outre-mer — zone OM1":"French overseas — zone OM1",
    "Outre-mer — zone OM2":"French overseas — zone OM2",
    "Autres pays UE / Suisse":"Other EU countries / Switzerland",
    "Royaume-Uni":"United Kingdom",
    "Monde — zone B":"Worldwide — zone B",
    "Monde — zone C":"Worldwide — zone C",
    "Autre destination / zone inconnue":"Other destination / unknown zone",
    "Mondial Relay — point relais":"Mondial Relay — pickup point",
    "Colissimo — domicile":"Colissimo — home delivery",
    "Colissimo — outre-mer":"Colissimo — overseas",
    "Colissimo — international":"Colissimo — international",
    "Tarif à confirmer":"Rate to be confirmed",
    "Ajoutez une création pour estimer la livraison.":"Add a product to estimate shipping.",
    "Poids emballé à confirmer : tarif et total de livraison non calculables pour ce panier.":"Packed weight to be confirmed: shipping and total cannot be calculated for this basket.",
    "Destination à confirmer avant de calculer la livraison.":"Destination must be confirmed before calculating shipping.",
    "Estimation pour un sac emballé de 500 g maximum. Aucun paiement possible actuellement.":"Estimate for one packaged bag up to 500 g. Online payment is not currently available.",
    "Guadeloupe, Martinique, Guyane, Réunion, Mayotte et autres territoires OM1":"Guadeloupe, Martinique, French Guiana, Réunion, Mayotte and other OM1 territories",
    "Nouvelle-Calédonie, Polynésie française, Wallis-et-Futuna":"New Caledonia, French Polynesia, Wallis and Futuna",
    "Norvège, Maghreb et Europe hors UE (zone B)":"Norway, North Africa and non-EU Europe (zone B)",
    "Canada, États-Unis et autres destinations (zone C)":"Canada, United States and other destinations (zone C)",
    "Outre-mer (Guadeloupe, Martinique, Guyane, Réunion, Mayotte…) · Colissimo économique : 9,50 €":"French overseas (Guadeloupe, Martinique, French Guiana, Réunion, Mayotte…) · Economy Colissimo: €9.50",
    "Nouvelle-Calédonie, Polynésie française, Wallis-et-Futuna · Tarif à confirmer":"New Caledonia, French Polynesia, Wallis and Futuna · Rate to be confirmed",
    "Norvège, Maghreb, Europe hors UE (zone B) · Colissimo : 25,00 €":"Norway, North Africa, non-EU Europe (zone B) · Colissimo: €25.00",
    "Autres pays (zone C) · Colissimo : 36,50 €":"Other countries (zone C) · Colissimo: €36.50",
    "Livraison en France et à l'international":"Shipping in France and worldwide",
    "Découvrez nos modes de livraison, destinations et tarifs.":"Discover our shipping methods, destinations and rates.",
    "Consulter les tarifs de livraison →":"View shipping rates →",
    "Livraison et tarifs":"Shipping and rates",
    "← Retour à la boutique":"← Back to the shop",
    "← Retour aux créations":"← Back to creations",
    "Accueil":"Home",
    "Boutique":"Shop",
    "Notre histoire":"Our story",
    "Trier par":"Sort by",
    "Couleur (A à Z)":"Color (A to Z)",
    "Couleur (Z à A)":"Color (Z to A)",
    "Les dernières créations":"Latest creations",
    "Découvrez nos dix créations les plus récentes.":"Discover our ten latest creations.",
    "Voir toute la boutique →":"Explore the full shop →",
    "Collections de la boutique":"Shop collections",
    "Sacs":"Bags",
    "Pochettes à livre":"Book sleeves",
    "Trousses panières":"Fabric baskets",
    "Ordre de présentation":"Featured order",
    "Prix croissant":"Price: low to high",
    "Prix décroissant":"Price: high to low",
    "Nom (A à Z)":"Name (A to Z)",
    "Couleur":"Color",
    "Toutes les couleurs":"All colors",
    "Contact":"Contact",
    "Navigation principale":"Main navigation",
    "Échangeons":"Get in touch",
    "Une question ?":"Have a question?",
    "Une question sur une création, ses dimensions ou sa livraison ? Maison Mansoa sera ravie de vous renseigner.":"A question about a creation, its dimensions or delivery? Maison Mansoa will be happy to help.",
    "Informations de contact":"Contact information",
    "Nous contacter":"Contact us",
    "Notre adresse de contact sera bientôt disponible ici.":"Our contact email address will be available here soon.",
    "Le formulaire de contact sera ajouté une fois la messagerie de la boutique prête.":"A contact form will be added once the shop's email service is ready.",
    "À propos des créations":"About our creations",
    "Chaque pièce est confectionnée à la main avec soin. Retrouvez les photos et les caractéristiques sur les fiches produits.":"Every piece is carefully handmade. Find photos and details on each product page.",
    "Découvrir les créations →":"Discover creations →",
    "Informations de livraison →":"Shipping information →",
    "Panier":"Cart","Des créations textiles uniques,":"Unique handmade textile creations,",
    "cousues avec amour.":"sewn with love.",
    "La boutique":"The boutique","Les créations":"Our creations","Toutes nos créations":"All our creations",
    "Tout voir":"View all","Protège-livres":"Book sleeves","Sacs":"Bags",
    "Pochettes":"Pouches","Trousses":"Cases",
    "De nouvelles créations arrivent bientôt dans cette catégorie.":"New creations are coming soon in this category.",
    "✦ Fait main":"✦ Handmade","♡ Pièces uniques":"♡ One-of-a-kind pieces",
    "✿ Imaginé avec passion":"✿ Created with passion",
    "Un peu de nous":"Our story","La beauté des choses faites main.":"The beauty of handmade things.",
    "Chez Maison Mansoa, chaque accessoire est imaginé, coupé et cousu avec soin. Des tissus choisis avec le cœur, pour des pièces qui vous ressemblent.":"At Maison Mansoa, every accessory is designed, cut and sewn with care. Fabrics chosen with love, for pieces as unique as you.",
    "Coudre, rêver, créer ♡":"Sew, dream, create ♡",
    "Créations textiles faites main":"Handmade textile creations",
    "Retour en haut ↑":"Back to top ↑","Retour à la boutique ↑":"Back to the boutique ↑",
    "Votre panier":"Your cart","Votre panier est vide.":"Your cart is empty.",
    "Total":"Total","Commande bientôt disponible":"Checkout coming soon",
    "Le paiement en ligne n'est pas encore activé.":"Online payment is not yet available.",
    "Ajouter au panier":"Add to cart","Retirer":"Remove","Pièce unique":"One of a kind",
    "Disponible":"Available","Vendu":"Sold",
    "Pochette protège-livre fleurie":"Floral book sleeve",
    "Sac bandoulière style besace à rabat":"Flap crossbody bag",
    "Pochette protège-livre confectionnée à la main.":"Handmade book sleeve.",
    "Sac bandoulière style besace à rabat, confectionné à la main.":"Handmade flap crossbody bag.",
    "← Toutes les créations":"← All creations",
    "← Retour aux sacs":"← Back to bags",
    "← Retour aux protège-livres":"← Back to book sleeves",
    "← Retour aux pochettes":"← Back to pouches",
    "← Retour aux trousses":"← Back to cases",
    "Voir les autres sacs →":"See more bags →",
    "Voir les autres protège-livres →":"See more book sleeves →",
    "Voir les autres pochettes →":"See more pouches →",
    "Voir les autres trousses →":"See more cases →",
    "Découvrir les autres créations →":"Discover more creations →",
    "Une création singulière, réalisée avec soin et passion.":"A unique creation, crafted with care and passion.",
    "Chargement de la création…":"Loading creation…",
    "Caractéristiques":"Details","Type de création":"Product type",
    "Matières":"Materials","Tissu principal":"Main fabric",
    "Dimensions":"Dimensions","Fabrication":"Made by",
    "Référence":"Reference","Sac":"Bag","Protège-livre":"Book sleeve",
    "Pochette":"Pouch","Trousse":"Case","Suédine":"Faux suede",
    "Velours côtelé":"Corduroy","Confection artisanale":"Handmade",
    "♡ Confectionné à la main":"♡ Handmade",
    "✿ Préparé avec soin":"✿ Packed with care",
    "⌂ Expédition depuis la France":"⌂ Ships from France",
    "Création introuvable":"Creation not found",
    "Cette création n'est plus disponible ou l'adresse est incorrecte.":"This creation is no longer available or the address is incorrect.",
    "Retour à la boutique":"Back to the boutique"
  };
  const entries = Object.entries(translations).sort((a,b)=>b[0].length-a[0].length);
  const original = new WeakMap();
  let language = localStorage.getItem("mansoaLanguage") === "en" ? "en" : "fr";
  let busy = false;
  function translate(value) {
    if (Object.prototype.hasOwnProperty.call(translations,value)) return translations[value];
    if (value.endsWith(" + livraison à confirmer")) {
      return value.replace(" + livraison à confirmer", " + shipping to be confirmed");
    }
    if (/^Référence (PL|SAC|POC|TR)\d+/.test(value)) return value.replace(/^Référence/, "Reference");
    if (/^Longueur : /.test(value)) return value.replaceAll("Longueur :", "Length:").replaceAll("Hauteur :", "Height:").replaceAll("Largeur :", "Width:");
    if (/^Afficher la photo /.test(value)) return value.replace("Afficher la photo ", "Show photo ");
    if (/^Agrandir la photo/.test(value)) return "Enlarge product photo";
    if (/^Voir /.test(value)) {
      for (const [fr,en] of entries) if (value.includes(fr)) return value.replace(fr,en).replace(/^Voir /,"View ");
    }
    return value;
  }
  function visit(root) {
    if (root.nodeType === Node.TEXT_NODE) {
      if (!root.nodeValue.trim() || root.parentElement?.closest("script,style")) return;
      if (!original.has(root)) original.set(root,root.nodeValue);
      const fr = original.get(root);
      const trimmed = fr.trim();
      const result = language === "en" ? translate(trimmed) : trimmed;
      const leading = fr.match(/^\s*/)?.[0] || "";
      const trailing = fr.match(/\s*$/)?.[0] || "";
      const next = leading + result + trailing;
      if (root.nodeValue !== next) root.nodeValue = next;
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;
    if (root.nodeType === Node.ELEMENT_NODE && root.matches("script,style")) return;
    if (root.nodeType === Node.ELEMENT_NODE) {
      for (const attr of ["aria-label","alt","title","placeholder"]) {
        if (!root.hasAttribute(attr)) continue;
        const key = "__mansoaOriginal_"+attr;
        if (!root.hasAttribute("data-"+key)) root.setAttribute("data-"+key,root.getAttribute(attr));
        const fr = root.getAttribute("data-"+key);
        const en = language === "en" ? translate(fr) : fr;
        if (root.getAttribute(attr)!==en) root.setAttribute(attr,en);
      }
    }
    for (const child of Array.from(root.childNodes)) visit(child);
  }
  function update() {
    if (busy) return;
    busy = true;
    observer.disconnect();
    document.documentElement.lang = language;
    document.querySelectorAll(".language-switch button").forEach(button => {
      const selected = button.dataset.lang === language;
      button.setAttribute("aria-pressed",String(selected));
      button.classList.toggle("active",selected);
    });
    visit(document.body);
    observer.observe(document.body,{childList:true,subtree:true,characterData:true});
    busy = false;
  }
  // Ne traiter que les éléments modifiés : rescanner toute la page à chaque
  // changement du panier pouvait bloquer le navigateur.
  const observer = new MutationObserver(records => {
    if (busy) return;
    busy = true;
    observer.disconnect();
    try {
      for (const record of records) {
        if (record.type === "childList") {
          for (const node of record.addedNodes) {
            if (node.nodeType === Node.TEXT_NODE) original.delete(node);
            visit(node);
          }
        } else if (record.type === "characterData") {
          const node = record.target;
          if (node.nodeType !== Node.TEXT_NODE) continue;
          // Le texte vient d'être actualisé par le panier ou une fiche produit.
          original.set(node, node.nodeValue);
          visit(node);
        }
      }
    } finally {
      observer.observe(document.body,{childList:true,subtree:true,characterData:true});
      busy = false;
    }
  });
  document.addEventListener("click",event => {
    const button = event.target.closest(".language-switch button");
    if (!button) return;
    language = button.dataset.lang === "en" ? "en" : "fr";
    localStorage.setItem("mansoaLanguage",language);
    update();
  });
  document.addEventListener("DOMContentLoaded",update);
})();

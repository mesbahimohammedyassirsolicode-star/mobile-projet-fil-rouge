/**
 * Script Node.js de concatenation modulaire des chapitres du rapport.
 * Usage : node concat-chapitres.js
 *
 * Les liens relatifs des chapitres sont écrits par rapport au dossier
 * chapitres/ : ../../ vise le dossier sprint-0/, ../ vise le dossier
 * rapport/. Le fichier consolidé étant généré à la racine de rapport/,
 * le script réécrit ces préfixes pour qu'ils restent valides.
 */

const fs = require('fs');
const path = require('path');

const chapitresDir = path.join(__dirname, 'chapitres');
const outputFile = path.join(__dirname, 'rapport-smart-tourism.md');

console.log('--- Compilation du Rapport de Projet ---');

if (!fs.existsSync(chapitresDir)) {
  console.error(`Erreur : Le dossier "${chapitresDir}" n'existe pas.`);
  process.exit(1);
}

// Lire tous les fichiers .md du dossier chapitres, en ignorant README.md
const files = fs.readdirSync(chapitresDir)
  .filter(file => file.endsWith('.md') && file.toLowerCase() !== 'readme.md')
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

if (files.length === 0) {
  console.warn('Attention : Aucun chapitre Markdown trouve a compiler.');
  process.exit(0);
}

console.log(`Chapitres detectes (${files.length}) :`);
files.forEach((file, index) => {
  console.log(`  ${index + 1}. ${file}`);
});

// Lire les chapitres et leurs titres pour le sommaire
const chapters = files.map(file => {
  const raw = fs.readFileSync(path.join(chapitresDir, file), 'utf-8').trim();
  const title = (raw.split('\n')[0] || file).replace(/^#\s*/, '');
  const content = raw
    .split('](../../').join('](§UP§/')
    .split('](../').join('](./')
    .split('](§UP§/').join('](../');
  return { file, title, content };
});

// En-tête global du rapport
let content = `# Rapport de Projet : Smart Tourism

**OFPPT — La Voie de l'Avenir · SOLICODE**
**Filière :** Développement Mobile
**Réalisée par :** Mohammed Yassir Mesbahi
**Encadré par :** M. ESSARRAJ Fouad

> Document consolidé généré automatiquement à partir des chapitres modulaires.
> Date de génération : ${new Date().toISOString().split('T')[0]}

> **Statut du document :** ce rapport présente le périmètre complet visé et distingue les éléments planifiés de ceux réellement réalisés. Le MVP n'est pas terminé.

## Sommaire

${chapters.map(chapter => `- ${chapter.title}`).join('\n')}

---

`;

// Concaténer chaque chapitre
chapters.forEach((chapter, index) => {
  content += chapter.content + '\n\n';
  if (index < chapters.length - 1) {
    content += '---\n\n';
  }
});

// Écrire le fichier consolidé
fs.writeFileSync(outputFile, content, 'utf-8');

console.log(`Succes : Rapport compile avec succes dans "${path.basename(outputFile)}" !`);

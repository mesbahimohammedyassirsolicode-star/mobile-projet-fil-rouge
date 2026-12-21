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
const outputFile = path.join(__dirname, 'rapport.md');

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

// En-tête global du rapport
let content = `# Rapport de Projet : Smart Tourism

> Document consolidé généré automatiquement.

> Date de génération : ${new Date().toISOString().split('T')[0]}

`;

// Concaténer chaque chapitre, en réécrivant les liens relatifs
// pour le fichier généré à la racine de rapport/
files.forEach(file => {
  const filePath = path.join(chapitresDir, file);
  const chapterContent = fs.readFileSync(filePath, 'utf-8').trim()
    .split('](../../').join('](§UP§/')
    .split('](../').join('](')
    .split('](§UP§/').join('](../');
  content += chapterContent + '\n\n';
});

// Écrire le fichier consolidé
fs.writeFileSync(outputFile, content.trim() + '\n', 'utf-8');

console.log(`Succes : Rapport compile avec succes dans "${path.basename(outputFile)}" !`);

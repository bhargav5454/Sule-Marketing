/**
 * flatten-rsc.js
 *
 * Next.js 16 static export writes RSC payloads as:
 *   cookie-policy/__next.cookie-policy/__PAGE__.txt
 *
 * But the browser's client-side router requests them as:
 *   cookie-policy/__next.cookie-policy.__PAGE__.txt   (dot-separated)
 *
 * This script walks the dist directory, finds every __next.* directory,
 * and copies its children as dot-joined sibling files so a plain static
 * server (e.g. `npx serve`) can resolve them.
 */

const fs = require('fs');
const path = require('path');

const DIST = path.resolve(__dirname, '..', 'dist');

let created = 0;

function walk(dir) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory() && entry.name.startsWith('__next.')) {
      // This is an RSC segment directory – flatten its children
      flattenDir(dir, entry.name, fullPath);
      // Still recurse into it in case there are nested __next.* dirs
      walk(fullPath);
    } else if (entry.isDirectory()) {
      walk(fullPath);
    }
  }
}

function flattenDir(parentDir, segmentName, segmentDir) {
  const children = fs.readdirSync(segmentDir, { withFileTypes: true });

  for (const child of children) {
    const childPath = path.join(segmentDir, child.name);

    if (child.isFile()) {
      // __next.cookie-policy/__PAGE__.txt  →  __next.cookie-policy.__PAGE__.txt
      const flatName = `${segmentName}.${child.name}`;
      const flatPath = path.join(parentDir, flatName);

      if (!fs.existsSync(flatPath)) {
        fs.copyFileSync(childPath, flatPath);
        created++;
      }
    } else if (child.isDirectory()) {
      // Recursively flatten nested segment dirs
      // e.g. __next.entries/[slug]/__PAGE__.txt → __next.entries.[slug].__PAGE__.txt
      flattenNested(parentDir, segmentName, child.name, path.join(segmentDir, child.name));
    }
  }
}

function flattenNested(parentDir, prefix, dirName, dirPath) {
  const children = fs.readdirSync(dirPath, { withFileTypes: true });

  for (const child of children) {
    const childPath = path.join(dirPath, child.name);

    if (child.isFile()) {
      const flatName = `${prefix}.${dirName}.${child.name}`;
      const flatPath = path.join(parentDir, flatName);

      if (!fs.existsSync(flatPath)) {
        fs.copyFileSync(childPath, flatPath);
        created++;
      }
    } else if (child.isDirectory()) {
      flattenNested(parentDir, `${prefix}.${dirName}`, child.name, childPath);
    }
  }
}

console.log(`Flattening RSC payloads in ${DIST}...`);
walk(DIST);
console.log(`Done. Created ${created} flattened RSC file(s).`);

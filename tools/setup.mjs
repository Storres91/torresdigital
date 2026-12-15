// Copies editor settings and the deploy workflow into place.
// They live in setup-files/ because they couldn't be written into .vscode/ and .github/ remotely.
import { cpSync, mkdirSync } from 'node:fs';

mkdirSync('.vscode', { recursive: true });
mkdirSync('.github/workflows', { recursive: true });
cpSync('setup-files/vscode', '.vscode', { recursive: true });
cpSync('setup-files/github-workflows', '.github/workflows', { recursive: true });
console.log('Copied .vscode/ (extensions, settings, F5 dev server) and .github/workflows/deploy.yml');

#!/usr/bin/env node

import chalk from 'chalk';
import gradient from 'gradient-string';
import figlet from 'figlet';
import inquirer from 'inquirer';
import boxen from 'boxen';
import ora from 'ora';
import { setTimeout as delay } from 'timers/promises';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import { createRequire } from 'module';

// Local helpers
import { buildGreetings } from '../src/greetings.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

function clear() {
  process.stdout.write('\u001b[2J\u001b[0;0H');
}

function bigTitle(text) {
  const ascii = figlet.textSync(text, { font: 'Big' });
  return gradient(['#ff3b30', '#ffcc00', '#34c759', '#34c759'])(ascii);
}

function subTitle(text) {
  return gradient.retro(text);
}

async function snowfall(frames = 12, width = process.stdout.columns || 60, height = 6) {
  const flakes = Array.from({ length: Math.floor(width / 4) }, () => ({
    x: Math.floor(Math.random() * Math.max(1, width - 2)) + 1,
    y: Math.floor(Math.random() * height),
    ch: Math.random() > 0.5 ? '❄️' : '✸',
  }));

  for (let f = 0; f < frames; f++) {
    let lines = Array.from({ length: height }, () => Array.from({ length: width }, () => ' '));
    for (const flake of flakes) {
      lines[flake.y][flake.x % width] = flake.ch;
      flake.y = (flake.y + 1) % height;
      flake.x = (flake.x + (Math.random() > 0.5 ? 1 : 0)) % width;
    }
    process.stdout.write('\n' + lines.map(row => row.join('')).join('\n'));
    await delay(90);
    process.stdout.moveCursor(0, -height);
  }
  process.stdout.clearLine(0);
  process.stdout.cursorTo(0);
}

function framedMessage(msg, color = 'green') {
  return boxen(msg, {
    padding: 1,
    margin: 1,
    borderStyle: 'round',
    borderColor: color,
    backgroundColor: undefined,
  });
}

async function main() {
  clear();
  console.log(subTitle('🎄 Welcome to'));
  console.log(bigTitle("Santa's Workshop"));
  console.log(chalk.greenBright('Ho Ho Ho! 🎅'));

  await snowfall(10);

  const defaultName = process.env.SANTA_NAME;
  let nameValue = defaultName;
  if (!nameValue) {
    const { name } = await inquirer.prompt([
      {
        name: 'name',
        type: 'input',
        message: 'What is your name, dear friend?',
        validate: (v) => (v && v.trim().length > 0 ? true : 'Please enter your name'),
        transformer: (v) => v.trimStart(),
      },
    ]);
    nameValue = name;
  }

  const override = (process.env.SANTA_FORCE || '').toLowerCase();
  const naughtyChance = 0.2;
  const isNaughty = override === 'naughty' ? true : override === 'nice' ? false : Math.random() < naughtyChance;

  const spinner = ora({ text: 'Checking the list… 📜', spinner: 'dots' }).start();
  await delay(1200);
  if (isNaughty) {
    spinner.warn("Hmm… looks like you're on the naughty list 😅");
  } else {
    spinner.succeed('Found you on the nice list! ✨');
  }

  const greetings = buildGreetings(nameValue.trim(), isNaughty);

  for (const g of greetings) {
    let styled;
    switch (g.style) {
      case 'gold':
        styled = framedMessage(gradient(['#FFD700', '#FFA500'])(g.text), 'yellow');
        break;
      case 'candy':
        styled = framedMessage(chalk.redBright('🍬 ') + chalk.whiteBright(g.text) + chalk.redBright(' 🍬'), 'red');
        break;
      case 'evergreen':
        styled = framedMessage(chalk.greenBright('🌲 ') + chalk.greenBright(g.text) + chalk.greenBright(' 🌲'), 'green');
        break;
      case 'frost':
        styled = framedMessage(gradient(['#a8edea', '#fed6e3'])(g.text), 'cyan');
        break;
      case 'coal':
        styled = framedMessage(chalk.gray('🪨 ') + chalk.gray(g.text) + chalk.gray(' 🪨'), 'gray');
        break;
      case 'ginger':
        styled = framedMessage(gradient(['#C05805', '#F2A65A'])(g.text), 'yellow');
        break;
      case 'mistle':
        styled = framedMessage(chalk.greenBright('💚 ') + chalk.redBright(g.text) + chalk.greenBright(' 💚'), 'green');
        break;
      default:
        styled = framedMessage(g.text, 'magenta');
    }
    console.log(styled);
    await delay(650);
  }

  console.log(
    gradient(['#ff4d4f', '#52c41a'])(
      '\n🎅 Thanks for visiting! May your days be merry and bright.'
    )
  );
  console.log(chalk.dim('\nPress Ctrl+C to exit, or run `santa` again anytime.'));
}

main().catch((err) => {
  console.error(chalk.red('Uh oh, the elves hit a snag:'), err?.message || err);
  process.exit(1);
});

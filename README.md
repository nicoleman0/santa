# Santa CLI 🎅

A cute, Christmas-themed CLI where Santa asks your name and greets you in festive ways — right in your terminal.

## Quick Start

```bash
# From the project folder
npm install

# Run locally
npm start

# Or link to use the global `santa` command
npm link
santa
```

## What it does
- Shows a big festive banner with holiday colors
- Asks your name and checks the “nice list”
- Displays multiple themed greetings with boxes, gradients, and emojis
- Adds a dash of snowfall magic in the terminal
- Chance of landing on the naughty list (20%) with cheeky, gentle encouragement

## Requirements
- Node.js 16+

## Notes
- Colors and gradients can vary across terminals
- If your terminal width is small, the banner may wrap

Enjoy, and happy holidays! 🎄

## Tips
- Non-interactive run:
	```bash
	SANTA_NAME=Nick npm start --silent
	```
- Force list result for demos/tests:
	```bash
	# Force nice
	SANTA_NAME=Nick SANTA_FORCE=nice npm start --silent
	# Force naughty
	SANTA_NAME=Nick SANTA_FORCE=naughty npm start --silent
	```

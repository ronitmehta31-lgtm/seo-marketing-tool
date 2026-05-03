#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import * as backlinksCmd from '../commands/backlinks.js';
import * as keywordsCmd from '../commands/keywords.js';
import * as contentCmd from '../commands/content.js';
import * as auditCmd from '../commands/audit.js';
import * as competitorCmd from '../commands/competitor.js';
import * as serpCmd from '../commands/serp.js';

const program = new Command();

program
  .name('seo-cli')
  .description('SEO Marketing Automation Tool - CLI Interface')
  .version('1.0.0');

// Backlinks commands
program
  .command('backlinks:generate')
  .description('Generate backlink opportunities')
  .option('-w, --website <url>', 'Target website')
  .option('-k, --keywords <keywords>', 'Keywords (comma-separated)')
  .action(backlinksCmd.generate);

program
  .command('backlinks:analyze')
  .description('Analyze backlink profile')
  .option('-w, --website <url>', 'Website to analyze')
  .action(backlinksCmd.analyze);

// Keywords commands
program
  .command('keywords:research')
  .description('Research keywords')
  .option('-k, --keyword <keyword>', 'Keyword to research')
  .option('-i, --industry <industry>', 'Industry')
  .action(keywordsCmd.research);

// Content commands
program
  .command('content:generate')
  .description('Generate SEO content')
  .option('-t, --topic <topic>', 'Content topic')
  .option('-k, --keywords <keywords>', 'Target keywords')
  .option('-a, --audience <audience>', 'Target audience')
  .action(contentCmd.generate);

program
  .command('content:optimize')
  .description('Optimize content for SEO')
  .option('-f, --file <file>', 'Content file path')
  .option('-k, --keyword <keyword>', 'Target keyword')
  .action(contentCmd.optimize);

// Audit commands
program
  .command('audit:site')
  .description('Perform technical SEO audit')
  .option('-w, --website <url>', 'Website to audit')
  .action(auditCmd.audit);

// Competitor commands
program
  .command('competitor:analyze')
  .description('Analyze competitor')
  .option('-u, --url <url>', 'Competitor URL')
  .action(competitorCmd.analyze);

// SERP commands
program
  .command('serp:track')
  .description('Track SERP rankings')
  .option('-k, --keyword <keyword>', 'Keyword to track')
  .option('-u, --url <url>', 'Your website URL')
  .action(serpCmd.track);

program.parse(process.argv);

if (!program.args.length) {
  program.outputHelp();
}

import axios from 'axios';
import chalk from 'chalk';
import ora from 'ora';

const API_URL = process.env.API_URL || 'http://localhost:5000';

export async function generate(options) {
  const spinner = ora('Generating backlinks...').start();
  
  try {
    const response = await axios.post(`${API_URL}/api/backlinks/generate`, {
      website: options.website,
      keywords: options.keywords,
    });

    spinner.succeed('Backlinks generated successfully!');
    console.log(chalk.green('\n✅ Results:\n'));
    console.log(response.data.backlinks);
  } catch (error) {
    spinner.fail('Error generating backlinks');
    console.error(chalk.red('Error:'), error.message);
  }
}

export async function analyze(options) {
  const spinner = ora('Analyzing backlinks...').start();
  
  try {
    const response = await axios.post(`${API_URL}/api/backlinks/analyze`, {
      website: options.website,
    });

    spinner.succeed('Backlink analysis complete!');
    console.log(chalk.green('\n✅ Analysis:\n'));
    console.log(response.data.analysis);
  } catch (error) {
    spinner.fail('Error analyzing backlinks');
    console.error(chalk.red('Error:'), error.message);
  }
}

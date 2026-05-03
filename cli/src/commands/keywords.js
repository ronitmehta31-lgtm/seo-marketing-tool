import axios from 'axios';
import chalk from 'chalk';
import ora from 'ora';

const API_URL = process.env.API_URL || 'http://localhost:5000';

export async function research(options) {
  const spinner = ora('Researching keywords...').start();
  
  try {
    const response = await axios.post(`${API_URL}/api/keywords/research`, {
      keyword: options.keyword,
      industry: options.industry || 'general',
    });

    spinner.succeed('Keyword research complete!');
    console.log(chalk.green('\n✅ Research Results:\n'));
    console.log(response.data.keywords);
  } catch (error) {
    spinner.fail('Error researching keywords');
    console.error(chalk.red('Error:'), error.message);
  }
}

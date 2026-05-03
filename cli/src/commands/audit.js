import axios from 'axios';
import chalk from 'chalk';
import ora from 'ora';

const API_URL = process.env.API_URL || 'http://localhost:5000';

export async function audit(options) {
  const spinner = ora('Performing site audit...').start();
  
  try {
    const response = await axios.post(`${API_URL}/api/audit/site`, {
      website: options.website,
    });

    spinner.succeed('Site audit complete!');
    console.log(chalk.green('\n✅ Audit Report:\n'));
    console.log(response.data.audit);
  } catch (error) {
    spinner.fail('Error performing audit');
    console.error(chalk.red('Error:'), error.message);
  }
}

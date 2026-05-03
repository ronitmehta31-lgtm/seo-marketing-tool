import axios from 'axios';
import chalk from 'chalk';
import ora from 'ora';

const API_URL = process.env.API_URL || 'http://localhost:5000';

export async function track(options) {
  const spinner = ora('Tracking SERP rankings...').start();
  
  try {
    const response = await axios.post(`${API_URL}/api/serp/track`, {
      keyword: options.keyword,
      url: options.url,
    });

    spinner.succeed('SERP tracking complete!');
    console.log(chalk.green('\n✅ Ranking Data:\n'));
    console.log(response.data.tracking);
  } catch (error) {
    spinner.fail('Error tracking rankings');
    console.error(chalk.red('Error:'), error.message);
  }
}

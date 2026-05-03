import axios from 'axios';
import chalk from 'chalk';
import ora from 'ora';

const API_URL = process.env.API_URL || 'http://localhost:5000';

export async function analyze(options) {
  const spinner = ora('Analyzing competitor...').start();
  
  try {
    const response = await axios.post(`${API_URL}/api/competitor/analyze`, {
      competitorUrl: options.url,
    });

    spinner.succeed('Competitor analysis complete!');
    console.log(chalk.green('\n✅ Competitor Analysis:\n'));
    console.log(response.data.analysis);
  } catch (error) {
    spinner.fail('Error analyzing competitor');
    console.error(chalk.red('Error:'), error.message);
  }
}

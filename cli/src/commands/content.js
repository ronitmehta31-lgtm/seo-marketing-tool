import axios from 'axios';
import chalk from 'chalk';
import ora from 'ora';

const API_URL = process.env.API_URL || 'http://localhost:5000';

export async function generate(options) {
  const spinner = ora('Generating content...').start();
  
  try {
    const response = await axios.post(`${API_URL}/api/content/generate`, {
      topic: options.topic,
      keywords: options.keywords,
      targetAudience: options.audience,
      contentType: 'blog-post',
    });

    spinner.succeed('Content generated successfully!');
    console.log(chalk.green('\n✅ Generated Content:\n'));
    console.log(response.data.content);
  } catch (error) {
    spinner.fail('Error generating content');
    console.error(chalk.red('Error:'), error.message);
  }
}

export async function optimize(options) {
  const spinner = ora('Optimizing content...').start();
  
  try {
    const response = await axios.post(`${API_URL}/api/content/optimize`, {
      content: 'Your content here',
      targetKeyword: options.keyword,
      contentType: 'blog-post',
    });

    spinner.succeed('Content optimized!');
    console.log(chalk.green('\n✅ Optimization Suggestions:\n'));
    console.log(response.data.optimization);
  } catch (error) {
    spinner.fail('Error optimizing content');
    console.error(chalk.red('Error:'), error.message);
  }
}

const { Worker } = require('bullmq');

const worker = new Worker(
  'email-queue',
  async job => {
    console.log("Processing job:", job.id);
    console.log("Email:", job.data.email);
    console.log("Subject:", job.data.subject);
    console.log("Body:", job.data.body);

    // simulate sending email
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log("✅ Email sent successfully!");
  },
  {
    connection: {
      host: 'localhost',
      port: 6379
    }
  }
);

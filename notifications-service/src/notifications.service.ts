import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { DeleteMessageCommand, ReceiveMessageCommand, SQSClient } from '@aws-sdk/client-sqs';

@Injectable()
export class NotificationsService implements OnModuleInit {
  @Inject('SQS_CLIENT')
  private readonly sqsClient: SQSClient;

  @Inject('SQS_QUEUE_URL')
  private readonly queueUrl: string;

  public async onModuleInit(): Promise<void> {
    await this.pollQueue();
  }

  private async pollQueue(): Promise<void> {
    try {
      const command = new ReceiveMessageCommand({
        QueueUrl: this.queueUrl,
        MaxNumberOfMessages: 10,
        WaitTimeSeconds: 5,
      });

      const response = await this.sqsClient.send(command);

      if (response.Messages) {
        for (const message of response.Messages) {
          console.log('Received SQS message:', JSON.parse(message.Body || ''));

          const deleteCommand = new DeleteMessageCommand({
            QueueUrl: this.queueUrl,
            ReceiptHandle: message.ReceiptHandle!,
          });
          await this.sqsClient.send(deleteCommand);
        }
      }
    } catch (error) {
      console.error('Error polling SQS:', error);
    }

    setTimeout(() => this.pollQueue(), 3000);
  }
}

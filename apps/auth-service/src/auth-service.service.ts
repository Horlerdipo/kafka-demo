import { Injectable } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';
import { Inject } from '@nestjs/common';
import { KAFKA_TOPICS } from '@app/kafka';

@Injectable()
export class AuthServiceService {

  constructor(
    @Inject('KAFKA_SERVICE') private readonly broker: ClientKafka
  ) {}


  async onModuleInit() {
    await this.broker.connect();
  }

  getHello(): string {
    return 'Hello World!';
  }

  
  sendRegisteredEvent() {
      const response = this.broker.emit(KAFKA_TOPICS.USER_REGISTERED, { userId: 1, email: 'user@example.com' });
  }
}

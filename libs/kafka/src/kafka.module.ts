import { DynamicModule, Module } from '@nestjs/common';
import { KafkaService } from './kafka.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot(),
  ],
})
export class KafkaModule {
  public static register(consumerGroup: string): DynamicModule {
    return {
      module: KafkaModule,
      imports: [
        ClientsModule.registerAsync([
          {
            name: 'KAFKA_SERVICE',
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (config: ConfigService) => {
              const groupId =
                consumerGroup ?? config.getOrThrow<string>('KAFKA_CONSUMER_GROUP');

              return {
                transport: Transport.KAFKA,
                options: {
                  client: {
                    clientId: `kafka-client-${groupId}`,
                    brokers: config
                      .get<string>('KAFKA_BROKERS', 'localhost:9092')
                      .split(','),
                  },
                  consumer: { groupId },
                },
              };
            },
          }
        ])
      ],
      exports: [ClientsModule],
    }
  }
}

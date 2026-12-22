// 1. kode asli
// import { Module } from '@nestjs/common';
// import { AppController } from './app.controller';
// import { AppService } from './app.service';

// @Module({
//   imports: [],
//   controllers: [AppController],
//   providers: [AppService],
// })
// export class AppModule {}


// 2. kode baru
import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { AuthModule } from './auth/auth.module';
import { BengkelController } from './bengkel/bengkel.controller';
import { BengkelResolver } from './bengkel/bengkel.resolver';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      sortSchema: true,
    }),
    ClientsModule.register([
      {
        name: 'KENDARAAN_SERVICE',
        transport: Transport.TCP,
        options: { host: process.env.SERVICE_KENDARAAN_HOST || '127.0.0.1', port: 5001 },
      },
      {
        name: 'JADWAL_SERVICE',
        transport: Transport.TCP,
        options: { host: process.env.SERVICE_JADWAL_HOST || '127.0.0.1', port: 5002 },
      },
      {
        name: 'SERVIS_SERVICE',
        transport: Transport.TCP,
        options: { host: process.env.SERVICE_SERVIS_HOST || '127.0.0.1', port: 5003 },
      },
    ]),
    AuthModule,
  ],
  controllers: [BengkelController],
  providers: [BengkelResolver],
})
export class AppModule {}
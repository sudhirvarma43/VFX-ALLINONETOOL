import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma/prisma.module';
import { ProductionModule } from './production/production.module';
import { TmsModule } from './tms/tms.module';
import { HrModule } from './hr/hr.module';
import { ChatModule } from './chat/chat.module';
import { NotesModule } from './notes/notes.module';

@Module({
  imports: [UsersModule, AuthModule, PrismaModule, ProductionModule, TmsModule, HrModule, ChatModule, NotesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

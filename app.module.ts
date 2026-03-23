import { Module } from '@nestjs/common';
import { InstrumentsModule } from './instruments/instruments.module';

@Module({
  imports: [InstrumentsModule],
})
export class AppModule {}
import { Injectable, NotFoundException } from '@nestjs/common';
import { Instrument } from './instrument.interface';
import { CreateInstrumentDto } from './dto/create-instrument.dto';
import { UpdateInstrumentDto } from './dto/update-instrument.dto';

@Injectable()
export class InstrumentsService {
  private instruments: Instrument[] = [];
  private counter = 1;

  findAll(): Instrument[] {
    return this.instruments;
  }

  findOne(id: number): Instrument {
    const instrument = this.instruments.find((i) => i.id === id);
    if (!instrument) throw new NotFoundException(`Instrumento con id ${id} no encontrado`);
    return instrument;
  }

  create(dto: CreateInstrumentDto): Instrument {
    const newInstrument: Instrument = { id: this.counter++, ...dto };
    this.instruments.push(newInstrument);
    return newInstrument;
  }

  update(id: number, dto: UpdateInstrumentDto): Instrument {
    const instrument = this.findOne(id);
    Object.assign(instrument, dto);
    return instrument;
  }

  remove(id: number): { message: string } {
    this.findOne(id);
    this.instruments = this.instruments.filter((i) => i.id !== id);
    return { message: `Instrumento con id ${id} eliminado` };
  }
}
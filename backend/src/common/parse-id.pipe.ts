import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

/** Largest value of a Postgres integer column. */
const MAX_ID = 2_147_483_647;

/** Turns the :id of an address into a number, or answers 400 when it is not a valid id. */
@Injectable()
export class ParseIdPipe implements PipeTransform<string, number> {
	transform(value: string): number {
		const id = /^\d+$/.test(value) ? Number(value) : 0;
		if (id < 1 || id > MAX_ID) {
			throw new BadRequestException('Identificador inválido');
		}
		return id;
	}
}

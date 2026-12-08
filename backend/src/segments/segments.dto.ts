import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateSegmentDto {
	@IsString()
	@IsNotEmpty()
	@MaxLength(150)
	title: string;

	@IsString()
	@IsNotEmpty()
	@MaxLength(500)
	description: string;
}

export class UpdateSegmentDto {
	@IsOptional()
	@IsString()
	@MaxLength(150)
	title?: string;

	@IsOptional()
	@IsString()
	@MaxLength(500)
	description?: string;
}
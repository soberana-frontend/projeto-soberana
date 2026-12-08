import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateServiceDto {
	@IsString()
	@IsNotEmpty()
	@MaxLength(150)
	title: string;

	@IsString()
	@IsNotEmpty()
	@MaxLength(500)
	description: string;

	@IsString()
	@IsNotEmpty()
	@MaxLength(50)
	icon: string;
}

export class UpdateServiceDto {
	@IsOptional()
	@IsString()
	@MaxLength(150)
	title?: string;

	@IsOptional()
	@IsString()
	@MaxLength(500)
	description?: string;

	@IsOptional()
	@IsString()
	@MaxLength(50)
	icon?: string;
}
import { IsBoolean, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateNewsDto {
	@IsString()
	@IsNotEmpty()
	@MaxLength(200)
	title: string;

	@IsString()
	@IsNotEmpty()
	@MaxLength(1000)
	summary: string;

	@IsString()
	@IsNotEmpty()
	@MaxLength(50)
	date: string;

	@IsOptional()
	@IsBoolean()
	featured?: boolean;
}

export class UpdateNewsDto {
	@IsOptional()
	@IsString()
	@MaxLength(200)
	title?: string;

	@IsOptional()
	@IsString()
	@MaxLength(1000)
	summary?: string;

	@IsOptional()
	@IsString()
	@MaxLength(50)
	date?: string;

	@IsOptional()
	@IsBoolean()
	featured?: boolean;
}
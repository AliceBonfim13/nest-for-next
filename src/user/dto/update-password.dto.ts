import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class UpdatePasswordDto {
  @IsString({ message: 'nome precisa ser uma string' })
  @IsNotEmpty({ message: 'nome não pode estar vazio' })
  currentPassword!: string;

  @IsString({ message: 'Nova senha precisa ser uma string' })
  @IsNotEmpty({ message: 'Nova senha não pode estar vazio' })
  @MinLength(5, { message: 'Nova senha deve ter no mínimo de 5 caracteres' })
  newPassword!: string;
}

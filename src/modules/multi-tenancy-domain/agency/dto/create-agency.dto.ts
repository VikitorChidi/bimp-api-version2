import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import {
    IsString,
    IsEmail,
    IsNotEmpty,
    IsOptional,
    IsUrl,
    Matches,
    MaxLength,
    MinLength,
} from "class-validator";

export class CreateAgencyDto {
    @ApiProperty({
        name: 'name',
        type: String,
        description: 'The official name of the agency/business',
        example: 'Prime Realty Nigeria Ltd',
        minLength: 2,
        maxLength: 255,
    })
    @IsString()
    @IsNotEmpty()
    @MinLength(2)
    @MaxLength(255)
    name: string;

    @ApiProperty({
        name: 'phoneNumber',
        type: String,
        description: 'Primary contact phone number for the agency',
        example: '+2348012345678',
    })
    @IsString()
    @IsNotEmpty()
    phoneNumber: string;

    @ApiProperty({
        name: 'email',
        type: String,
        description: 'Official email address for the agency (must be unique)',
        example: 'info@primerealty.ng',
    })
    @IsEmail()
    @IsNotEmpty()
    email: string;

    @ApiPropertyOptional({
        name: 'address',
        type: String,
        description: 'Physical address of the agency headquarters',
        example: '123 Victoria Island, Lagos, Nigeria',
    })
    @IsString()
    @IsOptional()
    address?: string;

    @ApiPropertyOptional({
        name: 'website',
        type: String,
        description: 'Official website URL of the agency',
        example: 'https://www.primerealty.ng',
    })
    @IsUrl()
    @IsOptional()
    website?: string;

    @ApiProperty({
        name: 'subDomain',
        type: String,
        description: 'Unique subdomain identifier for the agency tenant (lowercase, alphanumeric, hyphens allowed)',
        example: 'primerealty',
        minLength: 3,
        maxLength: 63,
    })
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    @MaxLength(63)
    @Matches(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/, {
        message: 'Subdomain must be lowercase alphanumeric with optional hyphens, cannot start or end with a hyphen',
    })
    subDomain: string;

    @ApiPropertyOptional({
        name: 'backgroundColor',
        type: String,
        description: 'Background color for agency branding (hex color code)',
        example: '#f5f5f5',
        default: '#f5f5f5',
    })
    @IsString()
    @IsOptional()
    @Matches(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, {
        message: 'Background color must be a valid hex color code',
    })
    backgroundColor?: string;

    @ApiPropertyOptional({
        name: 'textColor',
        type: String,
        description: 'Text color for agency branding (hex color code)',
        example: '#333333',
        default: '#333',
    })
    @IsString()
    @IsOptional()
    @Matches(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, {
        message: 'Text color must be a valid hex color code',
    })
    textColor?: string;

    @ApiPropertyOptional({
        name: 'buttonColor',
        type: String,
        description: 'Button/accent color for agency branding (hex color code)',
        example: '#007bff',
        default: '#007bff',
    })
    @IsString()
    @IsOptional()
    @Matches(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, {
        message: 'Button color must be a valid hex color code',
    })
    buttonColor?: string;
}

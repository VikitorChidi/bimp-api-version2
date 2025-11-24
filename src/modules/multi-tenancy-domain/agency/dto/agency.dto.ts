import {EntityDto} from "@common/base.dto";
import {ApiProperty} from "@nestjs/swagger";
import {FileDto} from "@storage/file/dto/file.dto";

export class AgencyDto extends EntityDto {
    @ApiProperty({
        name: 'name',
        type: String,
        description: 'The official name of the agency/business',
        example: 'Prime Realty Nigeria Ltd',
    })
    name: string;

    @ApiProperty({
        name: 'phoneNumber',
        type: String,
        description: 'Primary contact phone number for the agency',
        example: '+2348012345678',
    })
    phoneNumber: string;

    @ApiProperty({
        name: 'email',
        type: String,
        description: 'Official email address for the agency',
        example: 'info@primerealty.ng',
    })
    email: string;

    @ApiProperty({
        name: 'address',
        type: String,
        description: 'Physical address of the agency headquarters',
        example: '123 Victoria Island, Lagos, Nigeria',
    })
    address: string;

    @ApiProperty({
        name: 'website',
        type: String,
        description: 'Official website URL of the agency',
        example: 'https://www.primerealty.ng',
        required: false,
    })
    website: string;

    @ApiProperty({
        name: 'subDomain',
        type: String,
        description: 'Unique subdomain identifier for the agency tenant',
        example: 'primerealty',
    })
    subDomain: string;

    @ApiProperty({
        name: 'logo',
        type: () => FileDto,
        description: 'Agency logo file object',
        required: false,
    })
    logo: FileDto;

    @ApiProperty({
        name: 'backgroundColor',
        type: String,
        description: 'Background color for agency branding (hex color code)',
        example: '#f5f5f5',
        default: '#f5f5f5',
    })
    backgroundColor: string;

    @ApiProperty({
        name: 'textColor',
        type: String,
        description: 'Text color for agency branding (hex color code)',
        example: '#333333',
        default: '#333',
    })
    textColor: string;

    @ApiProperty({
        name: 'buttonColor',
        type: String,
        description: 'Button/accent color for agency branding (hex color code)',
        example: '#007bff',
        default: '#007bff',
    })
    buttonColor: string;

    @ApiProperty({
        name: 'verified',
        type: Boolean,
        description: 'Indicates whether the agency has been verified by platform administrators',
        example: false,
        default: false,
    })
    verified: boolean;
}

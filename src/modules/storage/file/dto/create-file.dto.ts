import {ApiProperty} from "@nestjs/swagger";
import {AutoMap} from "@automapper/classes";
import {FileType} from "@common/enumerations/file_type.enum";
import {IsString, IsNotEmpty, IsEnum} from "class-validator";

export class CreateFileDto {
    @ApiProperty({
        name: 'url',
        type: String,
        description: 'The publicly accessible URL of the uploaded file',
        example: 'https://res.cloudinary.com/bimp/image/upload/v1234567890/files/logo.png',
    })
    @IsString()
    @IsNotEmpty()
    url: string;

    @ApiProperty({
        name: 'publicId',
        type: String,
        description: 'The unique public identifier assigned by the storage provider (e.g., Cloudinary)',
        example: 'files/logo_abc123',
    })
    @IsString()
    @IsNotEmpty()
    publicId: string;

    @AutoMap(() => String)
    @ApiProperty({
        name: 'fileType',
        enum: FileType,
        enumName: 'FileType',
        description: 'The type/category of the uploaded file',
        example: FileType.IMAGE,
    })
    @IsEnum(FileType)
    @IsNotEmpty()
    fileType: FileType;
}

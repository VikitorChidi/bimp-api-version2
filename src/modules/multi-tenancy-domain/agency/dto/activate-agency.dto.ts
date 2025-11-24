import {ApiProperty} from "@nestjs/swagger";
import {IsArray, IsInt, ArrayMinSize} from "class-validator";

export class ActivateAgencyDto {
    @ApiProperty({
        name: 'ids',
        type: [Number],
        description: 'Array of agency IDs to activate',
        example: [1, 2, 3],
    })
    @IsArray()
    @ArrayMinSize(1)
    @IsInt({each: true})
    ids: number[];
}

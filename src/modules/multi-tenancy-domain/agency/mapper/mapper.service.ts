import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';
import { createMap, forMember, mapFrom, Mapper, MappingProfile } from '@automapper/core';
import { Agency } from '@multi-tenancy/agency/entities/agency.entity';
import { AgencyDto } from '@multi-tenancy/agency/dto/agency.dto';
import { CreateAgencyDto } from '@multi-tenancy/agency/dto/create-agency.dto';
import { UpdateAgencyDto } from '@multi-tenancy/agency/dto/update-agency.dto';

@Injectable()
export class AgencyMapperService extends AutomapperProfile {
    constructor(@InjectMapper() mapper: Mapper) {
        super(mapper);
    }

    override get profile(): MappingProfile {
        return (mapper) => {
            // Agency Entity -> AgencyDto
            createMap(mapper, Agency, AgencyDto);

            // AgencyDto -> Agency Entity
            createMap(mapper, AgencyDto, Agency);

            // CreateAgencyDto -> Agency Entity
            createMap(mapper, CreateAgencyDto, Agency,
                forMember(
                    (dest) => dest.logo,
                    mapFrom(() => undefined) // Logo is handled separately via logoId
                ),
            );

            // UpdateAgencyDto -> Agency Entity
            createMap(mapper, UpdateAgencyDto, Agency,
                forMember(
                    (dest) => dest.logo,
                    mapFrom(() => undefined) // Logo is handled separately via logoId
                ),
            );
        };
    }
}

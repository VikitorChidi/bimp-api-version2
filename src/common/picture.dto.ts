import { AutoMap } from "@automapper/classes";

export class PictureDto {
  @AutoMap(() => String)
  url: string;

  @AutoMap(() => String)
  publicId: string;
}
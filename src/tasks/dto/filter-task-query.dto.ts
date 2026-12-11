import { IsBoolean, IsOptional } from "class-validator";

export class FilterTaskQueryDto {
      @IsOptional()
      title?: string;

      @IsOptional()
      @IsBoolean()
      isCompleted?: boolean;
}


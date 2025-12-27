import { SeriesService } from "./series.service";
import { CreateSerieDto } from "./dto/create-series.dto";
import { UpdateSeriesDto } from "./dto/update-series.dto";
export declare class SeriesController {
    private readonly service;
    constructor(service: SeriesService);
    findAll(): Promise<import("./entities/series.entity").Serie[]>;
    findOne(id: string): Promise<import("./entities/series.entity").Serie | null>;
    create(dto: CreateSerieDto): Promise<import("./entities/series.entity").Serie>;
    update(id: string, dto: UpdateSeriesDto): Promise<import("typeorm").UpdateResult>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}

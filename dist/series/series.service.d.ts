import { Repository } from "typeorm";
import { Serie } from "./entities/series.entity";
import { CreateSerieDto } from "./dto/create-series.dto";
import { UpdateSeriesDto } from "./dto/update-series.dto";
export declare class SeriesService {
    private repo;
    constructor(repo: Repository<Serie>);
    create(dto: CreateSerieDto): Promise<Serie>;
    findAll(): Promise<Serie[]>;
    findOne(id: number): Promise<Serie | null>;
    update(id: number, dto: UpdateSeriesDto): Promise<import("typeorm").UpdateResult>;
    remove(id: number): Promise<import("typeorm").DeleteResult>;
}

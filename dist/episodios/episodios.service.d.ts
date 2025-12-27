import { Repository } from "typeorm";
import { Episodio } from "./entities/episodio.entity";
import { Serie } from "../series/entities/series.entity";
import { CreateEpisodioDto } from "./dto/create-episodio.dto";
import { UpdateEpisodioDto } from "./dto/update-episodio.dto";
export declare class EpisodiosService {
    private episodioRepo;
    private serieRepo;
    constructor(episodioRepo: Repository<Episodio>, serieRepo: Repository<Serie>);
    create(dto: CreateEpisodioDto): Promise<Episodio>;
    findAll(): Promise<Episodio[]>;
    findOne(id: number): Promise<Episodio>;
    update(id: number, dto: UpdateEpisodioDto): Promise<Episodio>;
    remove(id: number): Promise<import("typeorm").DeleteResult>;
}

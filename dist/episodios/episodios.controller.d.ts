import { EpisodiosService } from "./episodios.service";
import { UpdateEpisodioDto } from "./dto/update-episodio.dto";
import { CreateEpisodioDto } from "./dto/create-episodio.dto";
export declare class EpisodiosController {
    private readonly service;
    constructor(service: EpisodiosService);
    findAll(): Promise<import("./entities/episodio.entity").Episodio[]>;
    findOne(id: string): Promise<import("./entities/episodio.entity").Episodio>;
    create(dto: CreateEpisodioDto): Promise<import("./entities/episodio.entity").Episodio>;
    update(id: string, dto: UpdateEpisodioDto): Promise<import("./entities/episodio.entity").Episodio>;
    remove(id: string): Promise<import("typeorm").DeleteResult>;
}

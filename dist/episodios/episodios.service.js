"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EpisodiosService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const episodio_entity_1 = require("./entities/episodio.entity");
const series_entity_1 = require("../series/entities/series.entity");
let EpisodiosService = class EpisodiosService {
    episodioRepo;
    serieRepo;
    constructor(episodioRepo, serieRepo) {
        this.episodioRepo = episodioRepo;
        this.serieRepo = serieRepo;
    }
    async create(dto) {
        const serie = await this.serieRepo.findOne({
            where: { id: dto.serieId },
        });
        if (!serie) {
            throw new common_1.NotFoundException('La serie no existe');
        }
        const episodio = this.episodioRepo.create({
            titulo: dto.titulo,
            duracion: dto.duracion,
            numeroCapitulo: dto.numeroCapitulo,
            serie: serie,
        });
        return this.episodioRepo.save(episodio);
    }
    findAll() {
        return this.episodioRepo.find({ relations: ['serie'] });
    }
    async findOne(id) {
        const episodio = await this.episodioRepo.findOne({
            where: { id },
            relations: ['serie'],
        });
        if (!episodio) {
            throw new common_1.NotFoundException('Episodio no encontrado');
        }
        return episodio;
    }
    async update(id, dto) {
        await this.findOne(id);
        await this.episodioRepo.update(id, dto);
        return this.findOne(id);
    }
    async remove(id) {
        await this.findOne(id);
        return this.episodioRepo.delete(id);
    }
};
exports.EpisodiosService = EpisodiosService;
exports.EpisodiosService = EpisodiosService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(episodio_entity_1.Episodio)),
    __param(1, (0, typeorm_1.InjectRepository)(series_entity_1.Serie)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], EpisodiosService);
//# sourceMappingURL=episodios.service.js.map
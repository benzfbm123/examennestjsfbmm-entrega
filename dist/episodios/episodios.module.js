"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EpisodiosModule = void 0;
const common_1 = require("@nestjs/common");
const episodios_service_1 = require("./episodios.service");
const episodios_controller_1 = require("./episodios.controller");
const typeorm_1 = require("@nestjs/typeorm");
const episodio_entity_1 = require("./entities/episodio.entity");
const series_entity_1 = require("../series/entities/series.entity");
let EpisodiosModule = class EpisodiosModule {
};
exports.EpisodiosModule = EpisodiosModule;
exports.EpisodiosModule = EpisodiosModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([episodio_entity_1.Episodio, series_entity_1.Serie]),
        ],
        controllers: [episodios_controller_1.EpisodiosController],
        providers: [episodios_service_1.EpisodiosService],
    })
], EpisodiosModule);
//# sourceMappingURL=episodios.module.js.map
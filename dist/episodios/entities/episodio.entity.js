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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Episodio = void 0;
const typeorm_1 = require("typeorm");
const series_entity_1 = require("../../series/entities/series.entity");
let Episodio = class Episodio {
    id;
    titulo;
    duracion;
    numeroCapitulo;
    serie;
};
exports.Episodio = Episodio;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Episodio.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Episodio.prototype, "titulo", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Episodio.prototype, "duracion", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], Episodio.prototype, "numeroCapitulo", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => series_entity_1.Serie, serie => serie.episodios, {
        onDelete: 'CASCADE',
    }),
    __metadata("design:type", series_entity_1.Serie)
], Episodio.prototype, "serie", void 0);
exports.Episodio = Episodio = __decorate([
    (0, typeorm_1.Entity)()
], Episodio);
//# sourceMappingURL=episodio.entity.js.map
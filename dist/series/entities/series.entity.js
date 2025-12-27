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
exports.Serie = void 0;
const typeorm_1 = require("typeorm");
const episodio_entity_1 = require("../../episodios/entities/episodio.entity");
let Serie = class Serie {
    id;
    titulo;
    genero;
    sinopsis;
    urlPortada;
    episodios;
};
exports.Serie = Serie;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Serie.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Serie.prototype, "titulo", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Serie.prototype, "genero", void 0);
__decorate([
    (0, typeorm_1.Column)('text'),
    __metadata("design:type", String)
], Serie.prototype, "sinopsis", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Serie.prototype, "urlPortada", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => episodio_entity_1.Episodio, episodio => episodio.serie),
    __metadata("design:type", Array)
], Serie.prototype, "episodios", void 0);
exports.Serie = Serie = __decorate([
    (0, typeorm_1.Entity)()
], Serie);
//# sourceMappingURL=series.entity.js.map
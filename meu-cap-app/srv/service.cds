using { meuapp as db } from '../db/schema';

service CatalogService {
  entity Produtos as projection on db.Produtos;
}
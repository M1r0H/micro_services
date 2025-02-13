import { Inject, Injectable } from '@nestjs/common';
import { Client, QueryResult } from 'pg'
import { join, keys, map, values } from 'lodash';
import { FindAllParamsInterface, ValuesTypes } from '@modules/db/types';

@Injectable()
export class DbService {
  @Inject('DATABASE_CLIENT')
  private readonly client: Client;

  public async query<T>(
    queryText: string,
    values?: ValuesTypes[]
  ): Promise<T> {
    const res = await ( this.client.query(queryText, values) as Promise<QueryResult> );

    return res.rows as T;
  }

  public save<T, D extends { [K in keyof D]: ValuesTypes }>(table: string, data: D): Promise<T> {
    const dataKeys = keys(data);
    const dataValues = values<ValuesTypes>(data);
    const placeholders = map(dataValues, (_, index) => `$${ index + 1 }`).join(', ');

    const query = `INSERT INTO ${ table } (${ join(dataKeys, ', ') }) VALUES (${ placeholders }) RETURNING *`;

    return this.query<T>(query, dataValues) as Promise<T>;
  }

  public find<T>(
    table: string,
    params: FindAllParamsInterface
  ): Promise<T[]> {
    const query = `SELECT *
                   FROM ${ table }
                   ORDER BY id
                   LIMIT $1 OFFSET $2;
    `;

    return this.query<T[]>(query, [ params.perPage, params.page * params.perPage ]);
  }

  public async findOne<T>(
    table: string,
    where: string
  ): Promise<T | null> {
    const query = `SELECT *
                   FROM ${ table }
                   WHERE ${ where }`;

    const result = await this.query<T>(query);

    return result ?? null;
  }

  public async delete<T>(table: string, where: string): Promise<void> {
    const query = `DELETE
                   FROM ${ table }
                   WHERE ${ where }`;

    await this.query<T>(query);
  }
}

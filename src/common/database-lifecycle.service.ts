import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class DatabaseLifecycleService implements OnApplicationBootstrap {
  constructor(private readonly dataSource: DataSource) {}

  async onApplicationBootstrap() {
    try {
      await this.dataSource.query('SELECT 1');
      console.log('DBMS: Postgres - Connected');
    } catch (error) {
      console.error('DBMS: Postgres - Connection Error: ', error);
    }
  }
}
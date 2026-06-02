import 'dotenv/config';
import { Sequelize } from 'sequelize';

const isTest = process.env.NODE_ENV === 'test';

const config = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  dialect: 'mysql',
  logging: process.env.NODE_ENV === 'development' ? console.log : false,
  define: {
    underscored: true,
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
  },
};

const database = isTest
  ? (process.env.DB_NAME_TEST || 'taskflow_db_test')
  : (process.env.DB_NAME || 'taskflow_db');

const sequelize = new Sequelize(
  database,
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  config,
);

export default sequelize;

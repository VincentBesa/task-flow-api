import sequelize from '../../src/config/database.js';
import { User, Task } from '../../src/models/index.js';
import { clearBlacklist } from '../../src/utils/tokenBlacklist.js';

export const resetDatabase = async () => {
  clearBlacklist();
  await sequelize.sync({ force: true });
};

export const closeDatabase = async () => {
  await sequelize.close();
};

export { User, Task };

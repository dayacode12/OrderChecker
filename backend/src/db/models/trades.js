const config = require('../../config');
const providers = config.providers;
const crypto = require('crypto');
const bcrypt = require('bcrypt');
const moment = require('moment');

module.exports = function(sequelize, DataTypes) {
  const trades = sequelize.define(
    'trades',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },

instrument: {
        type: DataTypes.TEXT,

      },

buy_sell: {
        type: DataTypes.ENUM,

        values: [

"Buy",

"Sell"

        ],

      },

entry_price: {
        type: DataTypes.DECIMAL,

      },

exit_price: {
        type: DataTypes.DECIMAL,

      },

size: {
        type: DataTypes.INTEGER,

      },

timestamp_in: {
        type: DataTypes.DATE,

      },

timestamp_out: {
        type: DataTypes.DATE,

      },

pnl: {
        type: DataTypes.DECIMAL,

      },

notes: {
        type: DataTypes.TEXT,

      },

order_flow_snapshot: {
        type: DataTypes.TEXT,

      },

      importHash: {
        type: DataTypes.STRING(255),
        allowNull: true,
        unique: true,
      },
    },
    {
      timestamps: true,
      paranoid: true,
      freezeTableName: true,
    },
  );

  trades.associate = (db) => {

    db.trades.belongsTo(db.users, {
      as: 'createdBy',
    });

    db.trades.belongsTo(db.users, {
      as: 'updatedBy',
    });
  };

  return trades;
};


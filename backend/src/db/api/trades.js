
const db = require('../models');
const crypto = require('crypto');
const Utils = require('../utils');

const Sequelize = db.Sequelize;
const Op = Sequelize.Op;

module.exports = class TradesDBApi {

    static async create(data, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        const trades = await db.trades.create(
            {
                id: data.id || undefined,

        instrument: data.instrument
        ||
        null
            ,

        buy_sell: data.buy_sell
        ||
        null
            ,

        entry_price: data.entry_price
        ||
        null
            ,

        exit_price: data.exit_price
        ||
        null
            ,

        size: data.size
        ||
        null
            ,

        timestamp_in: data.timestamp_in
        ||
        null
            ,

        timestamp_out: data.timestamp_out
        ||
        null
            ,

        pnl: data.pnl
        ||
        null
            ,

        notes: data.notes
        ||
        null
            ,

        order_flow_snapshot: data.order_flow_snapshot
        ||
        null
            ,

            importHash: data.importHash || null,
            createdById: currentUser.id,
            updatedById: currentUser.id,
    },
        { transaction },
    );

        return trades;
    }

    static async bulkImport(data, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        // Prepare data - wrapping individual data transformations in a map() method
        const tradesData = data.map((item, index) => ({
                id: item.id || undefined,

                instrument: item.instrument
            ||
            null
            ,

                buy_sell: item.buy_sell
            ||
            null
            ,

                entry_price: item.entry_price
            ||
            null
            ,

                exit_price: item.exit_price
            ||
            null
            ,

                size: item.size
            ||
            null
            ,

                timestamp_in: item.timestamp_in
            ||
            null
            ,

                timestamp_out: item.timestamp_out
            ||
            null
            ,

                pnl: item.pnl
            ||
            null
            ,

                notes: item.notes
            ||
            null
            ,

                order_flow_snapshot: item.order_flow_snapshot
            ||
            null
            ,

            importHash: item.importHash || null,
            createdById: currentUser.id,
            updatedById: currentUser.id,
            createdAt: new Date(Date.now() + index * 1000),
    }));

        // Bulk create items
        const trades = await db.trades.bulkCreate(tradesData, { transaction });

        return trades;
    }

    static async update(id, data, options) {
        const currentUser = (options && options.currentUser) || {id: null};
        const transaction = (options && options.transaction) || undefined;

        const trades = await db.trades.findByPk(id, {}, {transaction});

        const updatePayload = {};

        if (data.instrument !== undefined) updatePayload.instrument = data.instrument;

        if (data.buy_sell !== undefined) updatePayload.buy_sell = data.buy_sell;

        if (data.entry_price !== undefined) updatePayload.entry_price = data.entry_price;

        if (data.exit_price !== undefined) updatePayload.exit_price = data.exit_price;

        if (data.size !== undefined) updatePayload.size = data.size;

        if (data.timestamp_in !== undefined) updatePayload.timestamp_in = data.timestamp_in;

        if (data.timestamp_out !== undefined) updatePayload.timestamp_out = data.timestamp_out;

        if (data.pnl !== undefined) updatePayload.pnl = data.pnl;

        if (data.notes !== undefined) updatePayload.notes = data.notes;

        if (data.order_flow_snapshot !== undefined) updatePayload.order_flow_snapshot = data.order_flow_snapshot;

        updatePayload.updatedById = currentUser.id;

        await trades.update(updatePayload, {transaction});

        return trades;
    }

    static async deleteByIds(ids, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        const trades = await db.trades.findAll({
            where: {
                id: {
                    [Op.in]: ids,
                },
            },
            transaction,
        });

        await db.sequelize.transaction(async (transaction) => {
            for (const record of trades) {
                await record.update(
                    {deletedBy: currentUser.id},
                    {transaction}
                );
            }
            for (const record of trades) {
                await record.destroy({transaction});
            }
        });

        return trades;
    }

    static async remove(id, options) {
        const currentUser = (options && options.currentUser) || {id: null};
        const transaction = (options && options.transaction) || undefined;

        const trades = await db.trades.findByPk(id, options);

        await trades.update({
            deletedBy: currentUser.id
        }, {
            transaction,
        });

        await trades.destroy({
            transaction
        });

        return trades;
    }

    static async findBy(where, options) {
        const transaction = (options && options.transaction) || undefined;

        const trades = await db.trades.findOne(
            { where },
            { transaction },
        );

        if (!trades) {
            return trades;
        }

        const output = trades.get({plain: true});

        return output;
    }

    static async findAll(filter, options) {
        const limit = filter.limit || 0;
        let offset = 0;
        let where = {};
        const currentPage = +filter.page;

        const user = (options && options.currentUser) || null;

        offset = currentPage * limit;

        const orderBy = null;

        const transaction = (options && options.transaction) || undefined;

        let include = [];

        if (filter) {
            if (filter.id) {
                where = {
                    ...where,
                    ['id']: Utils.uuid(filter.id),
                };
            }

                if (filter.instrument) {
                    where = {
                        ...where,
                        [Op.and]: Utils.ilike(
                            'trades',
                            'instrument',
                            filter.instrument,
                        ),
                    };
                }

                if (filter.notes) {
                    where = {
                        ...where,
                        [Op.and]: Utils.ilike(
                            'trades',
                            'notes',
                            filter.notes,
                        ),
                    };
                }

                if (filter.order_flow_snapshot) {
                    where = {
                        ...where,
                        [Op.and]: Utils.ilike(
                            'trades',
                            'order_flow_snapshot',
                            filter.order_flow_snapshot,
                        ),
                    };
                }

            if (filter.entry_priceRange) {
                const [start, end] = filter.entry_priceRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                    entry_price: {
                    ...where.entry_price,
                            [Op.gte]: start,
                    },
                };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                    entry_price: {
                    ...where.entry_price,
                            [Op.lte]: end,
                    },
                };
                }
            }

            if (filter.exit_priceRange) {
                const [start, end] = filter.exit_priceRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                    exit_price: {
                    ...where.exit_price,
                            [Op.gte]: start,
                    },
                };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                    exit_price: {
                    ...where.exit_price,
                            [Op.lte]: end,
                    },
                };
                }
            }

            if (filter.sizeRange) {
                const [start, end] = filter.sizeRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                    size: {
                    ...where.size,
                            [Op.gte]: start,
                    },
                };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                    size: {
                    ...where.size,
                            [Op.lte]: end,
                    },
                };
                }
            }

            if (filter.timestamp_inRange) {
                const [start, end] = filter.timestamp_inRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                    timestamp_in: {
                    ...where.timestamp_in,
                            [Op.gte]: start,
                    },
                };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                    timestamp_in: {
                    ...where.timestamp_in,
                            [Op.lte]: end,
                    },
                };
                }
            }

            if (filter.timestamp_outRange) {
                const [start, end] = filter.timestamp_outRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                    timestamp_out: {
                    ...where.timestamp_out,
                            [Op.gte]: start,
                    },
                };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                    timestamp_out: {
                    ...where.timestamp_out,
                            [Op.lte]: end,
                    },
                };
                }
            }

            if (filter.pnlRange) {
                const [start, end] = filter.pnlRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                    pnl: {
                    ...where.pnl,
                            [Op.gte]: start,
                    },
                };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                    pnl: {
                    ...where.pnl,
                            [Op.lte]: end,
                    },
                };
                }
            }

            if (filter.active !== undefined) {
                where = {
                    ...where,
                    active: filter.active === true || filter.active === 'true'
                };
            }

            if (filter.buy_sell) {
                where = {
                    ...where,
                buy_sell: filter.buy_sell,
            };
            }

            if (filter.createdAtRange) {
                const [start, end] = filter.createdAtRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                        ['createdAt']: {
                            ...where.createdAt,
                            [Op.gte]: start,
                        },
                    };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                        ['createdAt']: {
                            ...where.createdAt,
                            [Op.lte]: end,
                        },
                    };
                }
            }
        }

        const queryOptions = {
            where,
            include,
            distinct: true,
            order: filter.field && filter.sort
                ? [[filter.field, filter.sort]]
                : [['createdAt', 'desc']],
            transaction: options?.transaction,
            logging: console.log
        };

        if (!options?.countOnly) {
            queryOptions.limit = limit ? Number(limit) : undefined;
            queryOptions.offset = offset ? Number(offset) : undefined;
        }

        try {
            const { rows, count } = await db.trades.findAndCountAll(queryOptions);

            return {
                rows: options?.countOnly ? [] : rows,
                count: count
            };
        } catch (error) {
            console.error('Error executing query:', error);
            throw error;
        }
    }

    static async findAllAutocomplete(query, limit, offset) {
        let where = {};

        if (query) {
            where = {
                [Op.or]: [
                    { ['id']: Utils.uuid(query) },
                    Utils.ilike(
                        'trades',
                        'instrument',
                        query,
                    ),
                ],
            };
        }

        const records = await db.trades.findAll({
            attributes: [ 'id', 'instrument' ],
            where,
            limit: limit ? Number(limit) : undefined,
            offset: offset ? Number(offset) : undefined,
            orderBy: [['instrument', 'ASC']],
        });

        return records.map((record) => ({
            id: record.id,
            label: record.instrument,
        }));
    }

};


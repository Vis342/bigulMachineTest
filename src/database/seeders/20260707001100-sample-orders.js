// const { v4: uuidv4 } = require('uuid');

// module.exports = {
//   up: async (queryInterface) => {
//     const [users] = await queryInterface.sequelize.query(
//       `SELECT id FROM users WHERE email = 'admin@example.com' LIMIT 1;`
//     );

//     if (!users.length) {
//       return;
//     }

//     const userId = users[0].id;

//     await queryInterface.bulkInsert('orders', [
//       {
//         uuid: uuidv4(),
//         userId,
//         symbol: 'AAPL',
//         orderType: 'BUY',
//         quantity: 10.0,
//         price: 153.5,
//         status: 'COMPLETED',
//         createdAt: new Date(),
//         updatedAt: new Date()
//       },
//       {
//         uuid: uuidv4(),
//         userId,
//         symbol: 'TSLA',
//         orderType: 'SELL',
//         quantity: 3.0,
//         price: 687.2,
//         status: 'PENDING',
//         createdAt: new Date(),
//         updatedAt: new Date()
//       },
//       {
//         uuid: uuidv4(),
//         userId,
//         symbol: 'TSLA',
//         orderType: 'SELL',
//         quantity: 3.0,
//         price: 687.2,
//         status: 'PENDING',
//         createdAt: new Date(),
//         updatedAt: new Date()
//       },
//       {
//         uuid: uuidv4(),
//         userId,
//         symbol: 'TSLA',
//         orderType: 'SELL',
//         quantity: 3.0,
//         price: 687.2,
//         status: 'PENDING',
//         createdAt: new Date(),
//         updatedAt: new Date()
//       },
//       {
//         uuid: uuidv4(),
//         userId,
//         symbol: 'TSLA',
//         orderType: 'SELL',
//         quantity: 3.0,
//         price: 687.2,
//         status: 'PENDING',
//         createdAt: new Date(),
//         updatedAt: new Date()
//       }
//     ], {});
//   },

//   down: async (queryInterface) => {
//     await queryInterface.bulkDelete('orders', { symbol: ['AAPL', 'TSLA'] }, {});
//   }
// };

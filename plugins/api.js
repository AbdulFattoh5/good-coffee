export default ({ app }, inject) => {
  const generateUser = (id) => ({
    id,
    balance: Math.floor(Math.random() * 1000),
    cashbackPercent: 10,
    city: { id: '60f197849998570020506123', title: ['Тольятти', 'Самара', 'Оренбург', 'Нижний Новгород', 'Москва', 'Смоленск'][Math.floor(Math.random() * 4)] },
    isBlocked: false,
    lastSave: Date.now() - Math.random() * 1e7,
    lastSpend: Date.now() - Math.random() * 2e7,
    lastVisit: Date.now() - Math.random() * 3e7,
    name: ['Александр', 'Максим', 'Анастасия', 'София', 'Владимир'][Math.floor(Math.random() * 4)],
    phone: '+79' + Math.floor(100000000 + Math.random() * 900000000),
    role: 'customer',
    saveCount: Math.floor(Math.random() * 100),
    saveTotal: Math.floor(Math.random() * 1000),
    spendCount: Math.floor(Math.random() * 50),
    spendTotal: Math.floor(Math.random() * 1000),
    createdAt: Date.now(),
    updatedAt: Date.now()
  });

  const usersApi = {
    async list({ offset = 0, limit = 100 }) {
      await new Promise(res => setTimeout(res, 500));
      return Array.from({ length: limit }, (_, i) => generateUser(offset + i));
    }
  };

  inject('api', { users: usersApi });
};

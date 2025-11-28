const db = require('../models');
const pool = require('../config/pool');

const MODE = {
  ORM: 'orm',
  SQL: 'sql'
};

const normalizeMode = (mode = MODE.ORM) => (mode === MODE.SQL ? MODE.SQL : MODE.ORM);

const mapCustomer = (record) => ({
  id: record.id,
  name: record.name,
  email: record.email,
  phone: record.phone,
  city: record.city,
  age: record.age,
  createdAt: record.createdAt ?? record.created_at,
  updatedAt: record.updatedAt ?? record.updated_at
});

async function listCustomers(mode) {
  if (normalizeMode(mode) === MODE.SQL) {
    const [rows] = await pool.query('SELECT * FROM customers ORDER BY id DESC');
    return rows.map(mapCustomer);
  }
  const customers = await db.Customer.findAll({ order: [['id', 'DESC']] });
  return customers.map((customer) => customer.get({ plain: true }));
}

async function getCustomerById(id, mode) {
  if (normalizeMode(mode) === MODE.SQL) {
    const [rows] = await pool.query('SELECT * FROM customers WHERE id = ?', [id]);
    return rows[0] ? mapCustomer(rows[0]) : null;
  }
  const customer = await db.Customer.findByPk(id);
  return customer ? customer.get({ plain: true }) : null;
}

async function createCustomer(data, mode) {
  if (normalizeMode(mode) === MODE.SQL) {
    const payload = [data.name, data.email, data.phone || null, data.city || null, data.age ?? null];
    const [result] = await pool.execute(
      'INSERT INTO customers (name, email, phone, city, age, created_at, updated_at) VALUES (?, ?, ?, ?, ?, NOW(), NOW())',
      payload
    );
    return getCustomerById(result.insertId, MODE.SQL);
  }
  const customer = await db.Customer.create(data);
  return customer.get({ plain: true });
}

async function updateCustomer(id, data, mode) {
  if (normalizeMode(mode) === MODE.SQL) {
    const values = [data.name, data.email, data.phone || null, data.city || null, data.age ?? null, id];
    await pool.execute(
      'UPDATE customers SET name = ?, email = ?, phone = ?, city = ?, age = ?, updated_at = NOW() WHERE id = ?',
      values
    );
    return getCustomerById(id, MODE.SQL);
  }
  const customer = await db.Customer.findByPk(id);
  if (!customer) return null;
  await customer.update(data);
  return customer.get({ plain: true });
}

async function deleteCustomer(id, mode) {
  if (normalizeMode(mode) === MODE.SQL) {
    const [result] = await pool.execute('DELETE FROM customers WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
  const deleted = await db.Customer.destroy({ where: { id } });
  return deleted > 0;
}

module.exports = {
  listCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer
};

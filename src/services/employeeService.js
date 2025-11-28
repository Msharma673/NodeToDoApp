const db = require('../models');
const pool = require('../config/pool');

const MODE = {
  ORM: 'orm',
  SQL: 'sql'
};

const normalizeMode = (mode = MODE.ORM) => (mode === MODE.SQL ? MODE.SQL : MODE.ORM);

const mapEmployee = (record) => ({
  id: record.id,
  firstName: record.firstName ?? record.first_name,
  lastName: record.lastName ?? record.last_name,
  email: record.email,
  salary: Number(record.salary),
  status: record.status,
  createdAt: record.createdAt ?? record.created_at,
  updatedAt: record.updatedAt ?? record.updated_at
});

async function listEmployees(mode) {
  if (normalizeMode(mode) === MODE.SQL) {
    const [rows] = await pool.query('SELECT * FROM employees ORDER BY id DESC');
    return rows.map(mapEmployee);
  }
  const employees = await db.Employee.findAll({ order: [['id', 'DESC']] });
  return employees.map((emp) => emp.get({ plain: true }));
}

async function listEmployeeContacts(mode) {
  if (normalizeMode(mode) === MODE.SQL) {
    const [rows] = await pool.query('SELECT id, first_name, last_name, email FROM employees ORDER BY id DESC');
    return rows.map((record) => ({
      id: record.id,
      firstName: record.first_name,
      lastName: record.last_name,
      email: record.email
    }));
  }
  const employees = await db.Employee.findAll({
    attributes: ['id', 'firstName', 'lastName', 'email'],
    order: [['id', 'DESC']]
  });
  return employees.map((emp) => emp.get({ plain: true }));
}

async function getEmployeeById(id, mode) {
  if (normalizeMode(mode) === MODE.SQL) {
    const [rows] = await pool.query('SELECT * FROM employees WHERE id = ?', [id]);
    return rows[0] ? mapEmployee(rows[0]) : null;
  }
  const employee = await db.Employee.findByPk(id);
  return employee ? employee.get({ plain: true }) : null;
}

async function createEmployee(data, mode) {
  if (normalizeMode(mode) === MODE.SQL) {
    const payload = [data.firstName, data.lastName, data.email, data.salary, data.status || 'active'];
    const [result] = await pool.execute(
      'INSERT INTO employees (first_name, last_name, email, salary, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, NOW(), NOW())',
      payload
    );
    return getEmployeeById(result.insertId, MODE.SQL);
  }
  const employee = await db.Employee.create(data);
  return employee.get({ plain: true });
}

async function updateEmployee(id, data, mode) {
  if (normalizeMode(mode) === MODE.SQL) {
    const fields = ['first_name = ?', 'last_name = ?', 'email = ?', 'salary = ?', 'status = ?', 'updated_at = NOW()'];
    const values = [data.firstName, data.lastName, data.email, data.salary, data.status || 'active', id];
    await pool.execute(`UPDATE employees SET ${fields.join(', ')} WHERE id = ?`, values);
    return getEmployeeById(id, MODE.SQL);
  }
  const employee = await db.Employee.findByPk(id);
  if (!employee) return null;
  await employee.update(data);
  return employee.get({ plain: true });
}

async function deleteEmployee(id, mode) {
  if (normalizeMode(mode) === MODE.SQL) {
    const [result] = await pool.execute('DELETE FROM employees WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
  const deleted = await db.Employee.destroy({ where: { id } });
  return deleted > 0;
}

module.exports = {
  listEmployees,
  listEmployeeContacts,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee
};

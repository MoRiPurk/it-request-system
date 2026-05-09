const pool = require("../config/db");

exports.createRequest = async (req, res) => {
  try {

    const {
      equipment_id,
      quantity,
      reason,
      priority
    } = req.body;

    const result = await pool.query(
      `
      INSERT INTO requests
      (
        user_id,
        equipment_id,
        quantity,
        reason,
        priority
      )
      VALUES ($1, $2, $3, $4, $5)
      RETURNING *
      `,
      [
        req.user.id,
        equipment_id,
        quantity,
        reason,
        priority
      ]
    );

    res.status(201).json(result.rows[0]);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};

exports.getRequests = async (req, res) => {
  try {
    let result;

    if (req.user.role === "admin") {
      result = await pool.query(`
        SELECT
          requests.id,
          users.full_name,
          equipments.name AS equipment_name,
          requests.quantity,
          requests.reason,
          requests.priority,
          requests.status,
          requests.created_at
        FROM requests
        JOIN users
          ON users.id = requests.user_id
        JOIN equipments
          ON equipments.id = requests.equipment_id
        ORDER BY requests.created_at DESC
      `);
    } else {
      result = await pool.query(`
        SELECT
          requests.id,
          users.full_name,
          equipments.name AS equipment_name,
          requests.quantity,
          requests.reason,
          requests.priority,
          requests.status,
          requests.created_at
        FROM requests
        JOIN users
          ON users.id = requests.user_id
        JOIN equipments
          ON equipments.id = requests.equipment_id
        WHERE requests.user_id = $1
        ORDER BY requests.created_at DESC
      `, [req.user.id]);
    }

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.updateRequestStatus = async (req, res) => {
  try {

    const { status, admin_note } = req.body;

    const result = await pool.query(
      `
      UPDATE requests
      SET
        status = $1,
        admin_note = $2
      WHERE id = $3
      RETURNING *
      `,
      [
        status,
        admin_note,
        req.params.id
      ]
    );

    res.json(result.rows[0]);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }
};
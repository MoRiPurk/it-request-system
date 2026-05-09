const pool = require("../config/db");

// GET
exports.getEquipments = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT *
      FROM equipments
      ORDER BY created_at DESC
    `);

    res.json(result.rows);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// CREATE
exports.createEquipment = async (req, res) => {
  try {

    const {
      name,
      description,
      stock,
      image_url
    } = req.body;

    const result = await pool.query(
      `
      INSERT INTO equipments
      (
        name,
        description,
        stock,
        image_url
      )
      VALUES ($1, $2, $3, $4)
      RETURNING *
      `,
      [
        name,
        description,
        stock,
        image_url
      ]
    );

    res.status(201).json(result.rows[0]);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// DELETE
exports.deleteEquipment = async (req, res) => {
  try {

    const { id } = req.params;

    await pool.query(
      "DELETE FROM equipments WHERE id = $1",
      [id]
    );

    res.json({
      message: "Deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
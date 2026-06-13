const Contact = require("../models/Contact");
const csv = require("csv-parser");
const XLSX = require("xlsx");
const fs = require("fs");

const uploadContacts = async (req, res) => {
  try {
    const file = req.file;

    if (!file) {
      return res.status(400).json({
        message: "No file uploaded",
      });
    }

    let contacts = [];

    if (file.originalname.endsWith(".csv")) {
      fs.createReadStream(file.path)
        .pipe(csv())
        .on("data", (row) => {
          contacts.push({
            name: row.name,
            email: row.email,
            phone: row.phone,
          });
        })
        .on("end", async () => {
          await Contact.insertMany(contacts);

          res.status(200).json({
            message: "CSV Uploaded Successfully",
            count: contacts.length,
          });
        });
    } else {
      const workbook = XLSX.readFile(file.path);

      const sheet =
        workbook.Sheets[workbook.SheetNames[0]];

      const data =
        XLSX.utils.sheet_to_json(sheet);

      await Contact.insertMany(data);

      res.status(200).json({
        message: "Excel Uploaded Successfully",
        count: data.length,
      });
    }
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  uploadContacts,
};
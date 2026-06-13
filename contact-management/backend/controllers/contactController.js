const Contact = require("../models/Contact");
const { Parser } = require("json2csv");

// Get all contacts
exports.getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.json(contacts);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Add contact with duplicate validation
exports.addContact = async (req, res) => {
  try {
    const { email, phone } = req.body;

    const existingContact =
      await Contact.findOne({
        $or: [
          { email: email },
          { phone: phone },
        ],
      });

    if (existingContact) {
      return res.status(400).json({
        message:
          "Duplicate Contact Found",
      });
    }

    const contact =
      await Contact.create(req.body);

    res.status(201).json(contact);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Search contacts by name
exports.searchContacts = async (req, res) => {
  try {
    const contacts = await Contact.find({
      name: {
        $regex: req.query.name,
        $options: "i",
      },
    });

    res.json(contacts);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update contact
exports.updateContact = async (req, res) => {
  try {
    const contact =
      await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.json(contact);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete contact
exports.deleteContact = async (req, res) => {
  try {
    await Contact.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message:
        "Contact Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Export contacts to CSV
exports.exportContacts = async (req, res) => {
  try {
    const contacts =
      await Contact.find();

    const fields = [
      "name",
      "email",
      "phone",
      "group",
      "tags",
    ];

    const json2csv =
      new Parser({
        fields,
      });

    const csv =
      json2csv.parse(contacts);

    res.header(
      "Content-Type",
      "text/csv"
    );

    res.attachment(
      "contacts.csv"
    );

    return res.send(csv);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Contact Statistics
exports.getStatistics = async (
  req,
  res
) => {
  try {
    const totalContacts =
      await Contact.countDocuments();

    const totalGroups =
      (
        await Contact.distinct(
          "group"
        )
      ).length;

    const vipContacts =
      await Contact.countDocuments({
        tags: "VIP",
      });

    const friendsContacts =
      await Contact.countDocuments({
        group: "Friends",
      });

    res.json({
      totalContacts,
      totalGroups,
      vipContacts,
      friendsContacts,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
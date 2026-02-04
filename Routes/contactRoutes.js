const express = require("express");
const {
       getContact,
       createContact,
       updateContact,
       deleteContact,
       getContactById 
      } = require("../controllers/contactController");
const validateToken = require("../middleWare/validateTokenHandler");

const router = express.Router()

router.use(validateToken);
router.route("/").get(getContact).post(createContact);
router.route("/:id").put(updateContact).delete(deleteContact).get(getContactById)

module.exports = router;
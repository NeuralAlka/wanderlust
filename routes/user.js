const express = require("express");
const router  = express.Router({mergeParams: true});
const wrapAsync = require("../utils/wrapAsync.js")
const ExpressError = require("../utils/ExpressError.js");
const User= require("../models/user.js");
const passport = require("passport");
const {saveRedirectUrl} = require("../middleware.js");

const userController = require("../controllers/user.js");

router.route("/signup")
  .get(userController.rendersignupform)
  .post(wrapAsync(userController.signup));


router.route("/login")
  .get( userController.renderLoginForm)
  .post( 
    saveRedirectUrl,
    passport.authenticate("local" ,{
    failureRedirect : "/login" ,
    failureFlast :true
    }) ,
   userController.login
     );

  

router.get("/logout" ,userController.logout);


module.exports = router;
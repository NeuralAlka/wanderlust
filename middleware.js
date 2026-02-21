const Listing = require("./models/listing");
const Review = require("./models/review.js");
const { listingSchema, reviewSchema } = require("./schema.js");
const ExpressError = require("./utils/ExpressError.js");


 module.exports.validateListing = (req, res, next) => {
  let { error } = listingSchema.validate(req.body);
  if (error) {
    let erroMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, erroMsg);
  } else {
    next();
  }
};

module.exports. validateReview = (req,res,next) =>{
    let {error} = reviewSchema.validate(req.body);
    if(error){
      let erroMsg = error.details.map((el) => el.message ).join(",");
      throw new ExpressError(400,erroMsg);
    }else{
      next();
    }
};



module.exports.isLoggedIn = (req,res,next) =>{
if(!req.isAuthenticated()){
   req.session.redirectUrl = req.originalUrl;
    req.flash("error" , "you must be logged in to create listing!");
    return res.redirect("/login");
  }
  
  next();
}


module.exports.saveRedirectUrl = (req,res,next)=>{
  if( req.session.redirectUrl){
     res.locals.redirectUrl =  req.session.redirectUrl;
  }
  next();
};

module.exports.IsOwner =  async ( req,res,next) =>{
   const { id } = req.params;
   let listing = await Listing.findById(id);
   if(!listing.owner.equals(res.locals.currUser._id)){
    req.flash("error" , "you are not the Owner of this Listing");
     return res.redirect(`/listings/${id}`)
   }
  next();
}

module.exports.IsReviewOwner =  async ( req,res,next) =>{
   const { id ,reviewId } = req.params;
   let review = await Review.findById(reviewId);
   if(!review.author.equals(res.locals.currUser._id)){
    req.flash("error" , "you are not the author of this Review");
     return res.redirect(`/listings/${id}`)
   }
  next();
}

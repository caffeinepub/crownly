import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Type declarations
  type UserType = { #creator; #brand };
  type Product = {
    id : Nat;
    name : Text;
    price : Nat;
    commissionPercent : Nat;
    createdBy : Principal;
    category : ?Text;
  };

  type ProductInput = {
    name : Text;
    price : Nat;
    commissionPercent : Nat;
    category : ?Text;
  };

  type UserProfile = {
    principal : Principal;
    name : Text;
    email : Text;
    userType : UserType;
  };

  type Stats = {
    totalEarnings : Nat;
    totalSales : Nat;
    totalOrders : Nat;
    totalRevenue : Nat;
  };

  type CreatorApplication = {
    id : Nat;
    fullName : Text;
    instagramHandle : Text;
    niche : Text;
    followerCount : Text;
    description : Text;
    submitterPrincipal : Principal;
    submittedAt : Int;
  };

  type CreatorApplicationInput = {
    fullName : Text;
    instagramHandle : Text;
    niche : Text;
    followerCount : Text;
    description : Text;
  };

  type BrandSubmission = {
    id : Nat;
    productName : Text;
    category : Text;
    price : Text;
    commission : Text;
    website : Text;
    submitterPrincipal : Principal;
    submittedAt : Int;
  };

  type BrandSubmissionInput = {
    productName : Text;
    category : Text;
    price : Text;
    commission : Text;
    website : Text;
  };

  // Module-level compare functions
  module Product {
    public func compare(p1 : Product, p2 : Product) : Order.Order {
      Nat.compare(p1.id, p2.id);
    };
  };

  module UserProfile {
    public func compare(u1 : UserProfile, u2 : UserProfile) : Order.Order {
      switch (Principal.compare(u1.principal, u2.principal)) {
        case (#equal) { Text.compare(u1.email, u2.email) };
        case (other) { other };
      };
    };
  };

  module CreatorApplication {
    public func compare(a1 : CreatorApplication, a2 : CreatorApplication) : Order.Order {
      Nat.compare(a1.id, a2.id);
    };
  };

  module BrandSubmission {
    public func compare(b1 : BrandSubmission, b2 : BrandSubmission) : Order.Order {
      Nat.compare(b1.id, b2.id);
    };
  };

  module Principal {
    public func compare(p1 : Principal, p2 : Principal) : Order.Order {
      Text.compare(p1.toText(), p2.toText());
    };
  };

  // State
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  var nextProductId = 1;
  var nextCreatorApplicationId = 1;
  var nextBrandSubmissionId = 1;
  let products = Map.empty<Nat, Product>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  let creatorApplications = Map.empty<Nat, CreatorApplication>();
  let brandSubmissions = Map.empty<Nat, BrandSubmission>();

  // Allows the caller to claim admin if no admin has been assigned yet (first-time setup only)
  public shared ({ caller }) func claimFirstAdminRole() : async Bool {
    AccessControl.claimFirstAdmin(accessControlState, caller);
  };

  // User profile management
  public shared ({ caller }) func createOrUpdateUserProfile(name : Text, email : Text, userType : UserType) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create or update profiles");
    };
    let profile : UserProfile = {
      principal = caller;
      name;
      email;
      userType;
    };
    userProfiles.add(caller, profile);
  };

  public query ({ caller }) func getCurrentUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  // Product management
  public shared ({ caller }) func addProduct(productInput : ProductInput) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add products");
    };
    switch (userProfiles.get(caller)) {
      case (null) { Runtime.trap("User profile not found") };
      case (?userProfile) {
        if (userProfile.userType == #brand) {
          let product : Product = {
            id = nextProductId;
            name = productInput.name;
            price = productInput.price;
            commissionPercent = productInput.commissionPercent;
            createdBy = caller;
            category = productInput.category;
          };
          products.add(nextProductId, product);
          nextProductId += 1;
          product.id;
        } else {
          Runtime.trap("Only brands can add products");
        };
      };
    };
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray().sort();
  };

  public query ({ caller }) func getUserStats() : async Stats {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view stats");
    };
    {
      totalEarnings = 0;
      totalSales = 0;
      totalOrders = 0;
      totalRevenue = 0;
    };
  };

  public query ({ caller }) func getAllUserProfiles() : async [UserProfile] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all user profiles");
    };
    userProfiles.values().toArray().sort();
  };

  // Creator applications
  public shared ({ caller }) func submitCreatorApplication(input : CreatorApplicationInput) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit creator applications");
    };
    let application : CreatorApplication = {
      id = nextCreatorApplicationId;
      fullName = input.fullName;
      instagramHandle = input.instagramHandle;
      niche = input.niche;
      followerCount = input.followerCount;
      description = input.description;
      submitterPrincipal = caller;
      submittedAt = Time.now();
    };
    creatorApplications.add(nextCreatorApplicationId, application);
    nextCreatorApplicationId += 1;
    application.id;
  };

  public query ({ caller }) func getAllCreatorApplications() : async [CreatorApplication] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view creator applications");
    };
    creatorApplications.values().toArray().sort();
  };

  // Brand submissions
  public shared ({ caller }) func submitBrandProductListing(input : BrandSubmissionInput) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit brand product listings");
    };
    let submission : BrandSubmission = {
      id = nextBrandSubmissionId;
      productName = input.productName;
      category = input.category;
      price = input.price;
      commission = input.commission;
      website = input.website;
      submitterPrincipal = caller;
      submittedAt = Time.now();
    };
    brandSubmissions.add(nextBrandSubmissionId, submission);
    nextBrandSubmissionId += 1;
    submission.id;
  };

  public query ({ caller }) func getAllBrandSubmissions() : async [BrandSubmission] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view brand submissions");
    };
    brandSubmissions.values().toArray().sort();
  };

  public query ({ caller }) func getProductsByBrand(brandPrincipal : Principal) : async [Product] {
    products.values().toArray().filter(func(p) { p.createdBy == brandPrincipal });
  };
};

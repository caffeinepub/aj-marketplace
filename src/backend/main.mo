import Order "mo:core/Order";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";

actor {
  type Product = {
    id : Nat;
    productName : Text;
    price : Nat;
    sellerName : Text;
    category : Text;
    imageUrl : Text;
    createdAt : Int;
  };

  module Product {
    public func compare(p1 : Product, p2 : Product) : Order.Order {
      Nat.compare(p1.id, p2.id);
    };
  };

  var productIdCounter = 0;
  let products = Map.empty<Nat, Product>();

  public shared ({ caller }) func addProduct(productName : Text, price : Nat, sellerName : Text, category : Text, imageUrl : Text, createdAt : Int) : async Nat {
    let productId = productIdCounter;
    productIdCounter += 1;

    let product : Product = {
      id = productId;
      productName;
      price;
      sellerName;
      category;
      imageUrl;
      createdAt;
    };

    products.add(productId, product);
    productId;
  };

  public query ({ caller }) func getProduct(productId : Nat) : async Product {
    switch (products.get(productId)) {
      case (null) { Runtime.trap("Product does not exist") };
      case (?product) { product };
    };
  };

  public query ({ caller }) func getAllProducts() : async [Product] {
    products.values().toArray().sort();
  };

  public shared ({ caller }) func deleteProduct(productId : Nat) : async () {
    if (not products.containsKey(productId)) {
      Runtime.trap("Product does not exist");
    };
    products.remove(productId);
  };
};

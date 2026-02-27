from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class Category(db.Model):
    __tablename__ = 'categories'
    id = db.Column(db.Integer, primary_key=True)
    name_en = db.Column(db.String(100), nullable=False)
    name_hi = db.Column(db.String(100), nullable=False)
    icon = db.Column(db.String(100)) # SVG or icon name
    products = db.relationship('Product', backref='category', lazy=True)

class Product(db.Model):
    __tablename__ = 'products'
    id = db.Column(db.Integer, primary_key=True)
    cat_id = db.Column(db.Integer, db.ForeignKey('categories.id'), nullable=False)
    name_en = db.Column(db.String(100), nullable=False)
    name_hi = db.Column(db.String(100), nullable=False)
    price = db.Column(db.Float, nullable=False)
    unit = db.Column(db.String(50), nullable=False) # e.g., "kg", "bundle"
    image_url = db.Column(db.String(255))

class Location(db.Model):
    __tablename__ = 'locations'
    pincode = db.Column(db.String(6), primary_key=True)
    area_name = db.Column(db.String(100), nullable=False)
    delivery_charge = db.Column(db.Float, default=0.0)

class Order(db.Model):
    __tablename__ = 'orders'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.String(100)) # Placeholder for user auth
    total = db.Column(db.Float, nullable=False)
    status = db.Column(db.String(50), default='pending')
    address = db.Column(db.Text, nullable=False)
    pincode = db.Column(db.String(6), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

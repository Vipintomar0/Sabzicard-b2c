from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_migrate import Migrate
from models import db, Category, Product, Location, Order
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
# Replace with your actual database URI
# Defaulting to sqlite for now if no DATABASE_URL is provided, 
# but the plan specified Postgres.
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL', 'sqlite:///sabzicard.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

CORS(app)
db.init_app(app)
migrate = Migrate(app, db)

@app.route('/api/categories', methods=['GET'])
def get_categories():
    categories = Category.query.all()
    return jsonify([{
        'id': c.id,
        'name_en': c.name_en,
        'name_hi': c.name_hi,
        'icon': c.icon
    } for c in categories])

@app.route('/api/products', methods=['GET'])
def get_products():
    cat_id = request.args.get('cat_id')
    if cat_id:
        products = Product.query.filter_by(cat_id=cat_id).all()
    else:
        products = Product.query.all()
    return jsonify([{
        'id': p.id,
        'cat_id': p.cat_id,
        'name_en': p.name_en,
        'name_hi': p.name_hi,
        'price': p.price,
        'unit': p.unit,
        'image_url': p.image_url
    } for p in products])

@app.route('/api/locations/<pincode>', methods=['GET'])
def check_pincode(pincode):
    location = Location.query.get(pincode)
    if location:
        return jsonify({
            'serviced': True,
            'area_name': location.area_name,
            'delivery_charge': location.delivery_charge
        })
    return jsonify({'serviced': False}), 404

@app.route('/api/orders', methods=['POST'])
def create_order():
    data = request.json
    new_order = Order(
        user_id=data.get('user_id', 'guest'),
        total=data['total'],
        address=data['address'],
        pincode=data['pincode'],
        status='pending'
    )
    db.session.add(new_order)
    db.session.commit()
    return jsonify({'id': new_order.id, 'status': 'created'}), 201

if __name__ == '__main__':
    with app.app_context():
        db.create_all() # Quick setup for dev
    app.run(debug=True, port=5000)

from app import app, db
from models import Category, Product, Location

def seed_data():
    with app.app_context():
        # Clear existing data
        db.drop_all()
        db.create_all()

        # Categories
        leafy = Category(name_en='Leafy Vegetables', name_hi='पत्तेदार सब्जियां', icon='🥬')
        roots = Category(name_en='Root Vegetables', name_hi='जड़ वाली सब्जियां', icon='🥕')
        fruity = Category(name_en='Fruit Vegetables', name_hi='फलों वाली सब्जियां', icon='🍅')
        herbs = Category(name_en='Herbs & Others', name_hi='जड़ी-बूटियाँ', icon='🌿')

        db.session.add_all([leafy, roots, fruity, herbs])
        db.session.commit()

        # Products
        p1 = Product(cat_id=leafy.id, name_en='Spinach', name_hi='पालक', price=30.0, unit='bundle')
        p2 = Product(cat_id=roots.id, name_en='Carrot', name_hi='गाजर', price=40.0, unit='kg')
        p3 = Product(cat_id=fruity.id, name_en='Tomato', name_hi='टमाटर', price=25.0, unit='kg')
        p4 = Product(cat_id=herbs.id, name_en='Coriander', name_hi='धनिया', price=10.0, unit='bundle')
        
        db.session.add_all([p1, p2, p3, p4])
        
        # Locations
        l1 = Location(pincode='110001', area_name='Connaught Place, Delhi', delivery_charge=50.0)
        l2 = Location(pincode='400001', area_name='Fort, Mumbai', delivery_charge=60.0)
        l3 = Location(pincode='560001', area_name='City Market, Bangalore', delivery_charge=40.0)
        
        db.session.add_all([l1, l2, l3])
        
        db.session.commit()
        print("Database seeded successfully!")

if __name__ == '__main__':
    seed_data()

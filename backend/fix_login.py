from app import create_app, db
from app.models.user import User
from werkzeug.security import generate_password_hash

app = create_app()

with app.app_context():
    # 1. Wipe and Recreate Tables (Fixes all structural errors)
    db.drop_all()
    db.create_all()

    # 2. Create the Admin User
    admin = User(username='admin')
    admin.password_hash = generate_password_hash('password')
    
    db.session.add(admin)
    db.session.commit()
    print("SUCCESS: Database reset and Admin user created.")
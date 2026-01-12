from app import create_app, db
from app.models.user import User
from werkzeug.security import generate_password_hash

app = create_app()

with app.app_context():
    # 1. Check if tables exist, if not create them
    db.create_all()

    # 2. Check if admin already exists to avoid duplicates
    existing_user = User.query.filter_by(username='admin').first()
    
    if existing_user:
        print("Admin user already exists!")
    else:
        # 3. Create the new Admin User
        new_user = User(username='admin')
        
        # Try strictly setting the password hash
        new_user.password_hash = generate_password_hash('password')
        
        db.session.add(new_user)
        db.session.commit()
        print("✅ SUCCESS: Admin user created!")
        print("Username: admin")
        print("Password: password")
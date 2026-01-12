from app import create_app

# 1. Create the App using the Factory Pattern (IoC)
app = create_app()

if __name__ == "__main__":
    # 2. Force the server to run on Port 5000
    print("Starting Flask Server...")
    app.run(debug=True, port=5000)
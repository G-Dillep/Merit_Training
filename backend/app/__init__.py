from flask import Flask, app
from flask_cors import CORS
from flask_migrate import Migrate
from .config import Config
from .extensions import db, jwt
from app.models import user, ticket
from app.routes.auth_routes import auth_bp
from app.routes.ticket_routes import ticket_bp
migrate = Migrate()

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # Enable CORS for React frontend
    CORS(app, origins=["http://localhost:3000"], supports_credentials=True)

    db.init_app(app)
    jwt.init_app(app)
    migrate.init_app(app, db)

    
    app.register_blueprint(auth_bp)
    app.register_blueprint(ticket_bp)


    @app.route("/health", methods=["GET"])
    def health_check():
        return {"status": "Backend running"}, 200

    return app

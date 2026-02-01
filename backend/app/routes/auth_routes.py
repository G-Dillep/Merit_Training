from flask import Blueprint, request
from app.extensions import db
from app.models import user
from app.models.user import User
from flask_jwt_extended import create_access_token
from datetime import timedelta

auth_bp = Blueprint("auth", __name__, url_prefix="/api/auth")


@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json()

    required_fields = ["name", "email", "password", "role"]
    if not all(field in data for field in required_fields):
        return {"message": "Missing required fields"}, 400

    if User.query.filter_by(email=data["email"]).first():
        return {"message": "Email already exists"}, 409

    if data["role"] not in ["employee", "agent"]:
        return {"message": "Invalid role"}, 400

    user = User(
        name=data["name"],
        email=data["email"],
        role=data["role"]
    )
    user.set_password(data["password"])

    db.session.add(user)
    db.session.commit()

    return {"message": "User registered successfully"}, 201

@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()

    if not data or "email" not in data or "password" not in data:
        return {"message": "Email and password required"}, 400

    user = User.query.filter_by(email=data["email"]).first()

    if not user or not user.check_password(data["password"]):
        return {"message": "Invalid credentials"}, 401

    access_token = create_access_token(
        identity=str(user.id),   # MUST be string
        additional_claims={
        "role": user.role
        }
    )

    return {
        "access_token": access_token,
        "role": user.role
    }, 200

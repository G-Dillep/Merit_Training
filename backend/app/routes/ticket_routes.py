from flask import Blueprint, request
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt
from app.extensions import db
from app.models.ticket import Ticket
from app.models.user import User

ticket_bp = Blueprint("tickets", __name__, url_prefix="/api/tickets")



@ticket_bp.route("", methods=["POST"])
@jwt_required()
def create_ticket():
    data = request.get_json()
    user_id = int(get_jwt_identity())
    role = get_jwt()["role"]

    if role != "employee":
        return {"message": "Only employees can create tickets"}, 403

    required = ["title", "description", "priority"]
    if not all(k in data for k in required):
        return {"message": "Missing required fields"}, 400

    ticket = Ticket(
        title=data["title"],
        description=data["description"],
        priority=data["priority"],
        created_by=user_id
    )

    db.session.add(ticket)
    db.session.commit()

    return {"message": "Ticket created successfully"}, 201


@ticket_bp.route("", methods=["GET"])
@jwt_required()
def get_tickets():
    user_id = int(get_jwt_identity())
    role = get_jwt()["role"]

    if role == "agent":
        tickets = Ticket.query.all()
    else:
        tickets = Ticket.query.filter_by(created_by=user_id).all()

    return [{
        "id": t.id,
        "title": t.title,
        "description": t.description,
        "status": t.status,
        "priority": t.priority
    } for t in tickets], 200


@ticket_bp.route("/<int:ticket_id>", methods=["PUT"])
@jwt_required()
def update_ticket(ticket_id):
    user_id = int(get_jwt_identity())
    role = get_jwt()["role"]
    ticket = Ticket.query.get(ticket_id)

    if not ticket:
        return {"message": "Ticket not found"}, 404

    if role != "employee" or ticket.created_by != user_id:
        return {"message": "Unauthorized"}, 403

    data = request.get_json()
    ticket.title = data.get("title", ticket.title)
    ticket.description = data.get("description", ticket.description)
    ticket.priority = data.get("priority", ticket.priority)

    db.session.commit()
    return {"message": "Ticket updated"}, 200


@ticket_bp.route("/<int:ticket_id>/status", methods=["PATCH"])
@jwt_required()
def update_status(ticket_id):
    user_id = int(get_jwt_identity())
    role = get_jwt()["role"]
    if role != "agent":
        return {"message": "Only agents can update status"}, 403

    ticket = Ticket.query.get(ticket_id)
    if not ticket:
        return {"message": "Ticket not found"}, 404

    data = request.get_json()
    ticket.status = data.get("status", ticket.status)

    db.session.commit()
    return {"message": "Status updated"}, 200


@ticket_bp.route("/<int:ticket_id>", methods=["DELETE"])
@jwt_required()
def delete_ticket(ticket_id):
    user_id = int(get_jwt_identity())
    role = get_jwt()["role"]
    if role != "agent":
        return {"message": "Only agents can delete tickets"}, 403

    ticket = Ticket.query.get(ticket_id)
    if not ticket:
        return {"message": "Ticket not found"}, 404

    db.session.delete(ticket)
    db.session.commit()
    return {"message": "Ticket deleted"}, 200



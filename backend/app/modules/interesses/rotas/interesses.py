from flask import Blueprint, jsonify, request
from app.models.interesse import (
    get_interesses,
    add_interesse,
    update_interesse,
    delete_interesse,
)

interesses_bp = Blueprint('interesses', __name__)

@interesses_bp.route('/interesses' , methods=['GET'])
def listar_interesses():
    usuario_id = 1 # Substituir pelo id do usuário autenticado pelo token Firebase
    interesses = get_interesses(usuario_id)
    return jsonify(interesses)


@interesses_bp.route('/interesses' , methods=['POST'])
def adcionar_interesse():
   dados = request.get_json()
   tecnologia = dados.get('tecnologia')
   usuario_id = 1 # Substituir pelo id do usuário autenticado pelo token Firebase
   resultado = add_interesse(usuario_id, tecnologia)
   return jsonify(resultado)


@interesses_bp.route('/interesses/<int:id>' , methods=['PUT'])
def editar_interesse(id):
    dados = request.get_json()
    tecnologia = dados.get('tecnologia')
    usuario_id = 1 # Substituir pelo id do usuário autenticado pelo token Firebase
    resultado = update_interesse(id,usuario_id, tecnologia)
    return jsonify(resultado)


@interesses_bp.route('/interesses/<int:id>' , methods=['DELETE'])
def remover_interesse(id):
    usuario_id = 1 # Substituir pelo id do usuário autenticado pelo token Firebase
    resultado = delete_interesse(id,usuario_id)
    return jsonify(resultado)
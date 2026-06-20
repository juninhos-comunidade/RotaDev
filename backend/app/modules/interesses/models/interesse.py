import os
import psycopg2
from psycopg2.extras import RealDictCursor
from dotenv import load_dotenv

load_dotenv()

def get_connection():
    return psycopg2.connect(
        host=os.getenv("DB_HOST"),
        database=os.getenv("DB_NAME"),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
    )

def get_interesses(usuario_id):
    conn = get_connection()
    cur = conn.cursor(cursor_factory=RealDictCursor)
    cur.execute("SELECT * FROM interesses WHERE usuario_id = %s", (usuario_id,))
    resultado = cur.fetchall()
    cur.close()
    conn.close()
    return resultado

def add_interesse(usuario_id, tecnologia):
    conn = get_connection()
    cur = conn.cursor(cursor_factory=RealDictCursor)
    cur.execute( "SELECT * FROM interesses WHERE usuario_id = %s AND tecnologia = %s",
                 (usuario_id, tecnologia))
    existe = cur.fetchone()
    if existe:
        cur.close()
        conn.close()
        return {"ERRO!": "Tecnologia já cadastrada!"}
    cur.execute("INSERT INTO interesses (usuario_id, tecnologia) VALUES (%s, %s) RETURNING *",
                (usuario_id, tecnologia))
    novo_interesse = cur.fetchone()
    conn.commit()
    cur.close()
    conn.close()
    return novo_interesse

def update_interesse(id,usuario_id, tecnologia):
    conn = get_connection()
    cur = conn.cursor(cursor_factory=RealDictCursor)
    cur.execute("UPDATE interesses SET tecnologia = %s WHERE id = %s AND usuario_id = %s "
                      "RETURNING *",(tecnologia,id,usuario_id))
    atualizado = cur.fetchone()
    conn.commit()
    cur.close()
    conn.close()
    return atualizado

def delete_interesse(id, usuario_id):
    conn = get_connection()
    cur = conn.cursor(cursor_factory=RealDictCursor)
    cur.execute("DELETE FROM interesses WHERE id = %s AND usuario_id = %s RETURNING *",
                (id, usuario_id))
    removido = cur.fetchone()
    conn.commit()
    cur.close()
    conn.close()
    return removido

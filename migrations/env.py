from alembic import context

from app.baza import engine

with engine.connect() as baglanti:
    context.configure(connection=baglanti)
    with context.begin_transaction():
        context.run_migrations()

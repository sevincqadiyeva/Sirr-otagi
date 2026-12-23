"""Oyun: status və gediş sayı"""

import sqlalchemy as sa
from alembic import op

revision = "0003"
down_revision = "0002"


def upgrade():
    op.create_table(
        "oyunlar",
        sa.Column("id", sa.Integer, primary_key=True),
        sa.Column("status", sa.String, nullable=False),
        sa.Column("gedis_sayi", sa.Integer, nullable=False),
    )


def downgrade():
    op.drop_table("oyunlar")

"""İnventar: oyunçular, əşyalar, götürülmüş əşyalar"""

import sqlalchemy as sa
from alembic import op

revision = "0002"
down_revision = "0001"


def upgrade():
    op.create_table(
        "oyuncular",
        sa.Column("oyun_id", sa.Integer, primary_key=True, autoincrement=False),
        sa.Column("otaq", sa.String, nullable=False),
    )
    esyalar = op.create_table(
        "esyalar",
        sa.Column("ad", sa.String, primary_key=True),
        sa.Column("otaq", sa.String, nullable=False),
    )
    op.create_table(
        "goturulmus_esyalar",
        sa.Column("oyun_id", sa.Integer, primary_key=True),
        sa.Column("esya", sa.String, sa.ForeignKey("esyalar.ad"), primary_key=True),
    )

    op.bulk_insert(
        esyalar,
        [
            {"ad": "mis açar", "otaq": "Kitabxana"},
            {"ad": "qızıl açar", "otaq": "Laboratoriya"},
        ],
    )


def downgrade():
    op.drop_table("goturulmus_esyalar")
    op.drop_table("esyalar")
    op.drop_table("oyuncular")

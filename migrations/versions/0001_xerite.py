"""Xəritə: otaqlar, qapılar, açılmış qapılar"""

import sqlalchemy as sa
from alembic import op

revision = "0001"
down_revision = None


def upgrade():
    otaqlar = op.create_table(
        "otaqlar",
        sa.Column("ad", sa.String, primary_key=True),
    )
    qapilar = op.create_table(
        "qapilar",
        sa.Column("id", sa.Integer, primary_key=True),
        sa.Column("otaq1", sa.String, sa.ForeignKey("otaqlar.ad"), nullable=False),
        sa.Column("otaq2", sa.String, sa.ForeignKey("otaqlar.ad"), nullable=False),
        sa.Column("acar", sa.String, nullable=True),
    )
    op.create_table(
        "acilmis_qapilar",
        sa.Column("oyun_id", sa.Integer, primary_key=True),
        sa.Column("qapi_id", sa.Integer, sa.ForeignKey("qapilar.id"), primary_key=True),
    )

    op.bulk_insert(
        otaqlar,
        [{"ad": "Giriş"}, {"ad": "Kitabxana"}, {"ad": "Laboratoriya"}, {"ad": "Çıxış"}],
    )
    op.bulk_insert(
        qapilar,
        [
            {"id": 1, "otaq1": "Giriş", "otaq2": "Kitabxana", "acar": None},
            {"id": 2, "otaq1": "Kitabxana", "otaq2": "Laboratoriya", "acar": "mis açar"},
            {"id": 3, "otaq1": "Laboratoriya", "otaq2": "Çıxış", "acar": "qızıl açar"},
        ],
    )


def downgrade():
    op.drop_table("acilmis_qapilar")
    op.drop_table("qapilar")
    op.drop_table("otaqlar")

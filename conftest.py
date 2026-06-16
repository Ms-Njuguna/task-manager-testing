import pytest
from sqlalchemy import create_engine

TEST_DATABASE_URL = (
    "postgresql://test_user:test_password@localhost:5432/task_manager_test"
)

@pytest.fixture(scope="session")
def db_engine():
    engine = create_engine(TEST_DATABASE_URL)
    return engine
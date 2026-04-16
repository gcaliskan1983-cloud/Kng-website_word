"""
Run this script once to create all database tables
Usage: python create_tables.py
"""

from database_mysql import engine, Base
from models_mysql import ContactInquiry, StatusCheck

def create_tables():
    print("Creating database tables...")
    Base.metadata.create_all(bind=engine)
    print("✅ Tables created successfully!")
    print("Tables: contact_inquiries, status_checks")

if __name__ == "__main__":
    create_tables()

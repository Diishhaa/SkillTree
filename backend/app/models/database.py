from sqlalchemy import Column, Integer, String, Float, ForeignKey, Boolean, Table
from sqlalchemy.orm import relationship, declarative_base

Base = declarative_base()

# Many-to-many relationship for prerequisites
prerequisites = Table(
    'prerequisites', Base.metadata,
    Column('topic_id', Integer, ForeignKey('topics.id'), primary_key=True),
    Column('prereq_id', Integer, ForeignKey('topics.id'), primary_key=True)
)

class User(Base):
    __tablename__ = 'users'
    id = Column(Integer, primary_key=True)
    username = Column(String, unique=True)
    xp = Column(Integer, default=0)
    level = Column(Integer, default=1)
    progress = relationship("UserProgress", back_populates="user")

class Topic(Base):
    __tablename__ = 'topics'
    id = Column(Integer, primary_key=True)
    name = Column(String)
    description = Column(String)
    # Self-referential many-to-many
    prereqs = relationship(
        "Topic",
        secondary=prerequisites,
        primaryjoin=id == prerequisites.c.topic_id,
        secondaryjoin=id == prerequisites.c.prereq_id,
        backref="required_for"
    )

class UserProgress(Base):
    __tablename__ = 'user_progress'
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('users.id'))
    topic_id = Column(Integer, ForeignKey('topics.id'))
    p_l = Column(Float, default=0.3)  # Mastery probability
    is_mastered = Column(Boolean, default=False)
    
    user = relationship("User", back_populates="progress")
    topic = relationship("Topic")

class Question(Base):
    __tablename__ = 'questions'
    id = Column(Integer, primary_key=True)
    topic_id = Column(Integer, ForeignKey('topics.id'))
    text = Column(String)
    correct_answer = Column(String)
    options = Column(String)  # JSON string of options

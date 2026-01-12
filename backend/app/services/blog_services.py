from ..models.post import Post
from ..extensions import db

class BlogService:
    @staticmethod
    def get_all_posts():
        # LOGIC: Fetch all posts and return them as a list of dictionaries
        posts = Post.query.all()
        return [{"id": p.id, "title": p.title, "content": p.content} for p in posts]

    @staticmethod
    def create_post(data):
        # LOGIC: Create a new post in the database
        new_post = Post(title=data['title'], content=data['content'])
        db.session.add(new_post)
        db.session.commit()
        return new_post
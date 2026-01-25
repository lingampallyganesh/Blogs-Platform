from flask import Blueprint, jsonify, request
from ..models.post import Post, Comment
from ..extensions import db

blog_bp = Blueprint('blog', __name__)

@blog_bp.route('/', methods=['GET'])
def get_posts():
    # Return posts with comments
    posts = Post.query.all()
    results = []
    for p in posts:
        comments = [{"id": c.id, "content": c.content} for c in p.comments]
        results.append({
            "id": p.id, 
            "title": p.title, 
            "content": p.content,
            "comments": comments
        })
    return jsonify(results), 200

@blog_bp.route('/', methods=['POST'])
def create_post():
    data = request.json
    new_post = Post(title=data['title'], content=data['content'])
    db.session.add(new_post)
    db.session.commit()
    return jsonify({"message": "Post created"}), 201

@blog_bp.route('/<int:post_id>/comments', methods=['POST'])
def add_comment(post_id):
    data = request.json
    new_comment = Comment(content=data['content'], post_id=post_id)
    db.session.add(new_comment)
    db.session.commit()
    return jsonify({"message": "Comment added"}), 201
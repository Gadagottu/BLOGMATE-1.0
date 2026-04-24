"""
Custom exceptions for the BlogMate API
"""


class BlogMateException(Exception):
    """Base exception for BlogMate API"""
    pass


class BlogNotFoundException(BlogMateException):
    """Raised when a blog or domain is not found"""
    pass


class ArticleNotFoundException(BlogMateException):
    """Raised when a specific article is not found"""
    pass


class GenerationFailedException(BlogMateException):
    """Raised when blog generation fails"""
    pass


class InvalidDomainException(BlogMateException):
    """Raised when an invalid domain is provided"""
    pass

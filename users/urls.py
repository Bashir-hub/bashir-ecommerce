# ============================================================
# users/urls.py — User URL Routes
#
# Maps URL paths to their views.
#
# Routes:
#   POST /api/users/register/        → RegisterView
#   POST /api/users/login/           → TokenObtainPairView (JWT)
#   POST /api/users/login/refresh/   → TokenRefreshView (JWT)
#   GET  /api/users/profile/         → ProfileView
#   PUT  /api/users/profile/         → ProfileView
#   POST /api/users/change-password/ → ChangePasswordView
# ============================================================

from django.urls import path

# JWT views handle login and token refresh automatically
from rest_framework_simplejwt.views import (
    TokenObtainPairView,  # Login — returns access + refresh tokens
    TokenRefreshView,     # Get new access token using refresh token
)

from .views import RegisterView, ProfileView, ChangePasswordView

urlpatterns = [

    # Register a new account
    # React sends: email, first_name, last_name, password
    path(
        'register/',
        RegisterView.as_view(),
        name = 'user-register',
    ),

    # Login — returns JWT access and refresh tokens
    # React sends: email, password
    # Django returns: access token + refresh token
    path(
        'login/',
        TokenObtainPairView.as_view(),
        name = 'user-login',
    ),

    # Refresh expired access token
    # React sends: refresh token
    # Django returns: new access token
    path(
        'login/refresh/',
        TokenRefreshView.as_view(),
        name = 'token-refresh',
    ),

    # Get or update user profile
    path(
        'profile/',
        ProfileView.as_view(),
        name = 'user-profile',
    ),

    # Change password
    path(
        'change-password/',
        ChangePasswordView.as_view(),
        name = 'change-password',
    ),

]

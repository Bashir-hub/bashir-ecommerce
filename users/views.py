# ============================================================
# users/views.py — User API Views
#
# This file handles all user-related API endpoints:
#
#   1. RegisterView       → POST /api/users/register/
#      Creates a new user account
#
#   2. ProfileView        → GET/PUT /api/users/profile/
#      Get or update logged-in user's profile
#
#   3. ChangePasswordView → POST /api/users/change-password/
#      Change logged-in user's password
#
# JWT login and token refresh are handled automatically
# by djangorestframework-simplejwt — no extra code needed!
# ============================================================

from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny

from .serializers import (
    RegisterSerializer,
    UserSerializer,
    ChangePasswordSerializer,
)


# ── View 1: User Registration ─────────────────────────────────

class RegisterView(APIView):
    """
    Handles new user registration.
    Anyone can access this endpoint — no login required.
    POST /api/users/register/
    """

    # Allow anyone to register — no authentication needed
    permission_classes = [AllowAny]

    def post(self, request):
        """
        Creates a new user account.
        React sends: email, first_name, last_name, password, password2
        Django returns: success message
        """
        # Pass the incoming data to the serializer
        serializer = RegisterSerializer(data=request.data)

        if serializer.is_valid():
            # Data is valid — create the user
            serializer.save()

            # Return success response
            return Response(
                {
                    'message' : 'Account created successfully! Please login.',
                    'status'  : 'success',
                },
                status = status.HTTP_201_CREATED
            )

        # Validation failed — return errors to React
        return Response(
            serializer.errors,
            status = status.HTTP_400_BAD_REQUEST
        )


# ── View 2: User Profile ──────────────────────────────────────

class ProfileView(APIView):
    """
    Get or update the logged-in user's profile.
    Requires authentication — user must be logged in.
    GET /api/users/profile/  → get profile data
    PUT /api/users/profile/  → update profile data
    """

    # Only logged-in users can access their profile
    permission_classes = [IsAuthenticated]

    def get(self, request):
        """
        Returns the logged-in user's profile data.
        request.user is automatically set by JWT authentication.
        """
        # Serialize the current user's data
        serializer = UserSerializer(request.user)

        # Return the user data as JSON
        return Response(serializer.data)

    def put(self, request):
        """
        Updates the logged-in user's profile.
        React sends updated fields like phone, address etc.
        """
        # partial=True means not all fields are required
        # User can update just one field at a time
        serializer = UserSerializer(
            request.user,
            data    = request.data,
            partial = True,
        )

        if serializer.is_valid():
            # Save the updated profile
            serializer.save()

            return Response(
                {
                    'message' : 'Profile updated successfully!',
                    'user'    : serializer.data,
                }
            )

        return Response(
            serializer.errors,
            status = status.HTTP_400_BAD_REQUEST
        )


# ── View 3: Change Password ───────────────────────────────────

class ChangePasswordView(APIView):
    """
    Allows logged-in users to change their password.
    POST /api/users/change-password/
    """

    # Only logged-in users can change their password
    permission_classes = [IsAuthenticated]

    def post(self, request):
        """
        Changes the logged-in user's password.
        React sends: old_password, new_password, new_password2
        """
        serializer = ChangePasswordSerializer(data=request.data)

        if serializer.is_valid():
            # Get the current user
            user = request.user

            # Check if old password is correct
            if not user.check_password(
                serializer.validated_data['old_password']
            ):
                return Response(
                    {'old_password': 'Current password is incorrect.'},
                    status = status.HTTP_400_BAD_REQUEST
                )

            # Set the new password
            user.set_password(serializer.validated_data['new_password'])
            user.save()

            return Response(
                {'message': 'Password changed successfully!'}
            )

        return Response(
            serializer.errors,
            status = status.HTTP_400_BAD_REQUEST
        )

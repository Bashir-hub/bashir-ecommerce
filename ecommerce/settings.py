# ============================================================
# ecommerce/settings.py — Django Settings
#
# Works for both local development and Railway deployment.
# Reads sensitive values from environment variables.
# ============================================================

from pathlib import Path
from datetime import timedelta
import os
from dotenv import load_dotenv

# Load variables from .env file when running locally
load_dotenv()

BASE_DIR = Path(__file__).resolve().parent.parent


# ── Security ──────────────────────────────────────────────────

# Read SECRET_KEY from environment
SECRET_KEY = os.environ.get(
    'SECRET_KEY',
    'django-insecure-fallback-change-in-production'
)

# True locally, False on Railway
DEBUG = os.environ.get('DEBUG', 'True') == 'True'

# Read allowed hosts as comma-separated string
ALLOWED_HOSTS = os.environ.get(
    'ALLOWED_HOSTS',
    'localhost,127.0.0.1'
).split(',')


# ── Installed Apps ────────────────────────────────────────────

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',

    # Third-party apps
    'rest_framework',               # Django REST Framework
    'rest_framework_simplejwt',     # JWT authentication
    'corsheaders',                  # CORS headers for React

    # Our custom Django apps
    'users',                        # User registration and login
    'products',                     # Product catalogue
    'orders',                       # Shopping cart and orders
    'payments',                     # Paystack payment integration
]


# ── Middleware ────────────────────────────────────────────────

MIDDLEWARE = [
    # CORS must come first
    'corsheaders.middleware.CorsMiddleware',
    'django.middleware.security.SecurityMiddleware',
    # WhiteNoise serves static files in production
    'whitenoise.middleware.WhiteNoiseMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]


# ── CORS Settings ─────────────────────────────────────────────

CORS_ALLOWED_ORIGINS = os.environ.get(
    'CORS_ALLOWED_ORIGINS',
    'http://localhost:3000,http://127.0.0.1:3000'
).split(',')

# Allow cookies and auth headers across origins
CORS_ALLOW_CREDENTIALS = True


# ── CSRF Settings ─────────────────────────────────────────────

CSRF_TRUSTED_ORIGINS = os.environ.get(
    'CSRF_TRUSTED_ORIGINS',
    'http://localhost:3000,http://localhost:8000'
).split(',')


# ── URLs & Templates ──────────────────────────────────────────

ROOT_URLCONF = 'ecommerce.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS'   : [BASE_DIR / 'templates'],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'ecommerce.wsgi.application'


# ── Custom User Model ─────────────────────────────────────────
# We use a custom user model from our users app
# This allows us to add extra fields like phone number
AUTH_USER_MODEL = 'users.CustomUser'


# ── Database ──────────────────────────────────────────────────

DATABASE_URL = os.environ.get('DATABASE_URL')

if DATABASE_URL:
    # Production: Railway PostgreSQL
    import dj_database_url
    DATABASES = {'default': dj_database_url.parse(DATABASE_URL)}
else:
    # Local development: SQLite
    DATABASES = {
        'default': {
            'ENGINE': 'django.db.backends.sqlite3',
            'NAME'  : BASE_DIR / 'db.sqlite3',
        }
    }


# ── JWT Authentication Settings ───────────────────────────────

REST_FRAMEWORK = {
    # Use JWT tokens for authentication
    'DEFAULT_AUTHENTICATION_CLASSES': (
        'rest_framework_simplejwt.authentication.JWTAuthentication',
    ),
    # By default require authentication for all endpoints
    # Individual views can override this
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.IsAuthenticatedOrReadOnly',
    ],
    'DEFAULT_RENDERER_CLASSES': [
        'rest_framework.renderers.JSONRenderer',
    ],
}

# JWT token expiry settings
SIMPLE_JWT = {
    # Access token expires after 1 day
    'ACCESS_TOKEN_LIFETIME' : timedelta(days=1),
    # Refresh token expires after 7 days
    'REFRESH_TOKEN_LIFETIME': timedelta(days=7),
    # Generate new refresh token on each use
    'ROTATE_REFRESH_TOKENS' : True,
}


# ── Paystack Settings ─────────────────────────────────────────
# Get these from dashboard.paystack.com

PAYSTACK_SECRET_KEY = os.environ.get('PAYSTACK_SECRET_KEY', '')
PAYSTACK_PUBLIC_KEY = os.environ.get('PAYSTACK_PUBLIC_KEY', '')


# ── Password Validators ───────────────────────────────────────

AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator'},
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator'},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator'},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator'},
]


# ── Localisation ──────────────────────────────────────────────

LANGUAGE_CODE = 'en-us'
TIME_ZONE     = 'Africa/Lagos'
USE_I18N      = True
USE_TZ        = True


# ── Static & Media Files ──────────────────────────────────────

STATIC_URL  = '/static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'
STATICFILES_STORAGE = 'whitenoise.storage.CompressedManifestStaticFilesStorage'

# Media files — uploaded product images
MEDIA_URL  = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'


# ── Admin Customisation ───────────────────────────────────────

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

admin.site.site_url    = 'http://localhost:3000'
admin.site.site_header = 'BSI E-Commerce Admin'
admin.site.site_title  = 'BSI E-Commerce'
admin.site.index_title = 'Store Dashboard'

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/users/', include('users.urls')),

    # These will be uncommented as we build each app
    path('api/products/', include('products.urls')),
    path('api/orders/',   include('orders.urls')),
    path('api/payments/', include('payments.urls')),

] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
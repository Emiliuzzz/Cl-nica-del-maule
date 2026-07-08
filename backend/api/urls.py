from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ClinicInfoViewSet, ServiceViewSet, ContactMessageViewSet

router = DefaultRouter()
router.register(r'info', ClinicInfoViewSet, basename='clinic-info')
router.register(r'services', ServiceViewSet, basename='services')
router.register(r'contact', ContactMessageViewSet, basename='contact')

urlpatterns = [
    path('', include(router.urls)),
]

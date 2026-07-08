from rest_framework import viewsets, mixins, status
from rest_framework.response import Response
from rest_framework.decorators import action
from .models import ClinicInfo, Service, ContactMessage
from .serializers import ClinicInfoSerializer, ServiceSerializer, ContactMessageSerializer

class ClinicInfoViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint that allows ClinicInfo to be viewed.
    """
    queryset = ClinicInfo.objects.all()
    serializer_class = ClinicInfoSerializer

    def list(self, request, *args, **kwargs):
        # We ensure there is always at least one ClinicInfo entry
        if not ClinicInfo.objects.exists():
            ClinicInfo.objects.create()
        
        # Return the first entry directly instead of a list, making it easier for the frontend
        info = ClinicInfo.objects.first()
        serializer = self.get_serializer(info)
        return Response(serializer.data)

class ServiceViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint that allows active services to be viewed.
    """
    queryset = Service.objects.filter(is_active=True).order_by('order', 'title')
    serializer_class = ServiceSerializer

class ContactMessageViewSet(mixins.CreateModelMixin, viewsets.GenericViewSet):
    """
    API endpoint that allows contact messages to be created (submitted).
    """
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer

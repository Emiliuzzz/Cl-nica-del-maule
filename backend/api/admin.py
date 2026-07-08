from django.contrib import admin
from .models import ClinicInfo, Service, ContactMessage

@admin.register(ClinicInfo)
class ClinicInfoAdmin(admin.ModelAdmin):
    list_display = ('name', 'phone', 'email', 'address')
    
    # We restrict adding and deleting to ensure it works as a singleton configuration
    def has_add_permission(self, request):
        # Allow adding only if no objects exist yet
        if self.model.objects.count() >= 1:
            return False
        return super().has_add_permission(request)

    def has_delete_permission(self, request, obj=None):
        # We don't want the user to accidentally delete the clinic configuration
        return False

@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ('title', 'icon_name', 'order', 'is_active')
    list_editable = ('order', 'is_active')
    search_fields = ('title', 'short_description')
    list_filter = ('is_active',)

@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'phone', 'subject', 'created_at', 'is_read')
    list_filter = ('is_read', 'created_at')
    search_fields = ('name', 'email', 'subject', 'message')
    readonly_fields = ('name', 'email', 'phone', 'subject', 'message', 'created_at')
    
    # We prevent manual editing and adding of contact messages
    def has_add_permission(self, request):
        return False
    
    def has_change_permission(self, request, obj=None):
        # Only allow changing details if it's marking as read
        return True

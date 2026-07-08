from django.db import models

class ClinicInfo(models.Model):
    name = models.CharField(max_length=100, default="CEOM")
    address = models.CharField(max_length=255, default="30 Oriente 1562, oficina 907, Centro Las Rastras III, Talca")
    phone = models.CharField(max_length=50, default="+56 71 2981436")
    whatsapp = models.CharField(max_length=50, default="+569 4003 4778")
    email = models.EmailField(default="contacto@ceom.cl")
    schedule = models.TextField(default="Lunes a viernes de 9:00 a 19:00 hrs")
    map_iframe_url = models.TextField(
        default="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3278.4725574519965!2d-71.6212173!3d-35.4307525!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x96f6e5c8eef8cfdf%3A0x1fbfa70198083818!2sCentro%20Las%20Rastras%20III!5e0!3m2!1ses-419!2scl!4v1700000000000!5m2!1ses-419!2scl",
        help_text="URL del iframe de Google Maps (src)"
    )
    instagram_url = models.URLField(blank=True, null=True)
    facebook_url = models.URLField(blank=True, null=True)

    class Meta:
        verbose_name = "Información de la Clínica"
        verbose_name_plural = "Información de la Clínica"

    def __str__(self):
        return self.name

class Service(models.Model):
    title = models.CharField(max_length=100)
    short_description = models.TextField()
    long_description = models.TextField()
    icon_name = models.CharField(
        max_length=50, 
        default="activity", 
        help_text="Nombre de icono para el frontend (ej. shield, activity, heart)"
    )
    video_url = models.URLField(blank=True, null=True, help_text="Enlace de video de demostración (YouTube/Vimeo/etc.)")
    image = models.ImageField(upload_to='services/', blank=True, null=True)
    order = models.IntegerField(default=0, help_text="Orden de visualización en el sitio")
    is_active = models.BooleanField(default=True)

    class Meta:
        verbose_name = "Tratamiento / Servicio"
        verbose_name_plural = "Tratamientos / Servicios"
        ordering = ['order', 'title']

    def __str__(self):
        return self.title

class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=50, blank=True, null=True)
    subject = models.CharField(max_length=150, blank=True, null=True)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)

    class Meta:
        verbose_name = "Mensaje de Contacto"
        verbose_name_plural = "Mensajes de Contacto"
        ordering = ['-created_at']

    def __str__(self):
        return f"Mensaje de {self.name} - {self.subject or 'Sin Asunto'}"

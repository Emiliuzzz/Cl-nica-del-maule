from django.db import models

class ClinicInfo(models.Model):
    name = models.CharField(max_length=100, default="Clínica de Ortodoncia Dr. Carlos")
    address = models.CharField(max_length=255, default="1 Sur 690, oficinas 811–812, Edificio Plaza, Talca")
    phone = models.CharField(max_length=50, default="+56 9 3234 8246")
    whatsapp = models.CharField(max_length=50, default="56932348246")
    email = models.EmailField(blank=True, null=True, default="contacto@drcarlos.cl")
    schedule = models.TextField(default="Lunes a viernes de 9:00 a 19:00 hrs")
    map_iframe_url = models.TextField(
        default="https://maps.google.com/maps?q=1+Sur+690,+Talca,+Chile&t=&z=16&ie=UTF8&iwloc=&output=embed",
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
        help_text="Nombre de icono para el frontend (ej. tooth, sparkles, smile, baby)"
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
    email = models.EmailField(blank=True, null=True)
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

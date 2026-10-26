from django.db import migrations

def update_clinic_and_services(apps, schema_editor):
    ClinicInfo = apps.get_model('api', 'ClinicInfo')
    Service = apps.get_model('api', 'Service')

    # Update or create ClinicInfo singleton
    clinic = ClinicInfo.objects.first()
    if not clinic:
        clinic = ClinicInfo()

    clinic.name = "Clínica de Ortodoncia Dr. Carlos"
    clinic.address = "1 Sur 690, oficinas 811–812, Edificio Plaza, Talca"
    clinic.phone = "+56 9 3234 8246"
    clinic.whatsapp = "56932348246"
    clinic.email = "contacto@drcarlos.cl"
    clinic.schedule = "Lunes a viernes de 9:00 a 19:00 hrs"
    clinic.map_iframe_url = "https://maps.google.com/maps?q=1+Sur+690,+Talca,+Chile&t=&z=16&ie=UTF8&iwloc=&output=embed"
    clinic.save()

    # Define the 4 services matching the frontend
    services_data = [
        {
            "title": "Ortodoncia con brackets metálicos",
            "short_description": "Una alternativa efectiva para corregir dientes apiñados, separados o problemas de mordida.",
            "long_description": "Los brackets metálicos ayudan a mover gradualmente los dientes y mejorar su alineación y mordida. El plan y el tiempo de tratamiento dependen de la evaluación de cada caso.",
            "icon_name": "tooth",
            "order": 1,
            "is_active": True,
        },
        {
            "title": "Ortodoncia con brackets cerámicos",
            "short_description": "Brackets del color del diente para quienes buscan una alternativa más discreta.",
            "long_description": "Los brackets cerámicos permiten corregir problemas de alineación y mordida con una apariencia más discreta. Su indicación depende de las necesidades y características de cada paciente.",
            "icon_name": "sparkles",
            "order": 2,
            "is_active": True,
        },
        {
            "title": "Brackets autoligados",
            "short_description": "Un sistema de brackets que puede indicarse para distintos problemas de alineación dental.",
            "long_description": "El sistema autoligado utiliza brackets diseñados para sujetar el arco sin ligaduras elásticas convencionales. El ortodoncista evalúa si es adecuado para cada caso y define el plan de controles.",
            "icon_name": "smile",
            "order": 3,
            "is_active": True,
        },
        {
            "title": "Ortodoncia interceptiva infantil",
            "short_description": "Evaluación temprana del crecimiento y la mordida en niños y niñas.",
            "long_description": "Durante el crecimiento, una evaluación ortodóncica puede detectar a tiempo alteraciones en la posición dental o en la mordida. Si se requiere tratamiento, el especialista indicará el aparato y el momento apropiados.",
            "icon_name": "baby",
            "order": 4,
            "is_active": True,
        },
    ]

    # Deactivate older obsolete services
    titles = [s["title"].lower() for s in services_data]
    for old_svc in Service.objects.all():
        if old_svc.title.lower() not in titles:
            old_svc.is_active = False
            old_svc.save()

    # Update or create the 4 services
    for s_data in services_data:
        Service.objects.update_or_create(
            title=s_data["title"],
            defaults={
                "short_description": s_data["short_description"],
                "long_description": s_data["long_description"],
                "icon_name": s_data["icon_name"],
                "order": s_data["order"],
                "is_active": s_data["is_active"],
            }
        )

def reverse_update(apps, schema_editor):
    pass

class Migration(migrations.Migration):

    dependencies = [
        ('api', '0002_alter_clinicinfo_address_alter_clinicinfo_email_and_more'),
    ]

    operations = [
        migrations.RunPython(update_clinic_and_services, reverse_update),
    ]

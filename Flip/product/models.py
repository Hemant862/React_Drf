from django.db import models

class Product(models.Model):
    name=models.CharField(max_length=20)
    price=models.IntegerField(blank=True,null=True)

# Create your models here.

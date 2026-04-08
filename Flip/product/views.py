from django.shortcuts import render
from rest_framework import viewsets
from . serializers import ProdSerializer
from . models import Product

class ProductViewset(viewsets.ModelViewSet):
    serializer_class=ProdSerializer
    queryset=Product.objects.all()


# Create your views here.

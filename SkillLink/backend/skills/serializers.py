from rest_framework import serializers
from .models import Skill


class SkillSerializer(serializers.ModelSerializer):
    owner_username = serializers.ReadOnlyField(source="owner.username")

    class Meta:
        model = Skill
        fields = ["id", "owner", "owner_username", "title", "description", "created_at", "updated_at"]
        read_only_fields = ["owner"]



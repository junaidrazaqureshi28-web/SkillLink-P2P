from django.contrib.auth.models import User
from rest_framework import serializers

from .models import Profile, Experience, Education, Certificate


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "email", "first_name", "last_name", "date_joined"]


class ExperienceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Experience
        fields = ["id", "title", "company", "description", "start_date", "end_date", "is_current", "created_at"]
        read_only_fields = ["id", "created_at"]


class EducationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Education
        fields = ["id", "degree", "institution", "field_of_study", "description", "start_date", "end_date", "created_at"]
        read_only_fields = ["id", "created_at"]


class CertificateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Certificate
        fields = ["id", "name", "issuing_organization", "issue_date", "expiry_date", "credential_id", "credential_url", "created_at"]
        read_only_fields = ["id", "created_at"]


class ProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    experiences = ExperienceSerializer(many=True, read_only=True)
    educations = EducationSerializer(many=True, read_only=True)
    certificates = CertificateSerializer(many=True, read_only=True)

    class Meta:
        model = Profile
        fields = [
            "id", "user", "bio", "image", "required_skills", "experience_level",
            "facebook_url", "linkedin_url", "fiverr_url", "upwork_url", "portfolio_url",
            "experiences", "educations", "certificates", "created_at"
        ]


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ["username", "email", "password"]

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data.get("email", ""),
            password=validated_data["password"],
        )
        return user



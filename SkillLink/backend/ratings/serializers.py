from rest_framework import serializers
from .models import Rating


class RatingSerializer(serializers.ModelSerializer):
    rater_username = serializers.ReadOnlyField(source="rater.username")
    ratee_username = serializers.ReadOnlyField(source="ratee.username")

    class Meta:
        model = Rating
        fields = [
            "id",
            "trade",
            "rater",
            "rater_username",
            "ratee",
            "ratee_username",
            "score",
            "comment",
            "created_at",
        ]
        read_only_fields = ["rater"]

    def create(self, validated_data):
        validated_data["rater"] = self.context["request"].user
        return super().create(validated_data)



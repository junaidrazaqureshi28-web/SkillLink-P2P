from rest_framework import serializers
from .models import Trade


class TradeSerializer(serializers.ModelSerializer):
    requester_username = serializers.ReadOnlyField(source="requester.username")
    responder_username = serializers.ReadOnlyField(source="responder.username")

    class Meta:
        model = Trade
        fields = [
            "id",
            "requester",
            "requester_username",
            "responder",
            "responder_username",
            "requested_skill",
            "offered_skill",
            "status",
            "created_at",
            "updated_at",
            "completed_at",
        ]
        read_only_fields = ["requester", "status", "completed_at"]

    def create(self, validated_data):
        validated_data["requester"] = self.context["request"].user
        return super().create(validated_data)



from django.utils import timezone
from rest_framework import viewsets, permissions, decorators, response, status

from .models import Trade
from .serializers import TradeSerializer


class IsParticipant(permissions.BasePermission):
    def has_object_permission(self, request, view, obj: Trade):
        return request.user in [obj.requester, obj.responder]


class TradeViewSet(viewsets.ModelViewSet):
    queryset = Trade.objects.all()
    serializer_class = TradeSerializer
    permission_classes = [permissions.IsAuthenticated, IsParticipant]

    def get_permissions(self):
        if self.action in ["list", "retrieve"]:
            return [permissions.IsAuthenticated(), IsParticipant()]
        return super().get_permissions()

    def get_queryset(self):
        # Only show trades where the user is a participant
        user = self.request.user
        return Trade.objects.filter(requester=user) | Trade.objects.filter(responder=user)

    @decorators.action(detail=True, methods=["post"])
    def accept(self, request, pk=None):
        trade = self.get_object()
        if request.user != trade.responder:
            return response.Response({"detail": "Only responder can accept"}, status=status.HTTP_403_FORBIDDEN)
        trade.status = Trade.STATUS_ACCEPTED
        trade.save(update_fields=["status", "updated_at"])
        return response.Response(TradeSerializer(trade).data)

    @decorators.action(detail=True, methods=["post"])
    def reject(self, request, pk=None):
        trade = self.get_object()
        if request.user != trade.responder:
            return response.Response({"detail": "Only responder can reject"}, status=status.HTTP_403_FORBIDDEN)
        trade.status = Trade.STATUS_REJECTED
        trade.save(update_fields=["status", "updated_at"])
        return response.Response(TradeSerializer(trade).data)

    @decorators.action(detail=True, methods=["post"])
    def complete(self, request, pk=None):
        trade = self.get_object()
        if request.user not in [trade.requester, trade.responder]:
            return response.Response({"detail": "Only participants can complete"}, status=status.HTTP_403_FORBIDDEN)
        trade.status = Trade.STATUS_COMPLETED
        trade.completed_at = timezone.now()
        trade.save(update_fields=["status", "completed_at", "updated_at"])
        return response.Response(TradeSerializer(trade).data)


# Create your views here.

from django.db import models
from django.contrib.auth.models import User
from skills.models import Skill


class Trade(models.Model):
    STATUS_PENDING = "pending"
    STATUS_ACCEPTED = "accepted"
    STATUS_REJECTED = "rejected"
    STATUS_COMPLETED = "completed"

    STATUS_CHOICES = [
        (STATUS_PENDING, "Pending"),
        (STATUS_ACCEPTED, "Accepted"),
        (STATUS_REJECTED, "Rejected"),
        (STATUS_COMPLETED, "Completed"),
    ]

    requester = models.ForeignKey(User, on_delete=models.CASCADE, related_name="trades_requested")
    responder = models.ForeignKey(User, on_delete=models.CASCADE, related_name="trades_received")
    requested_skill = models.ForeignKey(Skill, on_delete=models.CASCADE, related_name="trade_requests")
    offered_skill = models.ForeignKey(Skill, on_delete=models.SET_NULL, null=True, blank=True, related_name="trade_offers")
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default=STATUS_PENDING)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    completed_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"Trade {self.id}: {self.requester.username} -> {self.responder.username} ({self.status})"

# Create your models here.

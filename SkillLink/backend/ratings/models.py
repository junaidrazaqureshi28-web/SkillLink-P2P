from django.db import models
from django.contrib.auth.models import User
from trades.models import Trade


class Rating(models.Model):
    trade = models.OneToOneField(Trade, on_delete=models.CASCADE, related_name="rating")
    rater = models.ForeignKey(User, on_delete=models.CASCADE, related_name="ratings_given")
    ratee = models.ForeignKey(User, on_delete=models.CASCADE, related_name="ratings_received")
    score = models.IntegerField()
    comment = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.CheckConstraint(check=models.Q(score__gte=1, score__lte=5), name="score_between_1_and_5"),
        ]

    def __str__(self) -> str:
        return f"Rating {self.score} for {self.ratee.username} by {self.rater.username}"

# Create your models here.

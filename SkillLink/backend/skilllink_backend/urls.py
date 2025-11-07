"""
URL configuration for skilllink_backend project.
"""
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.http import HttpResponse, JsonResponse
from rest_framework import routers
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

from users.views import (
    ProfileViewSet,
    RegisterView,
    ExperienceViewSet,
    EducationViewSet,
    CertificateViewSet,
)
from skills.views import SkillViewSet
from trades.views import TradeViewSet
from ratings.views import RatingViewSet


def api_root(request):
    """
    API root endpoint that returns HTML documentation or JSON based on Accept header.
    """
    # Return JSON if Accept header requests it or format=json parameter
    if (
        request.META.get("HTTP_ACCEPT", "").startswith("application/json")
        or request.GET.get("format") == "json"
    ):
        return JsonResponse(
            {
                "message": "SkillLink API",
                "version": "1.0",
                "status": "running",
                "base_url": "http://127.0.0.1:8000",
                "endpoints": {
                    "api": "/api/",
                    "admin": "/admin/",
                    "auth": {
                        "register": "/api/auth/register/",
                        "token": "/api/auth/token/",
                        "refresh": "/api/auth/token/refresh/",
                    },
                    "resources": {
                        "profiles": "/api/profiles/",
                        "profiles_me": "/api/profiles/me/",
                        "experiences": "/api/experiences/",
                        "educations": "/api/educations/",
                        "certificates": "/api/certificates/",
                        "skills": "/api/skills/",
                        "trades": "/api/trades/",
                        "ratings": "/api/ratings/",
                    },
                },
            },
            json_dumps_params={"indent": 2},
        )

    # Otherwise return HTML page
    html = """
    <!DOCTYPE html>
    <html>
    <head>
        <title>SkillLink API</title>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <style>
            body { 
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; 
                max-width: 900px; 
                margin: 50px auto; 
                padding: 20px; 
                background: #1a1a1a; 
                color: #fff; 
                line-height: 1.6;
            }
            h1 { color: #e11d48; margin-bottom: 10px; }
            h2 { color: #f43f5e; margin-top: 30px; margin-bottom: 15px; }
            h3 { color: #f43f5e; margin-top: 0; }
            .endpoint { 
                background: #2a2a2a; 
                padding: 15px; 
                margin: 10px 0; 
                border-radius: 5px; 
                border-left: 3px solid #e11d48;
                transition: background 0.2s;
            }
            .endpoint:hover {
                background: #333;
            }
            .method { color: #10b981; font-weight: bold; margin-right: 10px; }
            .url { color: #60a5fa; }
            a { color: #60a5fa; text-decoration: none; }
            a:hover { text-decoration: underline; }
            .info { 
                background: #2a2a2a; 
                padding: 20px; 
                border-radius: 5px; 
                margin: 20px 0;
                border: 1px solid #333;
            }
            code {
                background: #1a1a1a; 
                padding: 2px 6px; 
                border-radius: 3px;
                font-family: 'Courier New', monospace;
                color: #f43f5e;
            }
        </style>
    </head>
    <body>
        <h1>🚀 SkillLink API</h1>
        <div class="info">
            <p><strong>Version:</strong> 1.0</p>
            <p><strong>Status:</strong> ✅ Running</p>
            <p><strong>Base URL:</strong> http://127.0.0.1:8000</p>
        </div>
        
        <h2>🔐 Authentication</h2>
        <div class="endpoint">
            <span class="method">POST</span> 
            <span class="url"><a href="/api/auth/register/">/api/auth/register/</a></span> 
            <span style="color: #888;">- User Registration</span>
        </div>
        <div class="endpoint">
            <span class="method">POST</span> 
            <span class="url"><a href="/api/auth/token/">/api/auth/token/</a></span> 
            <span style="color: #888;">- Get JWT Token (Login)</span>
        </div>
        <div class="endpoint">
            <span class="method">POST</span> 
            <span class="url"><a href="/api/auth/token/refresh/">/api/auth/token/refresh/</a></span> 
            <span style="color: #888;">- Refresh JWT Token</span>
        </div>
        
        <h2>👤 Profile & User Data</h2>
        <div class="endpoint">
            <span class="method">GET/POST/PATCH</span> 
            <span class="url"><a href="/api/profiles/">/api/profiles/</a></span> 
            <span style="color: #888;">- User Profiles</span>
        </div>
        <div class="endpoint">
            <span class="method">GET</span> 
            <span class="url"><a href="/api/profiles/me/">/api/profiles/me/</a></span> 
            <span style="color: #888;">- Current User Profile</span>
        </div>
        <div class="endpoint">
            <span class="method">GET/POST/PATCH/DELETE</span> 
            <span class="url"><a href="/api/experiences/">/api/experiences/</a></span> 
            <span style="color: #888;">- Work Experience</span>
        </div>
        <div class="endpoint">
            <span class="method">GET/POST/PATCH/DELETE</span> 
            <span class="url"><a href="/api/educations/">/api/educations/</a></span> 
            <span style="color: #888;">- Education</span>
        </div>
        <div class="endpoint">
            <span class="method">GET/POST/PATCH/DELETE</span> 
            <span class="url"><a href="/api/certificates/">/api/certificates/</a></span> 
            <span style="color: #888;">- Certifications</span>
        </div>
        
        <h2>💼 Skills & Trades</h2>
        <div class="endpoint">
            <span class="method">GET/POST/PATCH/DELETE</span> 
            <span class="url"><a href="/api/skills/">/api/skills/</a></span> 
            <span style="color: #888;">- Skills Management</span>
        </div>
        <div class="endpoint">
            <span class="method">GET/POST/PATCH</span> 
            <span class="url"><a href="/api/trades/">/api/trades/</a></span> 
            <span style="color: #888;">- Skill Trades</span>
        </div>
        <div class="endpoint">
            <span class="method">GET/POST/PATCH/DELETE</span> 
            <span class="url"><a href="/api/ratings/">/api/ratings/</a></span> 
            <span style="color: #888;">- Ratings & Reviews</span>
        </div>
        
        <h2>⚙️ Admin</h2>
        <div class="endpoint">
            <span class="method">GET</span> 
            <span class="url"><a href="/admin/">/admin/</a></span> 
            <span style="color: #888;">- Django Admin Panel</span>
        </div>
        
        <div style="margin-top: 40px; padding: 20px; background: #2a2a2a; border-radius: 5px; border: 1px solid #333;">
            <h3>📚 Quick Links</h3>
            <p style="margin: 10px 0;">
                <strong>Frontend:</strong> <a href="http://localhost:5173" target="_blank">http://localhost:5173</a>
            </p>
            <p style="margin: 10px 0;">
                <strong>API Browser:</strong> <a href="/api/">/api/</a> (DRF Browsable API)
            </p>
            <p style="margin: 10px 0;">
                <strong>JSON Format:</strong> <a href="/?format=json">/?format=json</a> or set <code>Accept: application/json</code> header
            </p>
            <p style="margin: 10px 0;">
                <strong>Admin Panel:</strong> <a href="/admin/">/admin/</a>
            </p>
        </div>
        
        <div style="margin-top: 20px; padding: 15px; background: #2a2a2a; border-radius: 5px; font-size: 14px; color: #888; border: 1px solid #333;">
            <p><strong>Note:</strong> Most endpoints require JWT authentication. Get your token at <a href="/api/auth/token/">/api/auth/token/</a></p>
            <p style="margin-top: 10px;">Include token in headers: <code>Authorization: Bearer YOUR_TOKEN</code></p>
        </div>
    </body>
    </html>
    """
    return HttpResponse(html)


# Initialize router
router = routers.DefaultRouter()
router.register(r"profiles", ProfileViewSet, basename="profile")
router.register(r"experiences", ExperienceViewSet, basename="experience")
router.register(r"educations", EducationViewSet, basename="education")
router.register(r"certificates", CertificateViewSet, basename="certificate")
router.register(r"skills", SkillViewSet)
router.register(r"trades", TradeViewSet, basename="trade")
router.register(r"ratings", RatingViewSet, basename="rating")

# URL patterns
urlpatterns = [
    path("", api_root, name="api_root"),
    path("admin/", admin.site.urls),
    path("api/", include(router.urls)),
    path("api/auth/register/", RegisterView.as_view(), name="register"),
    path("api/auth/token/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path(
        "api/auth/token/refresh/",
        TokenRefreshView.as_view(),
        name="token_refresh",
    ),
]

# Serve media files in development
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

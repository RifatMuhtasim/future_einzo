from django.urls import path

from .views import (
    LoginView,
    LogoutView,
    MeView,
    ParentListCreateView,
    PublicSchoolPageView,
    ResolveDomainView,
    SchoolPageEditView,
    SchoolPhotoDetailView,
    SchoolPhotoListView,
    SignupView,
)

urlpatterns = [
    path("auth/signup/", SignupView.as_view(), name="auth-signup"),
    path("auth/login/", LoginView.as_view(), name="auth-login"),
    path("auth/logout/", LogoutView.as_view(), name="auth-logout"),
    path("auth/me/", MeView.as_view(), name="auth-me"),
    path("admin/parents/", ParentListCreateView.as_view(), name="admin-parents"),
    path("admin/school-page/", SchoolPageEditView.as_view(), name="admin-school-page"),
    path("admin/school-page/photos/", SchoolPhotoListView.as_view(), name="admin-school-photos"),
    path("admin/school-page/photos/<uuid:pk>/", SchoolPhotoDetailView.as_view(), name="admin-school-photo"),
    path("public/resolve-domain/", ResolveDomainView.as_view(), name="resolve-domain"),
    path("public/schools/<slug:slug>/page/", PublicSchoolPageView.as_view(), name="public-school-page"),
]

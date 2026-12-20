from django.http import HttpResponse


def root(request):
    return HttpResponse("Future Einzo backend is running.")

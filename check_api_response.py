"""
Check the exact API response format
"""
import requests
import json

response = requests.get("http://127.0.0.1:8000/blogs")
print("Status Code:", response.status_code)
print("\nResponse Structure:")
print(json.dumps(response.json(), indent=2))

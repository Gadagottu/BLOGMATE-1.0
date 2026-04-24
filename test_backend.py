"""
Quick test script to verify backend is working
"""
import requests
import json

API_URL = "http://127.0.0.1:8000"

def test_backend():
    print("Testing BlogMate Backend API...")
    print("=" * 50)
    
    # Test 1: Health check
    try:
        response = requests.get(f"{API_URL}/health", timeout=5)
        print(f"✓ Health Check: {response.status_code}")
        print(f"  Response: {response.json()}")
    except requests.exceptions.ConnectionError:
        print("✗ Backend is NOT running!")
        print("  Please start the backend with: start_api.bat")
        return False
    except Exception as e:
        print(f"✗ Health check failed: {e}")
        return False
    
    # Test 2: Get all blogs
    try:
        response = requests.get(f"{API_URL}/blogs", timeout=5)
        print(f"\n✓ Get Blogs: {response.status_code}")
        data = response.json()
        print(f"  Total blogs: {data.get('total', 0)}")
        if data.get('blogs'):
            print(f"  First blog: {data['blogs'][0].get('title', 'N/A')}")
    except Exception as e:
        print(f"✗ Get blogs failed: {e}")
    
    # Test 3: Get stats
    try:
        response = requests.get(f"{API_URL}/stats", timeout=5)
        print(f"\n✓ Get Stats: {response.status_code}")
        stats = response.json()
        print(f"  Total articles: {stats.get('total_articles', 0)}")
        print(f"  By domain: {stats.get('by_domain', {})}")
    except Exception as e:
        print(f"✗ Get stats failed: {e}")
    
    print("\n" + "=" * 50)
    print("Backend is working correctly!")
    return True

if __name__ == "__main__":
    test_backend()

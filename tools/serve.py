import http.server,socketserver,os
os.chdir(os.path.join(os.path.dirname(__file__),".."))
with socketserver.TCPServer(("",8000),http.server.SimpleHTTPRequestHandler) as s:
    print("Buka http://localhost:8000");s.serve_forever()

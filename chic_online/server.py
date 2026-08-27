#!/usr/bin/env python3
"""
Server locale veloce per il sito web 'chic on-line'
Avvia su http://localhost:8080 e apre automaticamente il browser
"""
import http.server
import socketserver
import webbrowser
import os
import sys

PORT = 8080
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def log_message(self, format, *args):
        print(f"[{self.log_date_time_string()}] {format % args}")

def run():
    os.chdir(DIRECTORY)
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        url = f"http://localhost:{PORT}"
        print("=" * 60)
        print(" ✨ chic on-line - Boutique & Catalogo Lookbook Web")
        print(f" 🌐 Sito web attivo su: {url}")
        print(" 🔒 Accesso Area Proprietario: Clicca sul lucchetto in alto o nel footer (Password/PIN: ninni)")
        print(" Premere CTRL+C per fermare il server.")
        print("=" * 60)
        
        try:
            webbrowser.open(url)
        except Exception:
            pass

        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n👋 Server arrestato.")
            sys.exit(0)

if __name__ == '__main__':
    run()

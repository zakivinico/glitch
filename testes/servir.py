"""Serve o jogo só neste computador e abre no navegador, já com o painel de teste liberado (#oficina).
Quem chama é o abrir-glitch-teste.bat. Nada fica guardado em cache: sempre abre a versão que está na pasta."""
import functools, http.server, pathlib, webbrowser

PORTA = 8317
ENDERECO = f'http://127.0.0.1:{PORTA}/#oficina'


class Jogo(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, '.js': 'text/javascript', '.css': 'text/css', '.mp3': 'audio/mpeg', '.webmanifest': 'application/manifest+json'}

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def log_message(self, *a):
        pass


class Servidor(http.server.ThreadingHTTPServer):
    allow_reuse_address = False  # segundo clique: a porta já é nossa, só abre outra aba
    request_queue_size = 128  # o jogo pede uns 30 arquivos de uma vez; a fila padrão (5) recusaria alguns


try:
    servidor = Servidor(('127.0.0.1', PORTA), functools.partial(Jogo, directory=str(pathlib.Path(__file__).resolve().parent.parent)))
except OSError:
    servidor = None
webbrowser.open(ENDERECO)
if servidor:
    print('GLITCH aberto em', ENDERECO)
    print('Deixe esta janela aberta enquanto joga. Para desligar, feche a janela.')
    try:
        servidor.serve_forever()
    except KeyboardInterrupt:
        pass

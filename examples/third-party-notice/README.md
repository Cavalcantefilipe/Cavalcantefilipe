# Third-party notice example

Original educational code for the [technical case](../../case-studies/third-party-integrations.en.md). No third-party SDK, endpoint, credentials, or target-specific reproduction is included.

Run contract tests with Node.js:

```sh
node --test examples/third-party-notice/notice.test.mjs
```

From this directory, serve the browser example:

```sh
python3 -m http.server 4319 --bind 127.0.0.1
```

Open `http://127.0.0.1:4319`. The default `<strong>` text must remain visible literally, without producing a bold element. The Node tests cover the input contract and error behavior; they do not emulate a browser or certify a production integration.

The 500-character check uses JavaScript string length (UTF-16 code units). This deliberately small contract returns only a string, ignoring unrelated fields. Safe rendering is performed with `textContent`, not with HTML interpretation.

Em português: exemplo independente, sem dados reais. A validação limita a entrada; `textContent` mantém a mensagem como texto. A segurança de uma integração completa também depende de autorização, configuração, dependências e operação.

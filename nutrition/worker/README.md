# Сервер розпізнавання (Cloudflare Worker + Gemini)

1. Ключ Gemini: https://aistudio.google.com/apikey → Create API key.
2. https://dash.cloudflare.com → Workers & Pages → Create → Worker → Deploy → Edit code → вставити `worker.js` → Deploy.
3. Worker → Settings → Variables and secrets → Add: `GEMINI_KEY` (тип Secret) = ключ з кроку 1.
4. (За бажанням, спільна база штрих-кодів) Storage & Databases → KV → Create namespace `codes`; у Worker → Settings → Bindings → Add → KV namespace: змінна `CODES`, namespace `codes`.
5. Скопіювати адресу Worker (`https://….workers.dev`) і вставити в застосунку: Фото складу → ⚙ Адреса сервера ШІ.

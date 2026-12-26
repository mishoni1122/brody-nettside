"""live_one.py MODEL VOICE STYLE TEXT OUT  -> one fresh session, verbatim performance"""
import asyncio, json, os, sys, base64, wave, websockets
model, voice, style, text, out = sys.argv[1:6]
URL = "wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent?key=" + os.environ["GEMINI_API_KEY"]
SYS = style + " You are a voice actor. When given a script, perform it aloud EXACTLY word for word, to the very last word, with no additions, no greetings, no comments, nothing before or after."
async def main():
    async with websockets.connect(URL, max_size=None, ping_interval=None) as ws:
        await ws.send(json.dumps({"setup": {"model": f"models/{model}",
            "outputAudioTranscription": {}, "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}}},
            "systemInstruction": {"parts": [{"text": SYS}]}}}))
        await ws.recv()
        await ws.send(json.dumps({"clientContent": {"turns": [{"role": "user", "parts": [{"text": "Perform this script now, word for word:\n\n" + text}]}], "turnComplete": True}}))
        pcm = b""; tr = ""
        while True:
            m = json.loads(await asyncio.wait_for(ws.recv(), 180))
            sc = m.get("serverContent", {})
            for p in sc.get("modelTurn", {}).get("parts", []):
                if "inlineData" in p: pcm += base64.b64decode(p["inlineData"]["data"])
            tr += sc.get("outputTranscription", {}).get("text", "")
            if sc.get("turnComplete"): break
    w = wave.open(out, "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(pcm); w.close()
    open(out[:-4] + ".txt", "w").write(tr)
    print("ok", round(len(pcm) / 48000, 1), tr[:80])
asyncio.run(main())

from flask import Flask, render_template, request, jsonify
import requests
import io
import base64

app = Flask(__name__)

# Free Hugging Face Stable Diffusion API URL
API_URL = "https://huggingface.co"

# IMPORTANT: You can use this free public space token or create your own at huggingface.co
HEADERS = {"Authorization": "Bearer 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"} 

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/generate', methods=['POST'])
def generate():
    user_prompt = request.json.get("prompt", "").strip()
    
    if not user_prompt:
        return jsonify({"error": "Prompt cannot be empty"}), 400

    try:
        # Sending request to the actual AI model
        response = requests.post(API_URL, headers=HEADERS, json={"inputs": user_prompt}, timeout=30)
        
        # If the model is loading, Hugging Face returns an estimation error
        if response.status_code != 200:
            return jsonify({"error": "AI model is warming up. Please try again in a few seconds."}), 503

        # Convert raw image bytes to Base64 string so HTML can display it without saving files
        image_bytes = response.content
        base64_image = base64.b64encode(image_bytes).decode('utf-8')
        image_data_url = f"data:image/jpeg;base64,{base64_image}"

        return jsonify({"image_url": image_data_url})

    except Exception as e:
        return jsonify({"error": f"Server connection failed: {str(e)}"}), 500

if __name__ == '__main__':
    app.run(debug=True)

import numpy as np
from PIL import Image

def convert_white_to_alpha(image_path, output_path):
    img = Image.open(image_path).convert("RGBA")
    data = np.array(img)
    
    r, g, b = data[:,:,0], data[:,:,1], data[:,:,2]
    
    max_c = np.maximum(np.maximum(r, g), b)
    
    alpha = np.where(max_c < 230, 255, (255 - max_c) * (255 / (255 - 230)))
    alpha = np.clip(alpha, 0, 255).astype(np.uint8)
    
    # For pixels that are becoming partially transparent, we should also try to "un-multiply" the white background
    # But just setting the alpha is usually enough for a decent antialiased edge.
    data[:,:,3] = alpha
    
    Image.fromarray(data).save(output_path, "PNG")

convert_white_to_alpha(r"C:\Users\786ri\.gemini\antigravity-ide\brain\cf4c245d-81fb-4170-a167-fafe2645601a\media__1783154069517.png", r"public\logo.png")

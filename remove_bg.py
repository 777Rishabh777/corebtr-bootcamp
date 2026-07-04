from PIL import Image

def remove_white_bg(input_path, output_path):
    img = Image.open(input_path).convert("RGBA")
    datas = img.getdata()

    new_data = []
    # threshold for white
    for item in datas:
        # If it's mostly white (r, g, b > 230), make it transparent
        if item[0] > 230 and item[1] > 230 and item[2] > 230:
            new_data.append((255, 255, 255, 0))
        else:
            new_data.append(item)

    img.putdata(new_data)
    img.save(output_path, "PNG")

remove_white_bg(r"C:\Users\786ri\.gemini\antigravity-ide\brain\cf4c245d-81fb-4170-a167-fafe2645601a\media__1783154069517.png", r"public\logo.png")

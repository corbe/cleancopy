#!/usr/bin/env python3
"""
Generate CleanCopy extension icons
Creates icon16.png, icon48.png, and icon128.png
"""

try:
    from PIL import Image, ImageDraw, ImageFont
    import os
except ImportError:
    print("PIL/Pillow not installed. Installing...")
    import subprocess
    subprocess.check_call(["pip3", "install", "Pillow"])
    from PIL import Image, ImageDraw, ImageFont
    import os

def create_icon(size):
    """Create an icon with the given size"""
    # Create image with gradient background
    img = Image.new('RGB', (size, size), color='#667eea')
    draw = ImageDraw.Draw(img)
    
    # Create gradient effect
    for y in range(size):
        ratio = y / size
        r = int(102 + (118 - 102) * ratio)  # 667eea to 764ba2
        g = int(126 + (75 - 126) * ratio)
        b = int(234 + (162 - 234) * ratio)
        draw.rectangle([(0, y), (size, y+1)], fill=(r, g, b))
    
    # Draw clipboard base (white rectangle)
    padding = int(size * 0.15)
    clipboard_width = int(size * 0.7)
    clipboard_height = int(size * 0.8)
    clipboard_x = padding
    clipboard_y = padding + int(size * 0.1)
    
    # Clipboard body
    draw.rounded_rectangle(
        [clipboard_x, clipboard_y, 
         clipboard_x + clipboard_width, clipboard_y + clipboard_height],
        radius=int(size * 0.05),
        fill=(255, 255, 255, 230)
    )
    
    # Clipboard clip (top part)
    clip_width = int(size * 0.4)
    clip_height = int(size * 0.2)
    clip_x = clipboard_x + int(size * 0.15)
    clip_y = padding
    
    draw.rounded_rectangle(
        [clip_x, clip_y,
         clip_x + clip_width, clip_y + clip_height],
        radius=int(size * 0.03),
        fill=(255, 255, 255, 180)
    )
    
    # Draw text lines (representing cleaned text)
    line_color = (102, 126, 234)  # #667eea
    line_width = max(1, int(size * 0.02))
    line_spacing = int(size * 0.15)
    line_length = int(size * 0.5)
    line_start_x = clipboard_x + int(size * 0.1)
    line_start_y = clipboard_y + int(size * 0.3)
    
    for i in range(3):
        y_pos = line_start_y + (line_spacing * i)
        draw.line(
            [line_start_x, y_pos, line_start_x + line_length, y_pos],
            fill=line_color,
            width=line_width
        )
    
    # Add sparkle/clean effect (small circle)
    sparkle_size = max(2, int(size * 0.08))
    sparkle_x = clipboard_x + int(size * 0.75)
    sparkle_y = clipboard_y + int(size * 0.25)
    draw.ellipse(
        [sparkle_x - sparkle_size, sparkle_y - sparkle_size,
         sparkle_x + sparkle_size, sparkle_y + sparkle_size],
        fill=(255, 255, 255, 200)
    )
    
    return img

def main():
    """Generate all required icon sizes"""
    sizes = [16, 48, 128]
    icons_dir = 'icons'
    
    # Create icons directory if it doesn't exist
    os.makedirs(icons_dir, exist_ok=True)
    
    print("🎨 Generating CleanCopy icons...")
    
    for size in sizes:
        print(f"  Creating icon{size}.png ({size}x{size})...")
        icon = create_icon(size)
        icon_path = os.path.join(icons_dir, f'icon{size}.png')
        icon.save(icon_path, 'PNG')
        print(f"  ✅ Saved: {icon_path}")
    
    print("\n✅ All icons generated successfully!")
    print(f"📁 Icons saved in: {os.path.abspath(icons_dir)}/")
    print("\nFiles created:")
    for size in sizes:
        print(f"  - icon{size}.png")

if __name__ == '__main__':
    main()


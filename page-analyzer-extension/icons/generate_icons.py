#!/usr/bin/env python3
"""
Simple icon generator for the Page Analyzer extension.
Creates basic PNG icons if PIL/Pillow is available.
"""

try:
    from PIL import Image, ImageDraw, ImageFont
    PIL_AVAILABLE = True
except ImportError:
    PIL_AVAILABLE = False
    print("PIL/Pillow not available. Please install with: pip install Pillow")
    print("Or manually create PNG icons from icon.svg")

def create_icon(size):
    """Create a simple icon with gradient-like effect"""
    img = Image.new('RGB', (size, size), color='white')
    draw = ImageDraw.Draw(img)

    # Create gradient background
    for y in range(size):
        r = int(102 + (118 - 102) * y / size)
        g = int(126 + (75 - 126) * y / size)
        b = int(234 + (162 - 234) * y / size)
        draw.rectangle([(0, y), (size, y + 1)], fill=(r, g, b))

    # Add rounded corners effect (simplified)
    corner_radius = int(size * 0.15)

    # Draw text "PA"
    try:
        # Try to use a nice font
        font_size = int(size * 0.45)
        font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", font_size)
    except:
        # Fallback to default font
        font = ImageFont.load_default()

    text = "PA"
    # Get text bounding box
    bbox = draw.textbbox((0, 0), text, font=font)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]

    # Center the text
    x = (size - text_width) // 2
    y = (size - text_height) // 2 - int(size * 0.05)

    draw.text((x, y), text, fill='white', font=font)

    # Add a small green circle (indicator)
    circle_radius = int(size * 0.08)
    circle_x = int(size * 0.74)
    circle_y = int(size * 0.27)
    draw.ellipse(
        [(circle_x - circle_radius, circle_y - circle_radius),
         (circle_x + circle_radius, circle_y + circle_radius)],
        fill='#4ade80'
    )

    return img

if __name__ == '__main__':
    if not PIL_AVAILABLE:
        print("\nAlternatively, you can:")
        print("1. Convert icon.svg to PNG using an online tool like https://cloudconvert.com/svg-to-png")
        print("2. Create three versions: icon-16.png, icon-48.png, icon-128.png")
        exit(1)

    sizes = [16, 48, 128]

    for size in sizes:
        img = create_icon(size)
        filename = f'icon-{size}.png'
        img.save(filename)
        print(f'Created {filename}')

    print('\nIcons generated successfully!')

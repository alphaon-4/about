# BITTWOK Technologies - About Page Image Assets

This directory contains placeholder images for the BITTWOK Technologies About page.

## Required Images

### Team Photos
- jane_doe.jpg (120x120px) - CEO photo
- john_kamau.jpg (120x120px) - CTO photo
- aisha_mutesi.jpg (120x120px) - Head of Partnerships photo

### Logos
- oderson_holdings.png - Oderson Holdings logo

## How to Create These Images

You can create these images using the following methods:

### Method 1: Online Image Generators
1. Visit a service like https://ui-avatars.com/ or https://robohash.org/
2. Generate avatars with the appropriate names
3. Save them as JPG files in the team folder
4. For the logo, create a simple logo with "Oderson Holdings" text

### Method 2: Using Placeholder Services
You can also use online placeholder services in your HTML temporarily:
- For team photos: https://ui-avatars.com/api/?name=Jane+Doe&size=120&background=4F46E5&color=fff
- For the logo: Create a simple SVG placeholder like the one in placeholder_images.html

### Method 3: Create the Images Programmatically
If you have Python with Pillow installed, you can run this script:

```python
from PIL import Image, ImageDraw, ImageFont
import os

# Create the team directory if it doesn't exist
os.makedirs('images/team', exist_ok=True)

# Create team placeholder images
team_members = [
    {'name': 'Jane Doe', 'position': 'CEO', 'color': '#4F46E5'},
    {'name': 'John Kamau', 'position': 'CTO', 'color': '#6366F1'},
    {'name': 'Aisha Mutesi', 'position': 'Head of Partnerships', 'color': '#4F46E5'}
]

for member in team_members:
    # Create a new image with the specified background color
    img = Image.new('RGB', (120, 120), color=member['color'])
    draw = ImageDraw.Draw(img)
    
    # Add initials to the image
    initials = ''.join([n[0].upper() for n in member['name'].split()])
    font_size = 40
    # Note: You might need to install a font or adjust this
    try:
        font = ImageFont.truetype("arial.ttf", font_size)
    except:
        font = ImageFont.load_default()
    
    # Calculate text position to center it
    text_bbox = draw.textbbox((0, 0), initials, font=font)
    text_width = text_bbox[2] - text_bbox[0]
    text_height = text_bbox[3] - text_bbox[1]
    position = ((120 - text_width) // 2, (120 - text_height) // 2)
    
    # Draw the initials
    draw.text(position, initials, fill='white', font=font)
    
    # Save the image
    img.save(f'images/team/{member["name"].lower().replace(" ", "_")}.jpg')

# Create the affiliate logo
os.makedirs('images/logos', exist_ok=True)

# Create a simple logo
logo = Image.new('RGB', (200, 80), color='#4F46E5')
draw = ImageDraw.Draw(logo)

try:
    font = ImageFont.truetype("arial.ttf", 16)
except:
    font = ImageFont.load_default()

text = "ODERSON HOLDINGS"
text_bbox = draw.textbbox((0, 0), text, font=font)
text_width = text_bbox[2] - text_bbox[0]
position = ((200 - text_width) // 2, 30)

draw.text(position, text, fill='white', font=font)
logo.save('images/logos/oderson_holdings.png')
```

## File Structure
```
images/
├── team/
│   ├── jane_doe.jpg
│   ├── john_kamau.jpg
│   └── aisha_mutesi.jpg
└── logos/
    └── oderson_holdings.png
```

Once you've created these images, update the paths in index.html to point to the correct locations.
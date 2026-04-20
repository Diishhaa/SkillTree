import matplotlib.pyplot as plt
import io
import base64
import numpy as np

def generate_mastery_graph(mastery_history: list):
    """
    Generates a line plot of mastery progression.
    mastery_history: list of floats [0.3, 0.45, ...]
    """
    plt.figure(figsize=(6, 4))
    plt.plot(mastery_history, marker='o', linestyle='-', color='#4a90e2', linewidth=2)
    plt.title('Mastery Progression', color='#333')
    plt.xlabel('Attempts')
    plt.ylabel('Mastery Prob')
    plt.ylim(0, 1.05)
    plt.grid(True, linestyle='--', alpha=0.6)
    
    # Pixel-art feel: use solid colors and thick lines
    plt.tight_layout()
    
    buf = io.BytesIO()
    plt.savefig(buf, format='png')
    buf.seek(0)
    img_str = base64.b64encode(buf.read()).decode('utf-8')
    plt.close()
    return img_str

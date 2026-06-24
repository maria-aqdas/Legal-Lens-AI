import gradio as gr

def load_html():
    with open("index.html", "r", encoding="utf-8") as f:
        html = f.read()
    return html

with open("style.css", "r", encoding="utf-8") as f:
    css = f.read()

with open("script.js", "r", encoding="utf-8") as f:
    js = f.read()

final_code = f"""
<style>
{css}
</style>

{load_html()}

<script>
{js}
</script>
"""

demo = gr.HTML(final_code)

demo.launch()
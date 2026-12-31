"""Bundles web/src into app/src/main/assets/www (run after editing the game code)."""
import subprocess, shutil, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
out = root / 'app/src/main/assets/www'
subprocess.run(['npx', 'esbuild', 'src/main.js', '--bundle', '--minify', '--format=iife', '--target=chrome90', f'--outfile={out}/game.js'], cwd=root / 'web', check=True)
shutil.copy(root / 'web/src/index.html', out / 'index.html')
shutil.copy(root / 'web/src/styles.css', out / 'styles.css')

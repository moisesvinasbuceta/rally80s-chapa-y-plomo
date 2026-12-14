const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const distDir = path.join(root, 'dist');
const stageDir = path.join(distDir, 'crazygames_stage');
const outZip = path.join(distDir, 'rally80s-crazygames.zip');

// Escape every non-ASCII code unit in JS files to \uXXXX (UTF-16 surrogate pairs for emojis)
// so even static hosts that serve .js without `; charset=utf-8` render every emoji/accent cleanly!
function toAsciiSafeJs(src) {
  let out = '';
  for (let i = 0; i < src.length; i++) {
    const code = src.charCodeAt(i);
    if (code <= 0x7f) {
      out += src[i];
    } else {
      out += '\\u' + code.toString(16).padStart(4, '0');
    }
  }
  return out;
}

fs.rmSync(stageDir, { recursive: true, force: true });
fs.mkdirSync(path.join(stageDir, 'styles'), { recursive: true });
fs.mkdirSync(path.join(stageDir, 'src'), { recursive: true });
fs.mkdirSync(path.join(stageDir, 'assets'), { recursive: true });

// Copy HTML, manifest, compiled CSS, and binary/SVG assets
for (const rel of ['index.html', 'manifest.webmanifest', 'styles/app.css']) {
  fs.copyFileSync(path.join(root, rel), path.join(stageDir, rel));
}
for (const file of fs.readdirSync(path.join(root, 'assets')).sort()) {
  fs.copyFileSync(path.join(root, 'assets', file), path.join(stageDir, 'assets', file));
}

// Convert JS files to ASCII-safe UTF-16 escapes and verify syntax
for (const file of ['platform.js', 'i18n.js', 'assets.js', 'game.js']) {
  const raw = fs.readFileSync(path.join(root, 'src', file), 'utf8');
  const safe = toAsciiSafeJs(raw);
  new Function(safe); // Guarantee valid JS syntax after escaping
  fs.writeFileSync(path.join(stageDir, 'src', file), safe, 'utf8');
}

// Zip staged folder with index.html right at the archive root
fs.rmSync(outZip, { force: true });
execFileSync('python3', [
  '-c',
  `import zipfile, os
root = ${JSON.stringify(stageDir)}
out = ${JSON.stringify(outZip)}
with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
    for dirpath, _, filenames in os.walk(root):
        for fn in sorted(filenames):
            full = os.path.join(dirpath, fn)
            rel = os.path.relpath(full, root)
            z.write(full, rel)
print('Built', out, os.path.getsize(out), 'bytes')`
], { stdio: 'inherit' });

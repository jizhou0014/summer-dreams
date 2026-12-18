# -*- coding: utf-8 -*-
"""把根目录的位图素材转成 base64 并写入 assets-bg.js / assets-scenes.js。
原因：GitHub 网页上传用的对象存储域名在当前网络不可达，改为纯文本部署。
用法：python assets/inline_assets.py
"""
import base64, io, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def b64(name, mime):
    data = io.open(os.path.join(ROOT, name), 'rb').read()
    return 'data:%s;base64,%s' % (mime, base64.b64encode(data).decode('ascii'))

paper = b64('paper-newsprint.webp', 'image/webp')
wall = b64('wallpaper-summer.jpg', 'image/jpeg')
bg = (
    '/* 由 assets/inline_assets.py 生成，勿手改。 */\n'
    '(function () {\n'
    '  var s = document.documentElement.style;\n'
    "  s.setProperty('--paper-uri', 'url(\"%s\")');\n"
    "  s.setProperty('--wallpaper-uri', 'url(\"%s\")');\n"
    '})();\n' % (paper, wall)
)
io.open(os.path.join(ROOT, 'assets-bg.js'), 'w', encoding='utf-8', newline='\n').write(bg)

sc = (
    '/* 由 assets/inline_assets.py 生成，勿手改。 */\n'
    'window.FANXIA_SCENES = {\n'
    "  gate: '%s',\n"
    "  well: '%s',\n"
    "  swing: '%s'\n"
    '};\n' % (b64('scene-gate.jpg', 'image/jpeg'), b64('scene-well.jpg', 'image/jpeg'), b64('scene-swing.jpg', 'image/jpeg'))
)
io.open(os.path.join(ROOT, 'assets-scenes.js'), 'w', encoding='utf-8', newline='\n').write(sc)
print('assets-bg.js', len(bg), 'assets-scenes.js', len(sc))

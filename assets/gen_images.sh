#!/usr/bin/env bash
# 一次性生图脚本（产物已入库，平时不需运行）
set -u
OUT="$(cd "$(dirname "$0")/img" && pwd)"
PY="D:/dsh-data/skills/agnes-image/scripts/agnes_image.py"
gen() {
  local name="$1" ratio="$2" prompt="$3"
  echo "== $name =="
  python "$PY" --prompt "$prompt" --size 1K --ratio "$ratio" --out "$OUT/$name.png" --timeout 300 --retries 3 || echo "FAILED $name"
}
gen scene-gate 4:3 "梦核摄影，2000年代中国城郊一座荒废的院子入口，斑驳褪色的朱红木门半开，门边旧门牌写着梧桐坞三个字，墙头爬满枯藤，门外长满杂草，过度曝光的夏日午后，泛黄褪色的胶片质感，安静却不安，无人，写实照片"
gen scene-well 4:3 "梦核摄影，2000年代中国旧院子，一口青石水井，井边小板凳上放着一只塑料盆和半个切开的西瓜，穿碎花短袖的中年女人背对镜头坐在小凳上择菜，手边一只老式竹篮，过度曝光的夏日午后，泛黄褪色的胶片质感，安静诡异，写实照片"
gen scene-swing 4:3 "梦核摄影，旧院子角落的木头秋千架，一个穿灰蓝色衬衫的年轻男人低头坐在秋千上一动不动，皮肤被晒得惨白过曝，像一张褪色旧照片里的人，周围一切泛黄发白，夏日午后强光，失焦模糊，安静诡异，写实照片"
gen wallpaper-summer 16:9 "Windows XP Bliss 风格的2000年代中国乡村夏天，大片金绿色稻田，远处低矮瓦房和几棵梧桐树，蓝天白云，略微过度曝光，怀旧胶片感，宁静放松，写实照片"
echo DONE

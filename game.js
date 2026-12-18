(function () {
  'use strict';

  var KEY = 'fanxia_desktop_save_v3';

  var APP = {
    news: { title: '本地晚报', icon: 'fa-newspaper', color: '#8a6d3b' },
    computer: { title: '文件夹', icon: 'fa-folder', color: '#2196F3' },
    browser: { title: '论坛', icon: 'fa-globe', color: '#FF5252' },
    wechat: { title: '聊天软件', icon: 'fa-comment-dots', color: '#4CAF50' },
    notes: { title: '记事本', icon: 'fa-sticky-note', color: '#FF9800' },
    recycle: { title: '回收站', icon: 'fa-trash-alt', color: '#78909C' },
    photo: { title: '照片查看器', icon: 'fa-image', color: '#b08a5a' },
    slides: { title: '方案_第8版.pptx', icon: 'fa-file-powerpoint', color: '#d97706' },
    unsent: { title: '未发送_给陈屿.txt', icon: 'fa-file-alt', color: '#78909C' },
    ending: { title: '调查结束', icon: 'fa-file-alt', color: '#8b7355' }
  };

  var POSTS = [
    { key: '梧桐坞', title: '【求助】有人去过梧桐坞吗？', author: '匿名', date: '2026-06-02', badge: 'hot', badgeText: '热帖',
      excerpt: '公司最近在推一个新福利，叫归夏计划，说能让人回到最放松的时刻。我同事报了名，去了三天。回来之后整个人都不一样了……',
      views: 3412, replies: 3 },
    { key: '归夏计划', title: '【讨论】有人报上去了吗？', author: '加班狗', date: '2026-06-11', badge: 'essence', badgeText: '精华',
      excerpt: '人力资源部发的通知，说是"沉浸式疗愈项目"，全程不用带手机。这年头还有这种好事？', views: 1208, replies: 12 },
    { key: '报名名单', title: '【公告】第二期参与名单公示', author: '管理员', date: '2026-06-30', badge: 'new', badgeText: '新',
      excerpt: '名单已在内网文档中心公示，请各位同事注意查收。', views: 486, replies: 0 }
  ];

  var PAGES = {
    '梧桐坞': {
      title: '【求助】有人去过梧桐坞吗？',
      nav: '全部',
      body: '<div class="thread"><h3>【求助】有人去过梧桐坞吗？</h3>' +
        '<div class="byline">楼主：匿名 · 2026-06-02 · 3412 次浏览</div>' +
        '<p>公司最近在推一个新福利，叫<span class="hl">归夏计划</span>，说能让人回到最放松的时刻。我同事报了名，去了三天。</p>' +
        '<p>回来之后整个人都不一样了——不是变好了，是变得很安静。他以前天天骂需求，现在只会说"挺好的"。</p>' +
        '<div class="floor"><b>1楼</b>匿名<br>我表姐也去了。她说那儿像个村子，夏天，一直都是夏天。</div>' +
        '<div class="floor"><b>2楼</b>匿名<br>别去。我男朋友上周去的，到现在没回来。公司说他主动离职了。</div>' +
        '<div class="floor"><b>3楼</b>匿名<br>楼上，他是不是叫<span class="hl">陈屿</span>？</div></div>'
    },
    '归夏计划': {
      title: '关于"归夏计划"试点报名的通知',
      nav: '公告',
      body: '<div class="doc-card"><h3>关于"归夏计划"试点报名的通知</h3>' +
        '<div class="doc-meta">人力资源部　|　2026-06-09　|　天枢人字〔2026〕17 号</div>' +
        '<p>为帮助员工缓解持续高压带来的身心负担，公司联合外部机构推出"归夏计划"沉浸式疗愈项目。现就试点报名事项通知如下。</p>' +
        '<p><b>一、项目周期</b>　3 天。</p>' +
        '<p><b>二、项目地点</b>　<span class="hl">梧桐坞</span>（具体地址于报名后单独告知）。</p>' +
        '<p><b>三、注意事项</b>　全程无需携带电子设备，由引导员陪同。参与者需身心健康，无重大病史。</p>' +
        '<p><b>四、报名方式</b>　请联系员工关怀中心 <span class="hl">周副主任</span>，或直接查看<span class="hl">报名名单</span>。</p>' +
        '<p style="text-align:right;margin-top:26px">天枢科技　人力资源部<br>二〇二六年六月九日</p></div>'
    },
    '报名名单': {
      title: '归夏计划 · 第二期参与名单',
      nav: '公告',
      body: '<div class="doc-card"><h3>归夏计划 · 第二期参与名单</h3>' +
        '<div class="doc-meta">内部资料 · 请勿外传　|　最后修改：2026-07-11 23:58</div>' +
        '<table><tr><th>姓名</th><th>部门</th><th>工号</th><th>状态</th></tr>' +
        '<tr><td>陈屿</td><td>技术中台</td><td>T-0417</td><td>已完成</td></tr>' +
        '<tr><td>张德明</td><td>产品部</td><td>T-0233</td><td>已完成</td></tr>' +
        '<tr><td>李慧</td><td>财务部</td><td>T-0608</td><td>已完成</td></tr>' +
        '<tr><td>周德海</td><td>员工关怀中心</td><td>E-0221</td><td>引导员</td></tr>' +
        '<tr class="me"><td>林野</td><td>产品部</td><td>T-0281</td><td>待确认</td></tr></table>' +
        '<p style="color:#c0392b">你盯着自己的名字看了很久。你不记得报过名。</p>' +
        '<p>表格底部有一行小字：现场联系人 —— 周副主任。现场编号：<span class="hl">疗愈现场 07</span>。</p></div>'
    },
    '周副主任': {
      title: '周德海 · 副主任',
      nav: '公告',
      body: '<div class="doc-card"><h3>周德海</h3>' +
        '<div class="doc-meta">员工关怀中心 · 副主任　|　工号 E-0221</div>' +
        '<p><b>办公地点</b>　总部 12 层 1204</p>' +
        '<p><b>职责</b>　负责"归夏计划"现场引导与后续跟进。</p>' +
        '<p><b>同事评价</b>　<span style="color:#c0392b">周主任人特别好，就是从来没人见过他下班。</span></p>' +
        '<p><b>最近联系</b>　昨天 23:51，他给你发过一条消息：</p>' +
        '<div class="floor">小林，名单你看到了吧？别担心，去了就轻松了。</div></div>'
    },
    '疗愈现场 07': {
      title: '梧桐坞 · 7 号院',
      nav: '公告',
      body: '<div class="doc-card"><h3>梧桐坞 · 7 号院</h3>' +
        '<div class="doc-meta">距离 42 公里　|　预计车程 1 小时 17 分</div>' +
        '<p><b>路线</b>　出城后沿旧国道行驶，看到"梧桐坞"路牌左转。不要开导航。</p>' +
        '<p style="color:#c0392b"><b>抵达提示</b>　请勿开启车灯。找到穿蓝色衬衫的人。</p>' +
        '<p><b>现场照片</b></p>' +
        '<div class="wx-photo" style="width:240px">蓝白条纹 T 恤 · 牛仔裤<br>脚上的那双鞋，你认得</div>' +
        '<p style="margin-top:24px"><button id="goto-trip" style="padding:10px 22px;background:#4a6fa5;color:#fff;border:none;border-radius:9px;cursor:pointer;font-family:inherit;font-size:14px">按这个地址出发 →</button></p></div>'
    }
  };

  var ALIASES = {
    '梧桐': '梧桐坞', '坞': '梧桐坞', '照片': '梧桐坞', '红木门': '梧桐坞',
    '归夏': '归夏计划', '计划': '归夏计划', '项目': '归夏计划', '通知': '归夏计划',
    '名单': '报名名单', '参与者': '报名名单', '林野': '报名名单',
    '周': '周副主任', '周主任': '周副主任', '周德海': '周副主任',
    '疗愈': '疗愈现场 07', '07': '疗愈现场 07', '现场': '疗愈现场 07', '导航': '疗愈现场 07'
  };

  var SCENES = [
    {
      who: '老周',
      lines: [
        '院子门口站着个穿蓝衬衫的男人。他看见你，像等了很久。',
        '"你可算来了。"',
        '他笑的时候，眼角的褶子很深，像是笑过很多次同样的笑。',
        '你："我来找陈屿。"',
        '老周："陈屿啊。"他往院子里指了指，"他就在里面，你自己去找他吧。"',
        '你："他……还好吗？"',
        '老周："挺好的。他现在不加班了，天天都在玩。"',
        '他顿了一下："你呢？你还在改那个方案？"',
        '你说："对。"',
        '老周摇摇头："何苦呢。<span class="odd">那时候</span>多好啊。"',
        '你："那时候？"',
        '老周："就……小时候啊。你忘啦？"'
      ],
      choices: [
        { text: '「我没忘。」', erosion: 1 },
        { text: '「我不是这个意思。」', erosion: 0 }
      ]
    },
    {
      who: '择菜的阿姨',
      lines: [
        '往里走，一个女人坐在井边择菜。她抬头看你，目光在你脸上停了两秒。',
        '"<span class="odd">小陈</span>，回来啦。"',
        '你："我不是小陈，我找陈屿。"',
        '阿姨："哎，你就是小陈。昨天你还跟我借打火机呢。"',
        '你："我是林野。"',
        '她笑了一下，没接话，继续择菜。',
        '"西瓜在井里镇着，你自己拿。"',
        '你看见她手边的竹篮里压着一张全家福。照片上所有人的脸，都被指甲刮掉了。'
      ],
      choices: [
        { text: '道谢，拿一块西瓜', erosion: 1 },
        { text: '「我必须先找到他。」', erosion: 0 }
      ]
    },
    {
      who: '陈屿',
      lines: [
        '秋千上坐着一个人。',
        '灰蓝色的衬衫，牛仔裤，脚上是你送他的那双鞋。和三个月前一模一样。',
        '"陈屿。"',
        '他转过头。你花了三秒才确认那是他——不是因为他变了，而是因为他太没变。',
        '皮肤是均匀的、过曝的白，像被太阳晒褪色的照片。',
        '他看着你，眼神很干净。干净得不像一个二十七岁的人。',
        '"哥。"',
        '这是他今天说的第一个字。',
        '你走过去。近了才发现，他的指甲是木头的。',
        '不对——是整只手。指节的纹路，是年轮。',
        '"你……"',
        '"<span class="odd">别工作。</span>"',
        '"什么？"',
        '"<span class="odd">别工作。</span>"',
        '他重复着，像录音带卡住了。',
        '然后他从口袋里摸出一张纸，塞进你手里。纸上写着两个字：',
        '<span class="hl">【 快 走 】</span>',
        '字迹正在变淡。'
      ],
      choices: [
        { text: '拉他起来，一起走', erosion: 2, outcome: 'leave' },
        { text: '问："这到底是什么地方？"', erosion: 1, outcome: 'stay' },
        { text: '把纸条收好，转身离开', erosion: 0, outcome: 'leave' }
      ]
    }
  ];

  var ENDINGS = {
    stay: {
      title: '结局一 · 永远的夏天',
      body: '<p>他没有回答，只是拍了拍秋千的横板。蝉声忽然大了起来。你站了一会儿，觉得累，就坐下了。</p>' +
        '<p>你坐下，掰了一块西瓜。</p><p>甜的。比记忆里任何一块都甜。</p>' +
        '<p>蝉声盖住了所有别的声音。你想起还有个第 8 版方案没改完，但那好像是上辈子的事了。</p>' +
        '<p>老周在旁边说："你看，这才对嘛。"</p>' +
        '<p>陈屿在秋千上轻轻晃着，不再说话。你走过去，坐在他旁边。他的手是木头的，摸上去有年轮的纹路。</p>' +
        '<p>很多年后有人问起你，他们会说：他啊，一直都在那个夏天。</p>'
    },
    leave: {
      title: '结局二 · 回去的路',
      body: '<p>你转身，沿着土路往回走。</p><p>蝉声在身后追着你，像有人一遍遍喊你的名字。你没有回头。</p>' +
        '<p>手机重新有了信号。01:52。你回到了工位。第 8 版方案还差一页。</p>' +
        '<p>你坐下来，手指放在键盘上。屏幕的光照在脸上，很白。</p>' +
        '<p>然后你看见——屏幕保护画面的角落里，不知什么时候，多了一只蝉。</p>' +
        '<p>你盯着它看了很久，还是把方案改完了。</p>'
    },
    half: {
      title: '结局三 · 没走干净',
      body: '<p>你走到了路口。手机有了信号，时间 01:52。</p>' +
        '<p>你回到了工位，改完了第 8 版方案，提交了，下班了。一切正常。</p>' +
        '<p>除了你开始睡不着。</p><p>凌晨三点，你听见空调外机在响。那声音听着像蝉。</p>' +
        '<p>你翻了个身，想：明天请个假吧，去趟梧桐坞，看看陈屿。</p>' +
        '<p>你已经忘了自己为什么不能去。</p>'
    }
  };

  var state, zTop = 20;
  var WIN = {};

  function fresh() { return { found: [], erosion: 0, scene: 0, line: 0, ended: '', seenBoot: false, seenIntro: true, inSummer: false, newsSeen: false, hookRead: false, hookMsg: false }; }
  function load() {
    try {
      var r = localStorage.getItem(KEY);
      if (r) {
        var s = JSON.parse(r);
        if (s && typeof s === 'object') {
          // 旧存档没有新流程字段：看过开机画面的老玩家视为已经读过新闻和记事本。
          if (typeof s.seenIntro === 'undefined') s.seenIntro = !!s.seenBoot;
          if (typeof s.newsSeen === 'undefined') s.newsSeen = !!s.seenBoot;
          if (typeof s.hookRead === 'undefined') s.hookRead = !!s.seenBoot;
          if (typeof s.hookMsg === 'undefined') s.hookMsg = !!s.hookRead;
          return s;
        }
      }
    } catch (e) {}
    return fresh();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function $(id) { return document.getElementById(id); }
  function fa(n) { return '<i class="fas ' + n + '"></i>'; }

  function erosionText() {
    if (state.erosion === 0) return '状态：清醒';
    if (state.erosion === 1) return '状态：有点恍惚';
    if (state.erosion === 2) return '状态：记不清了';
    if (state.erosion === 3) return '状态：好像一直都在这儿';
    return '状态：挺好';
  }

  // 时间随探索推进：找到的线索越多，夜越深；查到 7 号院时天快亮了。
  function currentClock() {
    if (state.ended) return '04:26';
    if (state.found.indexOf('疗愈现场 07') >= 0) return '04:20';
    var times = ['01:47', '02:03', '02:31', '03:08', '03:44'];
    return times[Math.min(state.found.length, times.length - 1)];
  }

  function updateClock() {
    var c = $('tray-clock');
    if (c) c.textContent = currentClock();
  }

  // 侵蚀不只作用于场景文字，也让整台电脑慢慢褪色。
  function applyErosion() {
    var d = $('desktop');
    if (!d) return;
    var n = Math.min(state.erosion, 4);
    d.classList.remove('erosion-ui-1', 'erosion-ui-2', 'erosion-ui-3', 'erosion-ui-4');
    if (n > 0) d.classList.add('erosion-ui-' + n);
    var page = document.querySelector('.summer-page');
    if (page) {
      page.classList.remove('erosion-0', 'erosion-1', 'erosion-2', 'erosion-3', 'erosion-4');
      page.classList.add('erosion-' + n);
    }
  }

  function focusWin(win) {
    if (!win) return;
    zTop++;
    win.style.zIndex = String(zTop);
    var all = document.querySelectorAll('.win');
    for (var i = 0; i < all.length; i++) all[i].classList.add('inactive');
    win.classList.remove('inactive');
    renderTaskbar();
  }

  function makeWin(id, width, height, x, y, extraClass) {
    if (WIN[id]) {
      WIN[id].style.display = '';
      focusWin(WIN[id]);
      return WIN[id];
    }
    var a = APP[id] || APP.ending;
    var el = document.createElement('div');
    el.className = 'win' + (extraClass ? ' ' + extraClass : '');
    el.id = 'win-' + id;
    el.style.width = width + 'px';
    el.style.height = height + 'px';
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.innerHTML =
      '<div class="win-title"><div class="win-title-txt"><span style="color:' + a.color + '">' + fa(a.icon) + '</span><span>' + a.title + '</span></div>' +
      '<div class="win-controls">' +
      '<button class="win-btn" data-act="min" title="最小化"></button>' +
      '<button class="win-btn" data-act="max" title="最大化"></button>' +
      '<button class="win-btn" data-act="close" title="关闭"></button>' +
      '</div></div>' +
      '<div class="win-body" id="body-' + id + '"></div>';
    $('windows').appendChild(el);

    el.addEventListener('pointerdown', function () { focusWin(el); });
    // 标题栏拖拽：桌面端移动窗口；窄屏是全屏窗口，改为向下拉收起（等同最小化）。
    var titleEl = el.querySelector('.win-title');
    var drag = null;
    titleEl.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.win-btn')) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, ox: el.offsetLeft, oy: el.offsetTop, mobile: window.innerWidth <= 760, dy: 0, moved: false };
      try { titleEl.setPointerCapture(e.pointerId); } catch (err) {}
      el.classList.add('dragging');
    });
    titleEl.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      if (drag.mobile) {
        drag.dy = Math.max(0, e.clientY - drag.y);
        if (drag.dy > 6) { drag.moved = true; el.style.transform = 'translateY(' + drag.dy + 'px)'; }
        return;
      }
      drag.moved = true;
      el.style.left = Math.max(0, Math.min(window.innerWidth - 120, drag.ox + e.clientX - drag.x)) + 'px';
      el.style.top = Math.max(0, Math.min(window.innerHeight - 60, drag.oy + e.clientY - drag.y)) + 'px';
    });
    function endTitleDrag(e) {
      if (!drag || (e && e.pointerId !== undefined && e.pointerId !== drag.id)) return;
      var d = drag; drag = null;
      el.classList.remove('dragging');
      if (d.mobile) {
        el.style.transform = '';
        if (d.dy > 90) { el.style.display = 'none'; renderTaskbar(); }
      }
    }
    titleEl.addEventListener('pointerup', endTitleDrag);
    titleEl.addEventListener('pointercancel', endTitleDrag);
    el.querySelectorAll('.win-btn').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        if (window.FanxiaAudio) window.FanxiaAudio.beep(520, 0.05);
        var act = b.getAttribute('data-act');
        if (act === 'close') {
          if (WIN[id] === el) delete WIN[id];
          el.remove();
          renderTaskbar();
        } else if (act === 'min') { el.style.display = 'none'; renderTaskbar(); }
        else {
          if (el.dataset.maxed === '1') { el.style.cssText = el.dataset.prev; el.dataset.maxed = '0'; }
          else {
            el.dataset.prev = el.style.cssText;
            el.style.left = '0px'; el.style.top = '0px';
            el.style.width = (window.innerWidth - 2) + 'px';
            el.style.height = (window.innerHeight - 46) + 'px';
            el.dataset.maxed = '1';
          }
        }
      });
    });
    WIN[id] = el;
    focusWin(el);
    return el;
  }

  // ---------- 聊天软件：四条能点开的会话 + 侧边栏页面 ----------
  // 陈屿是主线；周副主任、乔乔、妈三条是日常填充，不带新线索，但都能点进去看、也能发文字。
  var WX_VIEW = { chat: 'chen', view: 'chats', showList: false };
  var WX_CHATS = [
    { id: 'chen', name: '陈屿', av: '陈', color: '', status: '对方账号已注销', preview: '对方账号已注销', placeholder: '说点什么…（对方账号已注销）', fail: true, messages: [
      { from: 'me', text: '还没睡？' },
      { from: 'them', text: '刚改完一版。' },
      { from: 'me', text: '你真打算辞了？' },
      { from: 'them', text: '嗯 想找个慢一点的地方' },
      { from: 'me', text: '去哪儿？' },
      { from: 'them', text: '到了跟你说。' },
      { from: 'me', text: '到了说一声。' },
      { from: 'them', text: '到了' },
      { sys: '对方账号已注销' }
    ] },
    { id: 'zhou', name: '周副主任', av: '周', color: '#7a8a9a', status: '员工关怀中心 · 副主任', preview: '去了就轻松了', placeholder: '发消息…', messages: [
      { from: 'them', text: '小林，这么晚还没休息？' },
      { from: 'me', text: '周主任，陈屿最近状态不太对，您知道他去哪儿了吗？' },
      { from: 'them', text: '年轻人想歇歇是好事。他报了归夏计划，你放心吧。' },
      { from: 'me', text: '他辞职以后就联系不上了。' },
      { from: 'them', text: '在那边不用看手机，也不用回工作群。' },
      { from: 'them', text: '去了就轻松了。' }
    ] },
    { id: 'qiao', name: '乔乔', av: '乔', color: '#b08a5a', status: '大学同学', preview: '姐，你到底在哪儿', placeholder: '发消息…', messages: [
      { from: 'me', text: '姐，最近忙不忙' },
      { from: 'them', text: '忙死了，月底才结项。' },
      { from: 'them', text: '你少熬点夜，别年纪轻轻把胃熬坏了' },
      { from: 'me', text: '知道了知道了' },
      { from: 'them', text: '周末有空吗？请你吃火锅' },
      { from: 'me', text: '又放我鸽子是吧' },
      { from: 'them', text: '这次真不放。' },
      { from: 'me', text: '姐，你到底在哪儿' }
    ] },
    { id: 'mom', name: '妈', av: '妈', color: '#a878a8', status: '家人', preview: '吃饭了没', placeholder: '发消息…', messages: [
      { from: 'them', text: '周末回来不？你爸买了条鱼。' },
      { from: 'me', text: '看情况吧，方案还没改完。' },
      { from: 'them', text: '又加班？' },
      { from: 'me', text: '嗯，过两天就好了。' },
      { from: 'them', text: '吃饭了没' }
    ] }
  ];
  var WX_CHATS_INIT = JSON.stringify(WX_CHATS);
  var WX_CONTACTS_EXTRA = [
    { name: '张工', av: '张', color: '#6b8f6b', desc: '产品部 · 同事' },
    { name: 'HR 小何', av: '何', color: '#8a7aa8', desc: '人力资源部' }
  ];

  function wxEsc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function wxChat(id) {
    for (var i = 0; i < WX_CHATS.length; i++) if (WX_CHATS[i].id === id) return WX_CHATS[i];
    return WX_CHATS[0];
  }
  function wxResetData() {
    if (wxTypingTimer) { clearTimeout(wxTypingTimer); wxTypingTimer = null; }
    var init = JSON.parse(WX_CHATS_INIT);
    WX_CHATS.forEach(function (c, i) { c.messages = init[i].messages; c.preview = init[i].preview; c.unread = false; delete c.pinned; delete c.muted; });
    WX_VIEW.chat = 'chen'; WX_VIEW.view = 'chats'; WX_VIEW.showList = false;
  }
  function wxAvatar(c, cls) {
    var bg = c.color ? ' style="background:' + c.color + '"' : '';
    return '<div class="' + (cls || 'wx-avatar') + '"' + bg + '>' + wxEsc(c.av) + '</div>';
  }
  function wxRailHtml(view) {
    function ico(rail, icon, title, label) {
      return '<button type="button" class="rail-ico' + (view === rail ? ' on' : '') + '" data-rail="' + rail + '" title="' + title + '" aria-label="' + (label || title) + '">' + fa(icon) + '</button>';
    }
    return '<div class="wx-rail">' +
      '<button type="button" class="wx-me' + (view === 'profile' ? ' on' : '') + '" data-rail="profile" title="个人资料" aria-label="个人资料">野</button>' +
      ico('chats', 'fa-comment-dots', '聊天') +
      ico('contacts', 'fa-address-book', '通讯录') +
      ico('favorites', 'fa-bookmark', '收藏') +
      '<div class="rail-sp"></div>' +
      ico('settings', 'fa-cog', '设置') +
      '</div>';
  }
  function wxListHtml() {
    var active = WX_VIEW.view === 'chats' ? WX_VIEW.chat : '';
    var rows = WX_CHATS.map(function (c) {
      return '<button type="button" class="wx-contact' + (active === c.id ? ' active' : '') + '" data-wx-chat="' + c.id + '">' +
        wxAvatar(c) +
        '<div><div class="nm">' + wxEsc(c.name) + (c.unread ? '<span class="wx-unread" aria-label="有新消息"></span>' : '') + '</div><div class="pv">' + wxEsc(c.preview) + '</div></div></button>';
    }).join('');
    return '<div class="wx-list"><div class="wx-search"><input id="wx-search-input" placeholder="搜索" autocomplete="off" aria-label="搜索联系人"></div>' +
      '<div class="wx-contacts">' + rows + '<div class="wx-no-result" hidden>没有找到这个联系人</div></div></div>';
  }
  function wxMsgHtml(m, c) {
    if (m.sys) return '<div class="wx-msg sys"><div class="bub">' + wxEsc(m.sys) + '</div></div>';
    var mine = m.from === 'me';
    var av = mine ? '野' : c.av;
    var avStyle = (!mine && c.color) ? ' style="background:' + c.color + '"' : '';
    var bub;
    if (m.photo) {
      bub = '<div class="wx-photo" id="chat-photo" role="button" tabindex="0" title="点开看看">' + fa('fa-image') + ' 图片<br>一张褪色的红木门<br>门牌上的字褪了色，只认得出：<br><b>梧桐坞</b></div>';
    } else {
      bub = wxEsc(m.text);
    }
    return '<div class="wx-msg' + (mine ? ' right' : '') + (m.failed ? ' failed' : '') + '">' +
      '<div class="av"' + avStyle + '>' + wxEsc(av) + '</div><div class="bub">' + bub + '</div>' +
      (m.failed ? '<div class="wx-fail" title="消息未送达">!</div>' : '') + '</div>';
  }
  function wxChatHtml(c) {
    var msgs = c.messages.map(function (m) { return wxMsgHtml(m, c); }).join('');
    var tools = '<button type="button" class="wx-tool" data-tool="emoji" title="表情" aria-label="表情">' + fa('fa-smile') + '</button>' +
      '<button type="button" class="wx-tool" data-tool="file" title="发送文件" aria-label="发送文件">' + fa('fa-folder-open') + '</button>' +
      '<button type="button" class="wx-tool" data-tool="image" title="发送图片" aria-label="发送图片">' + fa('fa-image') + '</button>';
    var menu = '<div class="wx-chat-menu" role="menu">' +
      '<div class="wx-menu-item" data-wx-menu="pin" role="menuitem">置顶聊天<span class="wx-menu-check">' + (c.pinned ? '✓' : '') + '</span></div>' +
      '<div class="wx-menu-item" data-wx-menu="mute" role="menuitem">消息免打扰<span class="wx-menu-check">' + (c.muted ? '✓' : '') + '</span></div>' +
      '<div class="wx-menu-item" data-wx-menu="find" role="menuitem">查找聊天记录<span class="wx-menu-check"></span></div>' +
      '</div>';
    return '<div class="wx-chat" data-wx-current="' + c.id + '">' +
      '<div class="wx-chat-head">' +
      '<button type="button" class="wx-back" aria-label="返回聊天列表">' + fa('fa-chevron-left') + '</button>' +
      '<span class="wx-chat-name">' + wxEsc(c.name) + '</span>' +
      '<span class="wx-chat-status">' + wxEsc(c.status) + '</span>' +
      '<button type="button" class="dots wx-dots" aria-label="聊天设置" aria-haspopup="menu">···</button>' + menu +
      '</div>' +
      '<div class="wx-msgs" id="wx-msgs">' + msgs + '</div>' +
      '<div class="wx-input"><div class="wx-tools">' + tools + '</div>' +
      '<div class="wx-input-row"><input class="wx-input-field" id="wx-input-field" type="text" maxlength="80" placeholder="' + wxEsc(c.placeholder) + '" autocomplete="off">' +
      '<button class="wx-send-btn" id="wx-send-btn" type="button">发送</button></div></div>' +
      '</div>';
  }
  // 微信里的其他页面
  function wxContactsPage() {
    var rows = WX_CHATS.map(function (c) {
      var tag = c.id === 'chen' ? '账号已注销' : c.status;
      return '<button type="button" class="wx-person" data-wx-open="' + c.id + '">' + wxAvatar(c) +
        '<div class="wx-person-info"><b>' + wxEsc(c.name) + '</b><span>' + wxEsc(tag) + '</span></div>' +
        '<span class="wx-person-tag">发消息</span></button>';
    }).join('');
    var extra = WX_CONTACTS_EXTRA.map(function (p) {
      return '<div class="wx-person static">' + wxAvatar(p) + '<div class="wx-person-info"><b>' + wxEsc(p.name) + '</b><span>' + wxEsc(p.desc) + '</span></div></div>';
    }).join('');
    return '<div class="wx-page-head"><h3>通讯录</h3><span class="wx-page-sub">' + (WX_CHATS.length + WX_CONTACTS_EXTRA.length) + ' 位联系人</span></div>' +
      '<div class="wx-page-body"><div class="wx-group-title">最近联系</div>' + rows + '<div class="wx-group-title" style="margin-top:12px">同事</div>' + extra + '</div>';
  }
  function wxFavoritesPage() {
    var items = [
      { kind: '文章', date: '6 月 22 日', title: '公司楼下还开着的几家夜宵', body: '粥粉面、砂锅粥，还有那家 24 小时便利店。加班到几点，都有一口热的。' },
      { kind: '链接', date: '5 月 3 日', title: '番茄炒蛋到底要不要放糖', body: '认真吵了两百多楼，最后谁也没说服谁。' },
      { kind: '图片', date: '4 月 11 日', title: '阳台上那盆快被养死的绿萝', body: '浇了半个月的水，居然冒出一片新叶子。' },
      { kind: '文件', date: '1 月 9 日', title: '体检报告_2025.pdf', body: '3.2 MB　·　备注：今年一定不熬夜。' }
    ];
    return '<div class="wx-page-head"><h3>收藏</h3><span class="wx-page-sub">' + items.length + ' 条</span></div>' +
      '<div class="wx-page-body">' + items.map(function (it) {
        return '<div class="wx-fav"><div class="wx-fav-top"><span class="wx-fav-kind">' + it.kind + '</span><span class="wx-fav-date">' + it.date + '</span></div>' +
          '<h4>' + it.title + '</h4><p>' + it.body + '</p></div>';
      }).join('') + '</div>';
  }
  function wxProfilePage() {
    return '<div class="wx-profile">' +
      '<div class="wx-profile-top"><div class="wx-profile-av">野</div><div><div class="wx-profile-name">林野</div><div class="wx-profile-id">微信号：linye_0817</div></div></div>' +
      '<div class="wx-profile-rows">' +
      '<div class="wx-prow"><span>部门</span><b>天枢科技 · 产品部</b></div>' +
      '<div class="wx-prow"><span>职位</span><b>产品经理</b></div>' +
      '<div class="wx-prow"><span>地区</span><b>江城</b></div>' +
      '<div class="wx-prow"><span>个性签名</span><b>方案改完就睡。</b></div>' +
      '</div>' +
      '<p class="wx-profile-foot">好友 4　·　收藏 4　·　加入于 2021 年 3 月</p>' +
      '</div>';
  }
  function wxSettingsPage() {
    var rows = [
      { label: '新消息通知', on: true },
      { label: '开机自动启动', on: true },
      { label: '夜间免打扰（23:00–07:00）', on: true },
      { label: '自动下载聊天图片', on: false }
    ];
    return '<div class="wx-page-head"><h3>设置</h3><span class="wx-page-sub">聊天软件</span></div>' +
      '<div class="wx-settings">' + rows.map(function (r) {
        return '<div class="wx-set-row"><span>' + r.label + '</span><button type="button" class="wx-switch' + (r.on ? ' on' : '') + '" role="switch" aria-checked="' + (r.on ? 'true' : 'false') + '" aria-label="' + r.label + '"></button></div>';
      }).join('') + '</div>' +
      '<div class="wx-set-about"><div><b>版本 3.8.2</b><span>已是最新版本</span></div><span>2026 年 6 月发布</span></div>';
  }
  function wxPageHtml(view) {
    if (view === 'contacts') return wxContactsPage();
    if (view === 'favorites') return wxFavoritesPage();
    if (view === 'profile') return wxProfilePage();
    return wxSettingsPage();
  }
  function renderWechat() {
    var body = $('body-wechat');
    if (!body) return;
    var view = WX_VIEW.view;
    var c = wxChat(WX_VIEW.chat);
    var layoutClass = 'wx-layout' + (view === 'chats' ? ' wx-view-chats' : ' wx-view-page') + (WX_VIEW.showList ? ' show-list' : '');
    var html = '<div class="' + layoutClass + '" id="wx-layout">' + wxRailHtml(view) + wxListHtml();
    html += view === 'chats' ? wxChatHtml(c) : '<div class="wx-page" id="wx-page">' + wxPageHtml(view) + '</div>';
    html += '</div>';
    body.innerHTML = html;
    var box = body.querySelector('.wx-msgs');
    if (box) box.scrollTop = box.scrollHeight;
  }
  function wxTip(text) {
    var chat = $('body-wechat') && $('body-wechat').querySelector('.wx-chat');
    if (!chat) return;
    var old = chat.querySelector('.wx-tip');
    if (old) old.remove();
    var tip = document.createElement('div');
    tip.className = 'wx-tip';
    tip.textContent = text;
    chat.appendChild(tip);
    setTimeout(function () { if (tip.parentNode) tip.remove(); }, 1700);
  }
  function wxSend() {
    var field = $('wx-input-field');
    if (!field) return;
    var text = (field.value || '').trim();
    if (!text) return;
    field.value = '';
    var c = wxChat(WX_VIEW.chat);
    if (c.fail) {
      appendWxMsg(text);
    } else {
      c.messages.push({ from: 'me', text: text });
      var box = $('body-wechat') && $('body-wechat').querySelector('.wx-msgs');
      if (box) {
        var m = document.createElement('div');
        m.className = 'wx-msg right';
        m.innerHTML = '<div class="av">野</div><div class="bub"></div>';
        m.querySelector('.bub').textContent = text;
        box.appendChild(m);
        box.scrollTop = box.scrollHeight;
      }
    }
  }
  function wxOpenChat(id) {
    wxChat(id).unread = false;
    WX_VIEW.chat = id; WX_VIEW.view = 'chats'; WX_VIEW.showList = false;
    renderWechat();
  }
  function wxGoRail(rail) {
    if (rail === 'chats') {
      if (WX_VIEW.view === 'chats') {
        WX_VIEW.showList = !WX_VIEW.showList;
      } else {
        WX_VIEW.view = 'chats';
        WX_VIEW.showList = window.matchMedia && window.matchMedia('(max-width: 760px)').matches;
      }
    } else {
      WX_VIEW.view = rail; WX_VIEW.showList = false;
    }
    renderWechat();
  }
  function onWechatClick(e) {
    var t = e.target;
    var el;
    if ((el = t.closest('[data-rail]'))) { wxGoRail(el.getAttribute('data-rail')); return; }
    if ((el = t.closest('[data-wx-chat]'))) { wxOpenChat(el.getAttribute('data-wx-chat')); return; }
    if ((el = t.closest('[data-wx-open]'))) { wxOpenChat(el.getAttribute('data-wx-open')); return; }
    if (t.closest('#chat-photo')) {
      if (!WIN.browser || WIN.browser.style.display === 'none') openAppSilent('browser');
      else focusWin(WIN.browser);
      doSearch('梧桐坞');
      return;
    }
    if (t.closest('.wx-back')) { WX_VIEW.showList = true; renderWechat(); return; }
    if ((el = t.closest('.wx-dots'))) {
      var menu = $('body-wechat').querySelector('.wx-chat-menu');
      if (menu) menu.classList.toggle('open');
      return;
    }
    if ((el = t.closest('.wx-menu-item'))) {
      var act = el.getAttribute('data-wx-menu');
      var c = wxChat(WX_VIEW.chat);
      var menuEl = el.closest('.wx-chat-menu');
      if (act === 'find') {
        if (menuEl) menuEl.classList.remove('open');
        wxTip('这台电脑上没有更早的聊天记录了');
        return;
      }
      c[act === 'pin' ? 'pinned' : 'muted'] = !c[act === 'pin' ? 'pinned' : 'muted'];
      el.querySelector('.wx-menu-check').textContent = c[act === 'pin' ? 'pinned' : 'muted'] ? '✓' : '';
      return;
    }
    if ((el = t.closest('.wx-tool'))) {
      var tool = el.getAttribute('data-tool');
      var field = $('wx-input-field');
      if (!field) return;
      if (tool === 'emoji') { field.value += '🙂'; field.focus(); }
      else wxTip('聊天里暂时只能发文字');
      return;
    }
    if ((el = t.closest('.wx-switch'))) {
      el.classList.toggle('on');
      el.setAttribute('aria-checked', el.classList.contains('on') ? 'true' : 'false');
      return;
    }
    if (t.closest('#wx-send-btn')) { wxSend(); return; }
  }
  function onWechatKeydown(e) {
    if (e.target && e.target.id === 'wx-input-field' && e.key === 'Enter') {
      e.preventDefault(); wxSend();
    }
  }
  function onWechatInput(e) {
    if (e.target && e.target.id === 'wx-search-input') {
      var q = (e.target.value || '').trim().toLowerCase();
      var rows = $('body-wechat').querySelectorAll('.wx-contact');
      var shown = 0;
      rows.forEach(function (r) {
        var hit = !q || r.textContent.toLowerCase().indexOf(q) >= 0;
        r.style.display = hit ? '' : 'none';
        if (hit) shown++;
      });
      var empty = $('body-wechat').querySelector('.wx-no-result');
      if (empty) empty.hidden = shown > 0;
    }
  }
  function initWechat() {
    WX_VIEW.chat = 'chen'; WX_VIEW.view = 'chats'; WX_VIEW.showList = false;
    if (state.hookMsg) applyHookToChat();
    wxChat('chen').unread = false;
    renderWechat();
    var body = $('body-wechat');
    if (!body || body.getAttribute('data-wx-bound')) return;
    body.setAttribute('data-wx-bound', '1');
    body.addEventListener('click', onWechatClick);
    body.addEventListener('keydown', onWechatKeydown);
    body.addEventListener('input', onWechatInput);
  }

  function openApp(app) {
    $('start-panel').classList.remove('open');
    if (WIN[app]) {
      WIN[app].style.display = '';
      focusWin(WIN[app]);
      renderTaskbar();
      return;
    }
    var pos = { news: [260, 32], wechat: [150, 50], browser: [280, 60], notes: [720, 70], computer: [220, 80], recycle: [420, 130] };
    var p = pos[app] || [200, 80];

    if (app === 'news') {
      var nw = Math.min(760, window.innerWidth - 16), nh = Math.min(610, window.innerHeight - 76);
      var nx = Math.max(8, Math.min(p[0], window.innerWidth - nw - 8)), ny = Math.max(8, Math.min(p[1], window.innerHeight - nh - 56));
      makeWin('news', nw, nh, nx, ny);
      renderNews();
    } else if (app === 'computer') {
      makeWin('computer', 640, 440, p[0], p[1]);
      $('body-computer').innerHTML =
        '<div class="toolbar">' +
        '<div class="tb-btn">' + fa('fa-arrow-left') + '</div><div class="tb-btn off">' + fa('fa-arrow-right') + '</div><div class="tb-btn">' + fa('fa-redo') + '</div>' +
        '</div>' +
        '<div class="explorer"><div class="explorer-side">' +
        '<div class="ex-head">快速访问</div>' +
        '<div class="ex-nav hi">' + fa('fa-desktop') + '此电脑</div>' +
        '<div class="ex-nav">' + fa('fa-folder') + '桌面</div>' +
        '<div class="ex-nav">' + fa('fa-folder') + '文档</div>' +
        '<div class="ex-nav">' + fa('fa-download') + '下载</div>' +
        '<div class="ex-head">位置</div>' +
        '<div class="ex-nav">' + fa('fa-hdd') + '本地磁盘 (C:)</div>' +
        '<div class="ex-nav">' + fa('fa-hdd') + '本地磁盘 (D:)</div>' +
        '</div><div class="explorer-main">' +
        '<div class="ex-crumbs">此电脑 › 本地磁盘 (C:) › 用户 › <b>林野</b></div>' +
        '<div class="file-grid">' +
        '<div class="file-item" data-file="照片"><div class="fi folder">' + fa('fa-folder') + '</div>陈屿的照片</div>' +
        '<div class="file-item" data-file="工作"><div class="fi folder">' + fa('fa-folder') + '</div>工作文档</div>' +
        '<div class="file-item" data-file="下载"><div class="fi folder">' + fa('fa-folder') + '</div>下载</div>' +
        '<div class="file-item" data-file="便签"><div class="fi">' + fa('fa-file-alt') + '</div>给自己的便签.txt</div>' +
        '<div class="file-item" data-file="方案"><div class="fi">' + fa('fa-file-powerpoint') + '</div>方案_第8版.pptx</div>' +
        '</div></div></div>' +
        '<div class="status-bar"><span>5 个项目</span><span>已选择 0 个项目</span></div>';
      $('body-computer').querySelectorAll('.file-item').forEach(function (it) {
        it.addEventListener('dblclick', function () { openFile(it.getAttribute('data-file')); });
      });
    } else if (app === 'browser') {
      makeWin('browser', 860, 600, p[0], p[1]);
      renderForumShell();
    } else if (app === 'wechat') {
      makeWin('wechat', 680, 520, p[0], p[1]);
      initWechat();
    } else if (app === 'notes') {
      var tw = Math.min(440, window.innerWidth - 16), th = Math.min(590, window.innerHeight - 90);
      var tx = Math.max(8, Math.min(p[0], window.innerWidth - tw - 8)), ty = Math.max(8, Math.min(p[1], window.innerHeight - th - 64));
      makeWin('notes', tw, th, tx, ty);
      renderNotes();
    } else if (app === 'recycle') {
      makeWin('recycle', 480, 320, p[0], p[1]);
      $('body-recycle').innerHTML =
        '<div class="recycle-list">' +
        '<div class="recycle-item" data-file="未发送"><div class="ri-ico">' + fa('fa-file-alt') + '</div>' +
        '<div class="ri-txt"><b>未发送_给陈屿.txt</b><span>删除于 2026-07-13 23:41 · 1 KB</span></div></div>' +
        '</div><p class="recycle-note">有些东西删了，也不见得真的没了。</p>';
      $('body-recycle').querySelector('.recycle-item').addEventListener('click', function () { openFile('未发送'); });
    }
    renderTaskbar();
  }

  function renderForumShell() {
    $('body-browser').innerHTML =
      '<div class="fixed-header"><div class="fh-left"><div class="fh-logo">' + fa('fa-comments') + '</div><div class="fh-name">七月论坛</div></div>' +
      '<div class="fh-right"><div class="forum-search">' + fa('fa-search') +
      '<input id="search-input" placeholder="搜索帖子关键词…"><button id="btn-search">搜索</button></div>' +
      '<div class="fh-user">' + fa('fa-user') + '</div></div></div>' +
      '<div class="forum-main"><div class="forum-wrap">' +
      '<div class="forum-nav" id="forum-nav"></div>' +
      '<div id="forum-list"></div>' +
      '</div></div>';
    $('btn-search').addEventListener('click', function () { doSearch($('search-input').value); });
    $('search-input').addEventListener('keydown', function (e) { if (e.key === 'Enter') doSearch($('search-input').value); });
    renderForumList('全部');
  }

  function renderForumList(tab) {
    var tabs = ['全部', '热帖', '精华', '公告'];
    $('forum-nav').innerHTML = tabs.map(function (t) {
      return '<button class="forum-nav-item' + (t === tab ? ' active' : '') + '" data-tab="' + t + '">' + t + '</button>';
    }).join('');
    $('forum-nav').querySelectorAll('.forum-nav-item').forEach(function (b) {
      b.addEventListener('click', function () { renderForumList(b.getAttribute('data-tab')); });
    });
    var list = POSTS.filter(function (p) {
      if (tab === '全部') return true;
      if (tab === '热帖') return p.badge === 'hot';
      if (tab === '精华') return p.badge === 'essence';
      if (tab === '公告') return p.badge === 'new';
      return true;
    });
    $('forum-list').innerHTML = list.map(function (p) {
      return '<div class="post-item' + (p.badge === 'essence' ? ' essence' : '') + '" data-key="' + p.key + '">' +
        '<div class="post-item-header"><div class="post-title">' +
        '<span class="post-badge ' + p.badge + '">' + p.badgeText + '</span>' + p.title + '</div>' +
        '<div class="post-date">' + p.date + '</div></div>' +
        '<div class="post-excerpt">' + p.excerpt + '</div>' +
        '<div class="post-meta"><span>' + fa('fa-user') + p.author + '</span>' +
        '<span>' + fa('fa-eye') + p.views + '</span><span>' + fa('fa-comment') + p.replies + '</span></div></div>';
    }).join('');
    $('forum-list').querySelectorAll('.post-item').forEach(function (it) {
      it.addEventListener('click', function () { doSearch(it.getAttribute('data-key')); });
    });
  }

  function doSearch(raw) {
    var q = String(raw || '').trim();
    if (!q) return;
    if (!WIN.browser || WIN.browser.style.display === 'none') openAppSilent('browser');
    focusWin(WIN.browser);
    var hit = lookup(q);
    if (!hit) {
      $('forum-list').innerHTML = '<div class="empty-state">' + fa('fa-search') +
        '<h3>未找到与「' + q + '」相关的内容</h3><p>换个词试试。网页里标红或带下划线的词值得留意。</p></div>';
      return;
    }
    var p = PAGES[hit];
    if (state.found.indexOf(hit) < 0) { state.found.push(hit); save(); }
    var tabs = ['全部', '热帖', '精华', '公告'];
    $('forum-nav').innerHTML = '<button class="forum-nav-item" id="nav-back">← 返回列表</button>' +
      tabs.map(function (t) { return '<button class="forum-nav-item' + (t === p.nav ? ' active' : '') + '">' + t + '</button>'; }).join('');
    $('nav-back').addEventListener('click', function () { renderForumList('全部'); });
    $('forum-list').innerHTML = p.body;
    $('body-browser').querySelector('.forum-main').scrollTop = 0;
    $('forum-list').querySelectorAll('.hl').forEach(function (h) {
      h.addEventListener('click', function () { doSearch(h.textContent.replace(/[「」""]/g, '').trim()); });
    });
    var go = $('goto-trip');
    if (go) go.addEventListener('click', enterSummer);
    renderNotes();
    updateClock();
  }

  function openAppSilent(app) {
    if (WIN[app] && WIN[app].style.display !== 'none') { focusWin(WIN[app]); return; }
    openApp(app);
  }

  // 陈屿这条会话：消息发得出去，但只会换来「对方正在输入…」和一条未送达。
  // 其他会话可以正常发文字（只显示在自己这边，不做自动回复）。
  var wxTypingTimer = null;
  function appendWxMsg(text) {
    var c = wxChat('chen');
    c.messages.push({ from: 'me', text: text, failed: true });
    var box = $('body-wechat') && $('body-wechat').querySelector('.wx-msgs');
    if (!box) return;
    var m = document.createElement('div');
    m.className = 'wx-msg right failed';
    m.innerHTML = '<div class="av">野</div><div class="bub"></div><div class="wx-fail" title="消息未送达">!</div>';
    m.querySelector('.bub').textContent = text;
    box.appendChild(m);
    var typing = document.createElement('div');
    typing.className = 'wx-msg sys wx-typing';
    typing.innerHTML = '<div class="bub">对方正在输入…</div>';
    box.appendChild(typing);
    box.scrollTop = box.scrollHeight;
    if (wxTypingTimer) clearTimeout(wxTypingTimer);
    wxTypingTimer = setTimeout(function () {
      wxTypingTimer = null;
      if (typing.parentNode) typing.remove();
      c.messages.push({ sys: '消息未送达：对方账号已注销' });
      // 发送后很快切到别的会话时，不要再往别的会话里插提示
      if (WX_VIEW.view !== 'chats' || WX_VIEW.chat !== 'chen') return;
      var b2 = $('body-wechat') && $('body-wechat').querySelector('.wx-msgs');
      if (!b2) return;
      var sys = document.createElement('div');
      sys.className = 'wx-msg sys';
      sys.innerHTML = '<div class="bub">消息未送达：对方账号已注销</div>';
      b2.appendChild(sys);
      b2.scrollTop = b2.scrollHeight;
    }, 2200);
  }

  function lookup(raw) {
    var q = String(raw || '').trim();
    if (PAGES[q]) return q;
    var keys = Object.keys(PAGES);
    for (var i = 0; i < keys.length; i++) if (q.indexOf(keys[i]) >= 0) return keys[i];
    if (ALIASES[q]) return ALIASES[q];
    var ak = Object.keys(ALIASES);
    for (var j = 0; j < ak.length; j++) if (q.indexOf(ak[j]) >= 0) return ALIASES[ak[j]];
    return null;
  }

  function openFile(name) {
    if (name === '照片') {
      makeWin('photo', 500, 450, 330, 110);
      $('body-photo').innerHTML = '<div class="photo-view"><h3>陈屿的照片</h3>' +
        '<div class="wx-photo" style="width:100%;max-width:340px">' + fa('fa-image') + ' 图片 1<br>一扇褪色的红木门<br>门牌上的字褪了色，只认得出：<b>梧桐坞</b></div>' +
        '<div class="wx-photo" style="width:100%;max-width:340px;margin-top:12px">' + fa('fa-image') + ' 图片 2<br>一架秋千，和一个背对镜头的人</div>' +
        '<p class="photo-note">发送时间：2026-07-14 01:43　·　来自 陈屿</p></div>';
    } else if (name === '便签') {
      openApp('notes');
    } else if (name === '方案') {
      makeWin('slides', 520, 360, 360, 130);
      $('body-slides').innerHTML = '<div class="photo-view slide-view"><h3>方案_第8版.pptx</h3>' +
        '<p>共 34 页。最后一页是空的，光标还在闪。</p>' +
        '<p>页脚：第 8 版 · 2026-07-14 01:30</p></div>';
    } else if (name === '未发送') {
      makeWin('unsent', 560, 430, 400, 120);
      $('body-unsent').innerHTML = '<div class="photo-view unsent-view"><h3>未发送_给陈屿.txt</h3>' +
        '<p>陈屿：</p>' +
        '<p>你说得对，我确实该歇一歇。可我不敢停。一停下来，就不知道自己这三年到底在忙什么。</p>' +
        '<p>你那边真的那么好吗？要是有哪儿不对劲，你不好意思说，就回我一句。</p>' +
        '<p>……</p>' +
        '<p>算了，等我忙完这版。</p>' +
        '<p>——林野　2026-04-02 02:17</p>' +
        '<p class="photo-note">草稿。没有发送。</p></div>';
    } else if (name === '工作' || name === '下载') {
      showMsg(name === '工作' ? '工作文档：只有一份《第 8 版方案》，已经改了七遍。' : '下载文件夹：空的。最近删除里有一张照片。');
    } else {
      if (WIN.computer) focusWin(WIN.computer);
    }
  }

  function renderNotes() {
    var b = $('body-notes');
    if (!b) return;
    var html = '<div class="notes-body note-pad">' +
      '<div class="note-date">2026 年 7 月 14 日　凌晨</div>' +
      '<div class="note-paper">' +
      '<h4>别忘</h4>' +
      '<p>陈屿三个月前就辞职了。工牌交回，工位清空，账号也注销了。他说想找个慢一点的地方，最后一条消息停在「到了」。</p>' +
      '<p>本地晚报四月十九号登过一篇报道：梧桐坞 7 号院，「归夏计划」。每期三天，不收钱，不接采访。员工关怀中心的副主任，叫周德海。</p>' +
      '<p>名单上有他的名字：陈屿，技术中台，T-0417，已完成。可我明明记得，他三月就办完了离职。</p>' +
      '</div>' +
      '<h4>' + fa('fa-bookmark') + ' 我记下的词</h4>';
    if (!state.found.length) html += '<div class="clue-empty">还没有线索。去论坛搜搜看。</div>';
    else state.found.forEach(function (k) { html += '<div class="clue-item">' + k + '</div>'; });
    html += '<button class="goto-trip" id="notes-trip"' + (state.found.indexOf('疗愈现场 07') < 0 ? ' disabled' : '') + '>前往梧桐坞 →</button>';
    html += '<div class="erosion-line">' + erosionText() + '</div></div>';
    b.innerHTML = html;
    var trip = $('notes-trip');
    if (trip) trip.addEventListener('click', enterSummer);
    // 玩家第一次翻开记事本：看过手记之后，灰掉的聊天账号会跳出一条新消息。
    if (!state.hookRead) { state.hookRead = true; save(); }
    if (!state.hookMsg) scheduleHookMessage();
  }

  // 记事本读完约 3 秒后，陈屿的账号发来新消息：先写入聊天记录，再弹桌面通知。
  var HOOK_DELAY = 3000;
  var hookTimer = null;
  function applyHookToChat() {
    var c = wxChat('chen');
    var has = c.messages.some(function (m) { return !!m.photo; });
    if (!has) {
      c.messages.push({ from: 'them', text: '哥，我找到回去的路了。' });
      c.messages.push({ from: 'them', photo: true });
    }
    c.preview = '哥，我找到回去的路了。';
  }
  function scheduleHookMessage() {
    if (state.hookMsg || hookTimer) return;
    hookTimer = setTimeout(function () {
      hookTimer = null;
      if (state.hookMsg) return;
      state.hookMsg = true; save();
      applyHookToChat();
      var c = wxChat('chen');
      c.unread = true;
      if (WIN.wechat && WX_VIEW.view === 'chats' && WX_VIEW.chat === 'chen') {
        c.unread = false;
        renderWechat();
      }
      showMsg('陈屿：哥，我找到回去的路了。');
    }, HOOK_DELAY);
  }

  // 三幕场景画面：Agnes 生成的梦核照片（经 assets-scenes.js 内联为 data URI）。
  // 侵蚀褪色、光斑呼吸与缓慢推近都由 CSS 完成（.summer-page.erosion-N .summer-scene）。
  var SCENE_ART = [
    { src: FANXIA_SCENES.gate, label: '梧桐坞院门口', pos: 'center 44%' },
    { src: FANXIA_SCENES.well, label: '井边择菜的阿姨', pos: 'center 46%' },
    { src: FANXIA_SCENES.swing, label: '秋千上的陈屿', pos: 'center 40%' }
  ];

  function sceneArtHtml() {
    var a = SCENE_ART[state.scene] || SCENE_ART[0];
    return '<img class="scene-art" src="' + a.src + '" alt="' + a.label + '" data-scene="' + a.label +
      '" style="object-position:' + a.pos + '" draggable="false">';
  }

  // 本地晚报：进入桌面后自动弹出的新闻窗口。报道与参与名单拼成一整张，窗口内可滚动详看。
  var PAPER_1 = [
    '<div class="paper-mast"><span class="paper-name">本地晚报</span><span class="paper-meta">民生 · 2026 年 4 月 19 日 · 星期日</span></div>',
    '<h2 class="paper-head"><span class="paper-head-a">「归夏」：</span><span class="paper-head-b">一场不公开报名的疗休养</span></h2>',
    '<p class="paper-sub">地点在梧桐坞。每期三天，进去的人说，像回到了小时候。</p>',
    '<p class="paper-byline">本报记者 赵宁</p>',
    '<div class="paper-body">',
    '<p>梧桐坞在地图上搜不到。沿旧国道出城四十分钟，看见一块褪色的路牌，左转，才到村口。</p>',
    '<p>从去年冬天起，这里的 7 号院被一家科技公司租了下来，作为「归夏计划」的试点。项目只对公司员工开放，通知发在内网，报名要找员工关怀中心的副主任周德海。不收费用，也不接收采访。</p>',
    '<p>一位参与者的家属说，人进去的时候只说是去休息，回来以后却常把一句话挂在嘴边：“那时候多好啊。”记者周三傍晚在院门外看到，两个提着行李的人刚离开，其中一个说不清自己到底住了几天。</p>',
    '</div>'
  ].join('');
  var PAPER_2 = [
    '<div class="paper-running">本地晚报 · 民生</div>',
    '<h3 class="paper-head2">本报获得的第二期参与名单</h3>',
    '<table class="paper-table"><thead><tr><th>姓名</th><th>部门</th><th>编号</th><th>状态</th></tr></thead><tbody>',
    '<tr><td>李×</td><td>运营</td><td>T-0402</td><td>已完成</td></tr>',
    '<tr class="paper-mark"><td>陈屿</td><td>技术中台</td><td>T-0417</td><td>已完成</td></tr>',
    '<tr><td>吴×</td><td>客服</td><td>T-0409</td><td>已完成</td></tr>',
    '</tbody></table>',
    '<p class="paper-note">名单由报名系统导出。所涉员工均签有《自愿参与确认书》。</p>',
    '<div class="paper-body">',
    '<p>记者联系到其中一位参与者的同事。对方说，人回来上班后话少了，也不再主动抢着加班，就是碰到一起吃过饭的人，有时要想很久才叫得对名字。</p>',
    '</div>'
  ].join('');

  function renderNews() {
    var b = $('body-news');
    if (!b) return;
    b.innerHTML = '<div class="news-view" role="article" aria-label="本地晚报报道">' +
      '<div class="news-sheet">' + PAPER_1 + '<hr class="paper-rule">' + PAPER_2 + '</div></div>';
    var view = b.querySelector('.news-view');
    if (view) view.scrollTop = 0;
  }

  // 开机：全屏黑屏待机 → 点屏幕下方的电源图标 → 亮屏、主板自检 POST → 系统转圈 → 欢迎 → 自动进入桌面。
  var BOOT_MS = { screen: 340, oem: 2600, load: 1500, welcome: 1150, fade: 700 };
  // POST 表逐行亮起的时刻（相对 OEM 画面开始）与内存自检计数时长。
  var POST_ROWS = [['cpu', 60], ['mem', 240], ['ide', 760], ['drv1', 980], ['drv2', 1150], ['drv3', 1320], ['drv4', 1490], ['usb', 1840]];
  var POST_MEM = { start: 290, dur: 430 };
  var bootReplay = false, bootBooting = false, bootTimers = [];
  var postRaf = 0;
  function clearBootTimers() { while (bootTimers.length) clearTimeout(bootTimers.pop()); }
  function bootTimer(fn, ms) { var id = setTimeout(fn, ms); bootTimers.push(id); return id; }
  function cancelPost() { if (postRaf) { cancelAnimationFrame(postRaf); postRaf = 0; } }
  function resetPost() {
    cancelPost();
    var mem = $('post-mem');
    if (mem) mem.textContent = '0';
    Array.prototype.forEach.call(document.querySelectorAll('.boot-post .post-row'), function (r) { r.classList.remove('on'); });
  }
  function runPost() {
    resetPost();
    POST_ROWS.forEach(function (item) {
      bootTimer(function () {
        var row = document.querySelector('.boot-post [data-post="' + item[0] + '"]');
        if (row) row.classList.add('on');
      }, BOOT_MS.screen + item[1]);
    });
    bootTimer(function () {
      var mem = $('post-mem');
      if (!mem || !$('boot').classList.contains('oem')) return;
      var t0 = 0;
      function step(ts) {
        if (!$('boot').classList.contains('oem')) { postRaf = 0; return; }
        if (!t0) t0 = ts;
        var p = Math.min(1, (ts - t0) / POST_MEM.dur);
        mem.textContent = String(Math.round(1048576 * p / 1024) * 1024);
        if (p < 1) { postRaf = requestAnimationFrame(step); }
        else { mem.textContent = '1048576'; postRaf = 0; }
      }
      postRaf = requestAnimationFrame(step);
    }, BOOT_MS.screen + POST_MEM.start);
  }

  function showBoot(replay) {
    clearBootTimers();
    cancelPost();
    bootReplay = !!replay; bootBooting = false;
    var b = $('boot');
    resetPost();
    $('start-panel').classList.remove('open');
    b.className = 'boot';
    bootTimer(function () {
      if (!b.classList.contains('hidden') && !bootBooting) {
        try { $('boot-power').focus({ preventScroll: true }); } catch (e) { $('boot-power').focus(); }
      }
    }, 300);
  }

  function powerOn() {
    if (bootBooting || $('boot').classList.contains('hidden') || $('boot').classList.contains('enter')) return;
    bootBooting = true;
    var b = $('boot');
    b.classList.add('booting');
    runPost();
    bootTimer(function () { b.classList.add('oem'); }, BOOT_MS.screen);
    bootTimer(function () { b.classList.remove('oem'); b.classList.add('load'); }, BOOT_MS.screen + BOOT_MS.oem);
    bootTimer(function () { b.classList.remove('load'); b.classList.add('welcome'); }, BOOT_MS.screen + BOOT_MS.oem + BOOT_MS.load);
    bootTimer(bootFinish, BOOT_MS.screen + BOOT_MS.oem + BOOT_MS.load + BOOT_MS.welcome);
  }

  function bootFinish() {
    var b = $('boot');
    cancelPost();
    b.classList.add('leaving');
    bootTimer(function () {
      var replay = bootReplay; bootReplay = false;
      b.className = 'boot hidden';
      bootBooting = false;
      if (replay) return; // 重看开机：走完回到原来的桌面，不重置进度
      state.seenIntro = true; state.seenBoot = true; save();
      enterDesktop();
    }, BOOT_MS.fade);
  }

  function enterDesktop() {
    if (window.FanxiaAudio) window.FanxiaAudio.startFan();
    // 场景中途刷新：接着上次那一幕、那一句继续。
    if (state.inSummer && !state.ended) { enterSummer(true); return; }
    // 首次进入桌面：本地晚报自动弹出一次；之后刷新或重看开机都不再打扰。
    if (!state.newsSeen) {
      state.newsSeen = true; save();
      openApp('news');
    }
  }

  function enterSummer(resume) {
    if (!resume) {
      if (state.ended) { state.ended = ''; state.erosion = 0; }
      state.scene = 0; state.line = 0;
    }
    state.inSummer = true; save();
    applyErosion();
    updateClock();
    $('msg-pop').classList.remove('show');
    if (!WIN.browser || WIN.browser.style.display === 'none') openAppSilent('browser');
    focusWin(WIN.browser);
    if (window.FanxiaAudio) window.FanxiaAudio.startCicadas();
    renderScene();
  }

  function renderScene() {
    var sc = SCENES[state.scene];
    var er = Math.min(state.erosion, 4);
    var words = ['蝉声。很大的蝉声。', '蝉声。还是蝉声。', '蝉声停了。'];
    var html = '<div class="summer-page erosion-' + er + '"><div class="summer-scene">' +
      sceneArtHtml() +
      '<div class="scene-word">' + (words[state.scene] || words[0]) + '</div></div>' +
      '<div class="summer-text erosion-' + state.erosion + '"><div class="who">' + sc.who + '</div>';
    for (var i = 0; i <= state.line && i < sc.lines.length; i++) html += '<p>' + sc.lines[i] + '</p>';
    html += '</div><div class="summer-choices" id="summer-choices"></div>' +
      '<div class="erosion-warn">' + erosionText() + '</div></div>';
    $('body-browser').innerHTML = '<div class="forum-main" style="padding:0"><div class="summer-wrap">' + html + '</div></div>';
    $('body-browser').querySelector('.forum-main').scrollTop = 0;

    var box = $('summer-choices');
    if (state.line >= sc.lines.length - 1) {
      sc.choices.forEach(function (c) {
        var b = document.createElement('button');
        b.textContent = c.text;
        b.addEventListener('click', function () {
          state.erosion += c.erosion; save();
          applyErosion();
          if (state.scene < SCENES.length - 1) { state.scene++; state.line = 0; save(); renderScene(); }
          else finish(c);
        });
        box.appendChild(b);
      });
    } else {
      var next = document.createElement('button');
      next.textContent = '继续 →';
      next.addEventListener('click', function () { state.line++; save(); renderScene(); });
      box.appendChild(next);
    }
  }

  function finish(choice) {
    // 侵蚀度 ≥3：无论怎么选，都走不出那个夏天（结局三）。
    // 侵蚀度 ≤2：主动离开（拉他走 / 转身离开）是结局二；留下来（追问、坐下）是结局一。
    if (state.erosion >= 3) state.ended = 'half';
    else state.ended = choice && choice.outcome === 'leave' ? 'leave' : 'stay';
    state.inSummer = false;
    save();
    updateClock();
    if (window.FanxiaAudio) window.FanxiaAudio.startFan();
    var e = ENDINGS[state.ended];
    makeWin('ending', 660, 520, 280, 60, 'ending-win');
    $('body-ending').innerHTML = '<h2>' + e.title + '</h2>' + e.body +
      '<p style="color:#a08a5c;font-size:12px">' + erosionText() + '</p>' +
      '<button class="end-btn" id="end-again">重新开始</button>';
    $('end-again').addEventListener('click', reset);
  }

  function reset() {
    clearBootTimers();
    if (hookTimer) { clearTimeout(hookTimer); hookTimer = null; }
    state = fresh(); state.seenBoot = true; state.seenIntro = true; save();
    cancelPost(); resetPost();
    wxResetData();
    $('boot').className = 'boot hidden';
    bootBooting = false; bootReplay = false;
    Object.keys(WIN).forEach(function (k) { if (WIN[k]) WIN[k].remove(); });
    WIN = {};
    updateClock();
    applyErosion();
    $('msg-pop').classList.remove('show');
    if (window.FanxiaAudio) window.FanxiaAudio.startFan();
    enterDesktop();
  }

  // 存档导出 / 导入：把 localStorage 里的进度落成一个 JSON 文件，换设备或清缓存后还能接上。
  function exportSave() {
    $('start-panel').classList.remove('open');
    try {
      var blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'fanxia-save-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      showMsg('存档已导出：' + a.download);
    } catch (e) { showMsg('导出失败：' + e.message); }
  }

  function importSave(file) {
    if (!file) return;
    var fr = new FileReader();
    fr.onload = function () {
      try {
        var s = JSON.parse(fr.result);
        if (!s || typeof s !== 'object' || !Array.isArray(s.found)) throw new Error('不是《返夏》的存档文件');
        var base = fresh();
        var legacy = typeof s.hookRead === 'undefined' && typeof s.hookMsg === 'undefined' && typeof s.newsSeen === 'undefined';
        ['found', 'erosion', 'scene', 'line', 'ended', 'seenBoot', 'seenIntro', 'inSummer', 'newsSeen', 'hookRead', 'hookMsg'].forEach(function (k) {
          if (typeof s[k] !== 'undefined') base[k] = s[k];
        });
        base.found = base.found.filter(function (k) { return typeof k === 'string'; });
        base.erosion = Math.max(0, Math.min(4, Number(base.erosion) || 0));
        base.scene = Math.max(0, Math.min(SCENES.length - 1, Number(base.scene) || 0));
        base.line = Math.max(0, Number(base.line) || 0);
        base.ended = (base.ended === 'stay' || base.ended === 'leave' || base.ended === 'half') ? base.ended : '';
        base.newsSeen = !!base.newsSeen; base.hookRead = !!base.hookRead; base.hookMsg = !!base.hookMsg;
        if (legacy) { base.newsSeen = true; base.hookRead = true; base.hookMsg = true; }
        if (base.hookMsg) base.hookRead = true;
        base.seenBoot = true; base.seenIntro = true;
        state = base; save();
        $('start-panel').classList.remove('open');
        location.reload();
      } catch (err) { showMsg('存档文件读不了：' + err.message); }
    };
    fr.readAsText(file);
  }

  function showMsg(text) {
    $('msg-pop-body').textContent = text;
    $('msg-pop').classList.add('show');
  }

  function renderTaskbar() {
    var box = $('task-apps');
    box.innerHTML = '';
    Object.keys(WIN).forEach(function (k) {
      var el = WIN[k];
      if (!el) return;
      var a = APP[k] || APP.ending;
      var b = document.createElement('div');
      b.className = 'task-app' +
        (el.style.display !== 'none' ? ' open' : '') +
        (el.style.display !== 'none' && !el.classList.contains('inactive') ? ' active' : '');
      b.title = a.title;
      b.innerHTML = '<span style="color:' + a.color + '">' + fa(a.icon) + '</span>';
      b.addEventListener('click', function () {
        if (el.style.display === 'none') {
          el.style.display = '';
          focusWin(el);
        } else if (el.classList.contains('inactive')) focusWin(el);
        else { el.style.display = 'none'; renderTaskbar(); }
      });
      box.appendChild(b);
    });
  }

  function init() {
    state = load();
    updateClock();
    applyErosion();

    $('boot-power').addEventListener('click', powerOn);

    // 首次进入直接是开机画面；看完开机（已存 seenBoot）才进桌面。老存档也直接进桌面。
    if (state.seenBoot) {
      $('boot').classList.add('hidden');
      enterDesktop();
    } else {
      showBoot(false);
    }
    // 看过记事本但消息还没弹出来就刷新了：补上那次弹消息。
    if (state.hookRead && !state.hookMsg && !state.inSummer) scheduleHookMessage();

    document.querySelectorAll('.dicon').forEach(function (ic) {
      ic.addEventListener('dblclick', function () { openApp(ic.getAttribute('data-app')); });
      ic.addEventListener('click', function () {
        document.querySelectorAll('.dicon').forEach(function (x) { x.classList.remove('selected'); });
        ic.classList.add('selected');
        // 触屏 / 窄屏没有可靠的“双击”，单击直接打开。
        if ((window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || window.innerWidth <= 760) {
          openApp(ic.getAttribute('data-app'));
        }
      });
    });

    $('start-btn').addEventListener('click', function (e) {
      e.stopPropagation();
      $('start-panel').classList.toggle('open');
    });
    document.addEventListener('click', function (e) {
      if (!$('start-panel').contains(e.target) && !e.target.closest('.start-menu')) $('start-panel').classList.remove('open');
    });
    document.querySelectorAll('.sp-row[data-app]').forEach(function (it) {
      it.addEventListener('click', function () { openApp(it.getAttribute('data-app')); });
    });
    $('start-reset').addEventListener('click', reset);
    $('start-intro').addEventListener('click', function () { showBoot(true); });
    $('start-export').addEventListener('click', exportSave);
    $('start-import').addEventListener('click', function () { $('import-file').click(); });
    $('import-file').addEventListener('change', function (e) {
      var f = e.target.files && e.target.files[0];
      e.target.value = '';
      importSave(f);
    });

    // 开机画面：回车 / 空格等同按下电源键。
    document.addEventListener('keydown', function (e) {
      if (!$('boot').classList.contains('hidden')) {
        if ((e.key === 'Enter' || e.key === ' ') && !bootBooting) { e.preventDefault(); powerOn(); }
      }
    });

    $('msg-pop-x').addEventListener('click', function (e) { e.stopPropagation(); $('msg-pop').classList.remove('show'); });
    $('msg-open-btn').addEventListener('click', function () {
      $('msg-pop').classList.remove('show');
      if (WIN.wechat) focusWin(WIN.wechat); else openApp('wechat');
    });
    var sp = $('tray-speaker');
    if (sp) sp.addEventListener('click', function () {
      var on = window.FanxiaAudio ? window.FanxiaAudio.isEnabled() : true;
      this.innerHTML = fa(on ? 'fa-volume-mute' : 'fa-volume-up');
      if (window.FanxiaAudio) {
        window.FanxiaAudio.setEnabled(!on);
        if (on) return;
        if (document.querySelector('.summer-page') && !state.ended) window.FanxiaAudio.startCicadas(); else window.FanxiaAudio.startFan();
      }
    });

    document.addEventListener('mousedown', function (e) {
      if (e.target.closest('.dicon')) return;
      document.querySelectorAll('.dicon').forEach(function (x) { x.classList.remove('selected'); });
    });

    renderTaskbar();
  }

  document.addEventListener('DOMContentLoaded', init);
})();

# 2027 · 单耳环小狗的月历手帐

一本可以在线翻阅的手帐：手绘插画、手帐拼贴、纸张纹理、贴纸、胶带、手写感字体。
主角是一只戴着单耳环的小狗，主题「淡淡的，就会顺顺的」。

## 打开

直接双击 `index.html`，或：

```bash
open index.html
```

无需构建、无依赖，可直接部署到 GitHub Pages / Vercel / Netlify（把整个文件夹上传即可）。

## 四个部分

1. **首页｜单耳环小狗的 2027**：封面插画（2027 与小动物们）作为开屏主视觉，点击「翻开手帐」进入
2. **年度日历｜小狗的一年**：十二张画做成手帐照片贴纸（贴纸 + 胶带），3 列 × 4 行排列；
   点开一张进入当月详情：大图 + 手帐日记；左右箭头 / 键盘 ← → / 手机左右滑动翻页；
   底部月份时间轴跳转、「自动翻阅」、点击插画放大；「返回手帐」回到目录
（目录页顶部有「月历手帐 / 故事信箱 / 故事墙」三个手帐标签，点击平滑滚动定位，滚动时自动高亮当前板块）

3. **故事信箱｜小狗的故事信箱**：在手帐便签上写下今年的故事（最多 200 字）和署名（可匿名），点击「投进信箱」；
   成功后出现「已收到 · 小狗收」回执（印章 + 白底照片框里的背邮包小狗）
4. **故事墙｜大家的 2027**：故事以小纸条形式贴在墙上，可浏览、可删除自己的纸条

> 注：故事纸条目前保存在访客浏览器的 localStorage 中（同一设备同一浏览器可见），不会同步给其他人。
> 如需多人共享的公共愿望墙，需要接入云端存储（如 Supabase / 自建接口）。

## 背景音乐

把歌曲文件命名为 `kaerimichi.mp3`（或 `kaerimichi.m4a`）放到 `assets/` 目录下即可（かえりみち（归途）- himi）。
页面右下角会出现一个小小的「♪」音符按钮：点击播放/暂停，按住可以拖到屏幕任意位置；
点击「翻开手帐」时会尝试自动开始播放（受浏览器自动播放限制，由点击触发）。
没有该文件时按钮自动隐藏，不影响其他功能。


## 让所有人访问并一起写故事

### 第一步：部署到公网（让任何人都能打开）

- 最简单：打开 `https://app.netlify.com/drop`，把打包好的 `dog-calendar-2027-site.zip` 拖进去，
  立即得到一个 `https://xxx.netlify.app` 公开链接（登录免费账号可保留网址并改名）。
- 或用 GitHub Pages / Vercel，见前文说明。

此时别人已经能访问、也能在信箱里写故事并看到「已收到」回执；但故事默认只保存在
访客自己的浏览器（localStorage），别人看不到。要让故事墙变成**公共共享**，继续第二步。

### 第二步：接入共享故事墙（Supabase 免费版）

1. 注册 `https://supabase.com`，新建一个免费项目（New project）。
2. 打开项目的 **SQL Editor**，粘贴并运行下面这段 SQL：

```sql
create table public.stories (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  text text not null check (char_length(text) between 1 and 200),
  name text check (char_length(name) <= 12),
  client_id text not null
);

alter table public.stories enable row level security;

create policy "anyone can read stories"
  on public.stories for select using (true);

create policy "anyone can add stories"
  on public.stories for insert with check (true);

create policy "owner can delete own story"
  on public.stories for delete
  using (client_id = current_setting('request.headers', true)::json ->> 'x-client-id');
```

3. 打开 **Project Settings → API**，复制 **Project URL** 和 **anon public key**。
4. 打开 `script.js`，找到顶部「共享故事墙配置」：

```js
const STORY_BACKEND = {
  url: '',        // 粘贴 Project URL，例如 'https://abcdefgh.supabase.co'
  anonKey: '',    // 粘贴 anon public key
  table: 'stories',
};
```

5. 保存后重新打包 zip，再拖到 Netlify Drop 更新部署。

完成后：所有人打开同一个网址，看到同一个故事墙；任何人都能投递；
每个人只能删除自己写的故事（通过浏览器本地生成的匿名 client id 判断）。

> 安全说明：anon public key 是 Supabase 设计为可公开在网页里的 key，
> 真正保护数据的是上面设置的 Row Level Security 规则。


### 第三步：给便签加小爱心（点赞表）

在 SQL Editor 里再运行一次：

```sql
create table public.story_likes (
  story_id uuid not null references public.stories(id) on delete cascade,
  client_id text not null,
  created_at timestamptz not null default now(),
  primary key (story_id, client_id)
);

alter table public.story_likes enable row level security;

create policy "anyone can read likes"
  on public.story_likes for select using (true);

create policy "anyone can like"
  on public.story_likes for insert with check (true);

create policy "owner can unlike"
  on public.story_likes for delete
  using (client_id = current_setting('request.headers', true)::json ->> 'x-client-id');

grant usage on schema public to anon;
grant select, insert, delete on public.story_likes to anon;

notify pgrst, 'reload schema';
```

未建点赞表时，共享故事墙会自动退回普通模式（照常显示故事、隐藏爱心按钮）。

## 手机端

纵向滚动浏览为主：封面 → 日历贴纸目录 → 故事信箱 → 故事墙；月份详情里左右滑动翻页；
底部月份条在手机上变为可横向滑动的圆角标签。

## 文件

```
index.html      页面结构
style.css       样式与响应式
script.js       月份数据、手帐日记文案与全部交互
assets/         12 张按月命名的插画、封面插画、背邮包小狗线稿、背景音乐
```

上传 GitHub 时请把 `assets` 文件夹整体一起上传（保持文件夹结构）。

字体使用系统自带的「手札体 Hannotate SC / 翩翩体 HanziPen SC / 娃娃体 Wawati SC」（macOS 与 iOS 自带），
其他平台回退到楷体。想在 Windows/Android 也保持手写感，可以再接入在线中文手写字体。

修改某个月的标题、日记、天气或主题色，改 `script.js` 顶部的 `MONTHS` 数组。

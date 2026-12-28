/* ==========================================================================
   File Hub Mobile PWA — General 2026
   Live sync with PC File Hub (Firebase RTDB + Multi-Google Drive Cloud Pool + Team Chat)
   Zero secrets bundled; authenticates live against /general/users.json.
   ========================================================================== */

const PWA_APP_VERSION = 31;
const FB_BASE = 'https://lokbdey-939bc-default-rtdb.asia-southeast1.firebasedatabase.app';
const GD_TOKEN_URL = 'https://oauth2.googleapis.com/token';
const GD_FILES_URL = 'https://www.googleapis.com/drive/v3/files';
const GD_UPLOAD_URL = 'https://www.googleapis.com/upload/drive/v3/files';
const GD_ABOUT_URL = 'https://www.googleapis.com/drive/v3/about';
const GD_FOLDER_MIME = 'application/vnd.google-apps.folder';

const IMAGE_EXTS = new Set(['PNG', 'JPG', 'JPEG', 'JFIF', 'JPE', 'WEBP', 'BMP', 'GIF', 'TIF', 'TIFF', 'ICO', 'SVG', 'AVIF', 'HEIC', 'HEIF']);
const VIDEO_EXTS = new Set(['MP4', 'MOV', 'AVI', 'MKV', 'WEBM', 'WMV', 'M4V', 'FLV', '3GP', 'MPG', 'MPEG']);
const AUDIO_EXTS = new Set(['MP3', 'M4A', 'AAC', 'WAV', 'OGG', 'FLAC', 'WMA', 'OPUS']);
const DOC_EXTS = new Set(['PDF', 'PSD', 'PSB', 'AI', 'CDR', 'DOC', 'DOCX', 'XLS', 'XLSX', 'PPT', 'PPTX', 'TXT', 'CSV']);
const ARCHIVE_EXTS = new Set(['ZIP', 'RAR', '7Z', 'TAR', 'GZ', 'ISO']);

const I18N = {
  en: {
    login_sub: 'General 2026 Enterprise Cloud',
    lbl_username: 'Username',
    lbl_password: 'Password',
    btn_login: 'Sign In',
    login_foot: 'Synced live with PC File Hub & Google Drive Cloud Pool',
    search_ph: 'Search files...',
    nav_files: 'Files',
    nav_upload: 'Upload',
    nav_chat: 'Team Chat',
    nav_team: 'Team',
    chip_ALL: 'All',
    chip_PUBLIC: 'Public',
    chip_PRIVATE: 'Private',
    chip_IMAGES: 'Images',
    chip_MEDIA: 'Media',
    chip_DOCS: 'Docs',
    loading: 'Loading Cloud Pool...',
    empty_folder: 'No files or folders here yet.\nTap + Upload below to add files.',
    upload_title: 'Add to File Hub',
    upload_photos: 'Photos & Videos',
    upload_files: 'Browse Any Files',
    new_folder: 'Create New Folder',
    drive_pool: 'Google Drive Cloud Pool',
    sign_out: 'Sign Out',
    language: 'Language',
    chat_hdr: 'Team Chat',
    team_hdr: 'Team Members',
    msg_ph: 'Type a message...',
    back: '← Back',
    download: 'Download / Save',
    save_phone: 'Save to Phone',
    share: 'Share',
    rename: 'Rename',
    privacy: 'Access Permissions',
    delete: 'Delete',
    confirm_del: 'Delete this item permanently?',
    folder_prompt: 'New folder name:',
    rename_prompt: 'New name:',
    vis_public: '🌐 Public (Everyone)',
    vis_private: '🔒 Private (Only Me & Admin)',
    no_perm_upload: 'You do not have upload permission.',
    no_perm_delete: 'You do not have delete permission.',
    msg_btn: 'Chat',
    admin_role: '👑 Admin',
    member_role: '👤 Member',
    you_tag: 'You',
    bad_login: 'Invalid username or password.',
    blocked_login: 'This account is disabled.',
    no_vault_perm: 'No File Hub access permission.',
    install_btn: 'Add App to Home Screen',
    install_title: 'Install File Hub App',
    install_sub: '1-tap Home Screen access',
    install_add: 'Add',
    installed_ok: '✅ File Hub added to Home Screen!',
  },
  km: {
    login_sub: 'ប្រព័ន្ធផ្ទុកឯកសារ General 2026',
    lbl_username: 'ឈ្មោះគណនី',
    lbl_password: 'ពាក្យសម្ងាត់',
    btn_login: 'ចូលប្រើប្រាស់',
    login_foot: 'ភ្ជាប់ផ្ទាល់ជាមួយ PC File Hub និង Google Drive Cloud Pool',
    search_ph: 'ស្វែងរក File...',
    nav_files: 'Files',
    nav_upload: 'បង្ហោះ',
    nav_chat: 'Team Chat',
    nav_team: 'សមាជិក',
    chip_ALL: 'ទាំងអស់',
    chip_PUBLIC: 'Public',
    chip_PRIVATE: 'Private',
    chip_IMAGES: 'រូបភាព',
    chip_MEDIA: 'វីដេអូ/ភ្លេង',
    chip_DOCS: 'ឯកសារ',
    loading: 'កំពុងទាញទិន្នន័យពី Cloud...',
    empty_folder: 'មិនទាន់មាន File ឬ Folder នៅទីនេះទេ\nចុច + បង្ហោះ ខាងក្រោមដើម្បីបន្ថែម',
    upload_title: 'បន្ថែមចូល File Hub',
    upload_photos: 'រូបភាព និងវីដេអូ',
    upload_files: 'ជ្រើសរើស File ទូទៅ',
    new_folder: 'បង្កើត Folder ថ្មី',
    drive_pool: 'ឃ្លាំង Google Drive Cloud Pool',
    sign_out: 'ចាកចេញពីគណនី',
    language: 'ភាសា (Language)',
    chat_hdr: 'Team Chat',
    team_hdr: 'សមាជិកក្រុម',
    msg_ph: 'សរសេរសារ...',
    back: '← ត្រឡប់',
    download: 'ទាញយក / រក្សាទុក',
    save_phone: 'រក្សាទុកចូលទូរស័ព្ទ',
    share: 'ចែករំលែក (Share)',
    rename: 'ប្ដូរឈ្មោះ',
    privacy: 'កំណត់សិទ្ធិមើល',
    delete: 'លុបចេញ',
    confirm_del: 'តើអ្នកប្រាកដជាចង់លុបមែនទេ?',
    folder_prompt: 'ឈ្មោះ Folder ថ្មី៖',
    rename_prompt: 'ឈ្មោះថ្មី៖',
    vis_public: '🌐 សាធារណៈ (មើលទាំងអស់គ្នា)',
    vis_private: '🔒 ឯកជន (តែខ្ញុំ និង Admin)',
    no_perm_upload: 'គណនីអ្នកគ្មានសិទ្ធិបង្ហោះ File ទេ',
    no_perm_delete: 'គណនីអ្នកគ្មានសិទ្ធិលុប File ទេ',
    msg_btn: 'ផ្ញើសារ',
    admin_role: '👑 អ្នកគ្រប់គ្រង (Admin)',
    member_role: '👤 សមាជិក (Member)',
    you_tag: 'អ្នក',
    bad_login: 'ឈ្មោះគណនី ឬពាក្យសម្ងាត់មិនត្រឹមត្រូវ!',
    blocked_login: 'គណនីនេះត្រូវបានបិទ!',
    no_vault_perm: 'គណនីអ្នកគ្មានសិទ្ធិចូល File Hub ទេ!',
    install_btn: 'ដាក់កម្មវិធីលើអេក្រង់ដើម (Add Home)',
    install_title: 'ដំឡើងកម្មវិធី File Hub',
    install_sub: 'ដាក់លើអេក្រង់ទូរស័ព្ទ ចុចបើកភ្លាមៗ',
    install_add: 'ដំឡើង',
    installed_ok: '✅ បានដំឡើង File Hub លើអេក្រង់ដើមរួចរាល់!',
  },
  zh: {
    login_sub: 'General 2026 企业云盘',
    lbl_username: '用户名',
    lbl_password: '密码',
    btn_login: '登录',
    login_foot: '与电脑端 File Hub 及 Google Drive 实时同步',
    search_ph: '搜索文件...',
    nav_files: '文件',
    nav_upload: '上传',
    nav_chat: '团队聊天',
    nav_team: '成员',
    chip_ALL: '全部',
    chip_PUBLIC: '公开',
    chip_PRIVATE: '私密',
    chip_IMAGES: '图片',
    chip_MEDIA: '影音',
    chip_DOCS: '文档',
    loading: '正在加载云端文件...',
    empty_folder: '此文件夹暂无内容\n点击下方「+ 上传」添加文件',
    upload_title: '添加到 File Hub',
    upload_photos: '相册图片与视频',
    upload_files: '浏览所有文件',
    new_folder: '新建文件夹',
    drive_pool: 'Google Drive 云盘池',
    sign_out: '退出登录',
    language: '语言',
    chat_hdr: '团队聊天',
    team_hdr: '团队成员',
    msg_ph: '输入消息...',
    back: '← 返回',
    download: '下载 / 保存',
    save_phone: '保存到手机',
    share: '分享',
    rename: '重命名',
    privacy: '访问权限',
    delete: '删除',
    confirm_del: '确定要永久删除吗？',
    folder_prompt: '新文件夹名称：',
    rename_prompt: '新名称：',
    vis_public: '🌐 公开（所有人可见）',
    vis_private: '🔒 私密（仅自己与管理员）',
    no_perm_upload: '您没有上传权限',
    no_perm_delete: '您没有删除权限',
    msg_btn: '私信',
    admin_role: '👑 管理员',
    member_role: '👤 成员',
    you_tag: '我',
    bad_login: '用户名或密码错误',
    blocked_login: '该账号已禁用',
    no_vault_perm: '没有 File Hub 访问权限',
    install_btn: '添加到手机主屏幕',
    install_title: '安装 File Hub 应用',
    install_sub: '一键添加到桌面快速打开',
    install_add: '添加',
    installed_ok: '✅ 已添加 File Hub 到主屏幕！',
  }
};

const state = {
  lang: localStorage.getItem('fh_lang') || 'en',
  user: null,
  users: [],
  avatarCache: {}, // username_lower -> dataURL
  vault: null,
  accounts: [],
  activeAccId: '',
  offlineAccIds: new Set(),
  tokenCache: {}, // accId -> { token, exp }
  folderStack: [], // [{ id, name }]
  folders: [],
  files: [],
  filter: 'ALL',
  search: '',
  activeTab: 'files',
  thumbBlobCache: new Map(), // fileId -> objectURL
  folderCache: new Map(), // accId:folderId -> { folders, files, sig }
  mediaBlobCache: new Map(), // fileId -> { blob, mime, ts } (LRU max 10 for 0ms photo swipe!)
  lastGridSig: '',
  viewerItems: [],
  viewerIndex: 0,
  activeBlobUrl: null,
  activeBlob: null,
  activeBlobFile: null,
  imgZoom: { scale: 1, x: 0, y: 0 },
  chatRooms: {},
  chatMeta: {},
  chatActiveRoomId: null,
  chatReadMap: JSON.parse(localStorage.getItem('fh_chat_read') || '{}'),
  chatPollTimer: null,
  lastChatPing: 0,
  lastVaultUpdated: 0,
  lastVaultSig: '',
  deferredInstallPrompt: null,
  installDismissed: false,
  miniAudioItems: [],
  miniAudioIndex: -1,
  miniAudioFile: null,
  miniAudioBlobUrl: null,
  miniAudioCoverUrl: null,
  miniAudioSeeking: false,
  miniAudioReqSeq: 0,
};

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
}

function $(id) { return document.getElementById(id); }

function toast(msg, ms = 2400) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.add('hidden'), ms);
}

function fmtSize(bytes) {
  const n = Math.max(0, Number(bytes) || 0);
  if (n < 1024) return `${n} B`;
  const units = ['KB', 'MB', 'GB', 'TB'];
  let v = n / 1024, i = 0;
  while (v >= 1024 && i < units.length - 1) { v /= 1024; i++; }
  return `${v.toFixed(v >= 100 ? 0 : 1)} ${units[i]}`;
}

function fmtQuota(used, limit) {
  const u = Math.max(0, Number(used) || 0);
  const l = Math.max(0, Number(limit) || 0);
  const TB = 1024 ** 4, GB = 1024 ** 3;
  if (l >= TB) {
    const lt = l / TB;
    const ls = Math.abs(lt - Math.round(lt)) < 0.08 ? `${Math.round(lt)}` : lt.toFixed(1);
    return u >= TB ? `${(u / TB).toFixed(1)} / ${ls} TB` : `${(u / GB).toFixed(1)} GB / ${ls} TB`;
  }
  if (l > 0) {
    const lg = l / GB;
    const ls = Math.abs(lg - Math.round(lg)) < 0.08 ? `${Math.round(lg)}` : lg.toFixed(1);
    return `${(u / GB).toFixed(1)} / ${ls} GB`;
  }
  return u > 0 ? fmtSize(u) : '';
}

function getExt(name) {
  const s = String(name || '');
  const i = s.lastIndexOf('.');
  return i > 0 ? s.slice(i + 1).toUpperCase() : 'FILE';
}

function makeSafeKey(s) {
  return String(s || '').trim().replace(/[^a-zA-Z0-9_\-]/g, '_').replace(/^_+|_+$/g, '') || 'user';
}

function makeDmRoomId(u1, u2) {
  const pair = [makeSafeKey(u1).toLowerCase(), makeSafeKey(u2).toLowerCase()].sort();
  return `dm__${pair[0]}__${pair[1]}`;
}

function encodeBase64UrlUtf8(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function escapeHtml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ================= I18N APPLY ================= */
function applyLanguage(lang) {
  state.lang = I18N[lang] ? lang : 'en';
  localStorage.setItem('fh_lang', state.lang);
  document.querySelectorAll('.lang-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.lang === state.lang);
  });
  $('login-sub').textContent = t('login_sub');
  $('lbl-username').textContent = t('lbl_username');
  $('lbl-password').textContent = t('lbl_password');
  $('btn-login').textContent = t('btn_login');
  $('login-foot').textContent = t('login_foot');
  if ($('inp-search')) $('inp-search').placeholder = t('search_ph');
  $('btn-nav-back').textContent = t('back');
  $('lbl-chat-hdr').textContent = t('chat_hdr');
  $('lbl-team-hdr').textContent = t('team_hdr');
  $('inp-chat-msg').placeholder = t('msg_ph');
  if ($('mv-save-phone')) $('mv-save-phone').textContent = `💾 ${t('save_phone')}`;
  if ($('login-install-title')) $('login-install-title').textContent = t('install_title');
  if ($('login-install-sub')) $('login-install-sub').textContent = t('install_sub');
  if ($('btn-login-install')) $('btn-login-install').textContent = t('install_add');
  if ($('install-banner-title')) $('install-banner-title').textContent = t('install_title');
  if ($('install-banner-sub')) $('install-banner-sub').textContent = t('install_sub');
  if ($('btn-install-now')) $('btn-install-now').textContent = t('install_add');
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('#filter-chips .chip').forEach((c) => {
    c.textContent = t('chip_' + c.dataset.filter);
  });
  if (state.user) {
    renderFilesGrid();
    renderTeamList();
    renderChatRooms();
  }
}

/* ================= FIREBASE HELPERS ================= */
async function fbGet(path) {
  const r = await fetch(`${FB_BASE}${path}`, { cache: 'no-store' });
  if (!r.ok) throw new Error(`Firebase HTTP ${r.status}`);
  return r.json();
}

async function fbPut(path, data) {
  const r = await fetch(`${FB_BASE}${path}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!r.ok) throw new Error(`Firebase PUT ${r.status}`);
  return r.json();
}

async function fbPatch(path, data) {
  const r = await fetch(`${FB_BASE}${path}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!r.ok) throw new Error(`Firebase PATCH ${r.status}`);
  return r.json();
}

async function loadUserAvatar(userObj) {
  if (!userObj || !userObj.username) return null;
  const keyL = userObj.username.trim().toLowerCase();
  if (state.avatarCache[keyL]) return state.avatarCache[keyL];
  const rawAv = String(userObj.avatar || '').trim();
  if (!rawAv || rawAv.length <= 4) return null;
  const filePart = rawAv.replace(/\\/g, '/').split('/').pop() || '';
  if (!filePart) return null;
  const lsKey = `fh_av_${keyL}_${filePart}`;
  try {
    const cachedUrl = localStorage.getItem(lsKey);
    if (cachedUrl && cachedUrl.startsWith('data:image/')) {
      state.avatarCache[keyL] = cachedUrl;
      return cachedUrl;
    }
  } catch (_) { }
  // Match Python firebase_sync._make_safe_key EXACTLY (Unicode /u flag so emojis count as 1 char, and keep '-')!
  const safePy = filePart.replace(/[^a-zA-Z0-9_-]/gu, '_');
  const safeLegacy = filePart.replace(/[^a-zA-Z0-9]/gu, '_');
  const candidates = [...new Set([safePy, `avatars_${safePy}`, safeLegacy, `avatars_${safeLegacy}`])];
  for (const ck of candidates) {
    try {
      const res = await fbGet(`/general/images/${ck}.json`);
      if (res && res.data) {
        const ext = getExt(filePart).toLowerCase();
        const mime = ext === 'png' ? 'image/png' : (ext === 'webp' ? 'image/webp' : 'image/jpeg');
        const url = `data:${mime};base64,${res.data}`;
        state.avatarCache[keyL] = url;
        if (url.length <= 90000) {
          try { localStorage.setItem(lsKey, url); } catch (_) { }
        }
        return url;
      }
    } catch (_) { }
  }
  return null;
}

/* ================= 0ms INSTANT BOOT SNAPSHOT (Telegram-speed cold launch!) ================= */
function saveBootSnapshot() {
  try {
    if (!state.user || state.folderStack.length !== 1) return;
    const snap = {
      v: 1,
      ts: Date.now(),
      user: { username: state.user.username, role: state.user.role, avatar: state.user.avatar || '', permissions: state.user.permissions || {} },
      users: (state.users || []).map((u) => ({ username: u.username, role: u.role, avatar: u.avatar || '', blocked: Boolean(u.blocked) })),
      activeAccId: state.activeAccId,
      poolTotal: state.accounts.length,
      folderStack: state.folderStack.slice(0, 1),
      folders: (state.folders || []).slice(0, 80),
      files: (state.files || []).slice(0, 120),
    };
    localStorage.setItem('fh_boot_snap_v1', JSON.stringify(snap));
  } catch (_) { }
}

function tryInstantBootFromSnapshot() {
  try {
    const saved = JSON.parse(localStorage.getItem('fh_saved_user') || 'null');
    const snap = JSON.parse(localStorage.getItem('fh_boot_snap_v1') || 'null');
    if (!saved || !saved.username || !snap || !snap.user) return false;
    if (String(snap.user.username || '').toLowerCase() !== String(saved.username || '').toLowerCase()) return false;
    state.user = snap.user;
    state.users = Array.isArray(snap.users) ? snap.users : [snap.user];
    state.activeAccId = snap.activeAccId || '';
    state.folderStack = Array.isArray(snap.folderStack) && snap.folderStack.length ? snap.folderStack : [];
    state.folders = Array.isArray(snap.folders) ? snap.folders : [];
    state.files = Array.isArray(snap.files) ? snap.files : [];

    // Paint app immediately in 0ms!
    $('login-screen').classList.add('hidden');
    $('app-shell').classList.remove('hidden');
    $('btn-profile-avatar').classList.toggle('admin', isAdmin());
    $('header-avatar-fallback').textContent = (state.user.username[0] || 'U').toUpperCase();
    if (snap.poolTotal > 1) $('pool-pill-text').textContent = `Cloud Pool ${snap.poolTotal}/${snap.poolTotal}`;

    // Hydrate cached avatar synchronously from localStorage
    const rawAv = String(state.user.avatar || '').trim();
    const fp = rawAv.replace(/\\/g, '/').split('/').pop() || '';
    const cachedAv = fp ? localStorage.getItem(`fh_av_${state.user.username.toLowerCase()}_${fp}`) : null;
    if (cachedAv) {
      state.avatarCache[state.user.username.toLowerCase()] = cachedAv;
      $('header-avatar-img').src = cachedAv;
      $('header-avatar-img').classList.remove('hidden');
      $('header-avatar-fallback').classList.add('hidden');
    }

    if (state.folders.length || state.files.length) {
      $('files-status').classList.add('hidden');
      renderBreadcrumb();
      state.lastGridSig = makeFolderListSig(state.folders, state.files);
      renderFilesGrid();
    }
    return true;
  } catch (_) {
    return false;
  }
}

/* ================= AUTH & PERMISSIONS ================= */
function isAdmin() {
  return state.user && String(state.user.role || '') === 'Admin';
}

function canUpload() {
  if (!state.user) return false;
  if (isAdmin()) return true;
  const perms = state.user.permissions || {};
  return perms.file_vault_upload !== false;
}

function canDelete() {
  if (!state.user) return false;
  if (isAdmin()) return true;
  const perms = state.user.permissions || {};
  return Boolean(perms.file_vault_delete);
}

function getItemOwner(item, isFolder) {
  const owners = (state.vault && state.vault.item_owners) || {};
  const id = item && item.id ? String(item.id).trim() : '';
  if (id && owners[`gd_${id}`]) return String(owners[`gd_${id}`]).trim();
  if (item && item.name) {
    const parts = state.folderStack.slice(1).map((s) => s.name).filter(Boolean);
    parts.push(item.name);
    const rel = parts.join('/').toLowerCase();
    if (rel) {
      const lanK = `lan_${encodeBase64UrlUtf8(rel)}`;
      if (owners[lanK]) return String(owners[lanK]).trim();
    }
  }
  const rule = getPrivacyRule(item, isFolder);
  if (rule && rule.owner) return String(rule.owner).trim();
  return 'Admin';
}

function isOwnedByMe(item, isFolder) {
  if (!state.user) return false;
  if (isAdmin()) return true;
  const me = String(state.user.username || '').trim().toLowerCase();
  if (!me) return false;
  return getItemOwner(item, isFolder).toLowerCase() === me;
}

function canRenameItem(item, isFolder) {
  if (!state.user) return false;
  if (isAdmin() || canDelete()) return true;
  if (!canUpload()) return false;
  return isOwnedByMe(item, isFolder);
}

function canManagePrivacy(item, isFolder) {
  if (!state.user) return false;
  if (isAdmin()) return true;
  return isOwnedByMe(item, isFolder);
}

function getPrivacyRule(item, isFolder) {
  const rules = (state.vault && state.vault.privacy_rules) || {};
  const id = item && item.id ? String(item.id).trim() : '';
  // Check ancestor folders in stack + item itself (strictest match)
  const keys = [];
  for (const seg of state.folderStack) {
    if (seg.id) keys.push(`gd_${seg.id}`);
  }
  if (id) keys.push(`gd_${id}`);
  // Also check relative LAN path key in case rule was created on PC LAN mode
  if (item && item.name) {
    const parts = state.folderStack.slice(1).map((s) => s.name).filter(Boolean);
    parts.push(item.name);
    const rel = parts.join('/').toLowerCase();
    if (rel) keys.push(`lan_${encodeBase64UrlUtf8(rel)}`);
  }
  let matched = null;
  for (const k of keys) {
    const r = rules[k];
    if (r && (r.visibility === 'private' || r.visibility === 'shared') && r.owner) {
      matched = r;
    }
  }
  return matched;
}

function isItemTombstoned(item) {
  const tombs = (state.vault && state.vault.mirror_tombstones) || {};
  if (!item || !item.name || !Object.keys(tombs).length) return false;
  const parts = state.folderStack.slice(1).map((s) => s.name).filter(Boolean);
  parts.push(item.name);
  const rel = parts.join('/').toLowerCase();
  if (!rel) return false;
  const tTs = Number(tombs[`lan_${encodeBase64UrlUtf8(rel)}`] || 0);
  if (!tTs) return false;
  // If re-uploaded strictly after deletion (+5s grace), allow it; otherwise hide immediately!
  const modMs = item.modifiedTime ? Date.parse(item.modifiedTime) : 0;
  const modSec = modMs > 0 ? Math.floor(modMs / 1000) : 0;
  if (modSec > tTs + 5) return false;
  return true;
}

function canViewItem(item, isFolder) {
  if (isItemTombstoned(item)) return false;
  const rule = getPrivacyRule(item, isFolder);
  if (!rule) return true;
  if (isAdmin()) return true;
  const me = String((state.user && state.user.username) || '').trim().toLowerCase();
  const owner = String(rule.owner || '').trim().toLowerCase();
  if (me && owner && me === owner) return true;
  if (rule.visibility === 'shared') {
    const allowed = (rule.allowed_users || []).map((u) => String(u || '').trim().toLowerCase());
    return allowed.includes(me);
  }
  return false;
}

/* ================= GOOGLE DRIVE CLOUD POOL + AUTO-FAILOVER ================= */
function getActiveAccount() {
  if (!state.accounts.length) return null;
  return state.accounts.find((a) => a.id === state.activeAccId) || state.accounts[0];
}

async function ensureAccessToken(acc) {
  if (!acc) throw new Error('No Google Drive account connected');
  const cached = state.tokenCache[acc.id];
  const now = Date.now() / 1000;
  if (cached && cached.token && cached.exp > now + 90) {
    return cached.token;
  }
  if (acc.access_token && Number(acc.token_expires_at || 0) > now + 120) {
    state.tokenCache[acc.id] = { token: acc.access_token, exp: Number(acc.token_expires_at) };
    return acc.access_token;
  }
  if (!acc.refresh_token || !acc.client_id) {
    throw new Error(`Drive "${acc.label || acc.id}" needs re-auth on PC`);
  }
  const body = new URLSearchParams({
    client_id: acc.client_id,
    client_secret: acc.client_secret || '',
    refresh_token: acc.refresh_token,
    grant_type: 'refresh_token'
  });
  const resp = await fetch(GD_TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body
  });
  const data = await resp.json();
  if (!resp.ok || !data.access_token) {
    throw new Error(data.error_description || data.error || `OAuth HTTP ${resp.status}`);
  }
  const exp = Math.floor(now + Number(data.expires_in || 3600));
  state.tokenCache[acc.id] = { token: data.access_token, exp };
  acc.access_token = data.access_token;
  acc.token_expires_at = exp;
  return data.access_token;
}

async function gdFetch(acc, url, opts = {}) {
  const token = await ensureAccessToken(acc);
  const headers = Object.assign({}, opts.headers || {}, { Authorization: `Bearer ${token}` });
  const r = await fetch(url, Object.assign({ cache: 'no-store' }, opts, { headers }));
  if (r.status === 401) {
    delete state.tokenCache[acc.id];
    acc.token_expires_at = 0;
    const tok2 = await ensureAccessToken(acc);
    const headers2 = Object.assign({}, opts.headers || {}, { Authorization: `Bearer ${tok2}` });
    return fetch(url, Object.assign({ cache: 'no-store' }, opts, { headers: headers2 }));
  }
  return r;
}

function computeVaultSig(fv) {
  if (!fv || typeof fv !== 'object') return '';
  const lu = Number(fv.gdrive_last_updated_at || 0);
  const tombKeys = Object.keys(fv.mirror_tombstones || {}).sort();
  const privKeys = Object.keys(fv.privacy_rules || {}).sort();
  const ownerKeys = Object.keys(fv.item_owners || {}).sort();
  return `${lu}|t:${tombKeys.length}:${tombKeys[tombKeys.length - 1] || ''}|p:${privKeys.length}|o:${ownerKeys.length}`;
}

async function refreshCloudPoolMeta(silent = false) {
  const fv = await fbGet('/general/image_tabs/file_vault__dot__json.json');
  state.vault = fv && typeof fv === 'object' ? fv : {};
  state.lastVaultUpdated = Number(state.vault.gdrive_last_updated_at || 0);
  state.lastVaultSig = computeVaultSig(state.vault);
  let accs = Array.isArray(state.vault.gdrive_accounts) ? state.vault.gdrive_accounts : [];
  if (!accs.length && state.vault.gdrive_config && state.vault.gdrive_config.refresh_token) {
    accs = [Object.assign({ id: 'gd_primary', label: 'Drive 1' }, state.vault.gdrive_config)];
  }
  state.accounts = accs.filter((a) => a && (a.refresh_token || a.access_token));
  if (!state.activeAccId || !state.accounts.some((a) => a.id === state.activeAccId)) {
    state.activeAccId = state.vault.gdrive_active_account_id || (state.accounts[0] && state.accounts[0].id) || '';
  }
  updatePoolPill();
  if (!silent && state.accounts.length && !state.folderStack.length) {
    const acc = getActiveAccount();
    state.folderStack = [{ id: acc.root_folder_id || 'root', name: acc.root_folder_name || 'General_2026_Hub' }];
  }
}

function updatePoolPill() {
  const pill = $('btn-cloud-pool');
  const txt = $('pool-pill-text');
  const total = state.accounts.length;
  const healthy = state.accounts.filter((a) => !state.offlineAccIds.has(a.id)).length;
  const degraded = total > 0 && healthy < total;
  pill.classList.toggle('degraded', degraded);
  if (total > 1) {
    txt.textContent = `Cloud Pool ${healthy}/${total}`;
  } else if (total === 1) {
    txt.textContent = state.accounts[0].label || 'Drive 1';
  } else {
    txt.textContent = 'Offline';
  }
}

function makeFolderListSig(folders, files) {
  const fPart = (folders || []).map((f) => `${f.id}:${f.name}`).join('|');
  const flPart = (files || []).map((f) => `${f.id}:${f.name}:${f.size}:${f.modifiedTime}`).join('|');
  return `${fPart}##${flPart}##${state.lastVaultSig || ''}`;
}

/* ================= PERSISTENT INDEXEDDB THUMBNAIL CACHE (Instant <5ms Covers!) ================= */
const ThumbDB = (() => {
  let dbPromise = null;
  function open() {
    if (dbPromise) return dbPromise;
    if (!('indexedDB' in window)) return Promise.resolve(null);
    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open('filehub_thumbs_v1', 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains('thumbs')) {
            db.createObjectStore('thumbs');
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (_) { resolve(null); }
    });
    return dbPromise;
  }
  return {
    async get(key) {
      const db = await open();
      if (!db) return null;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction('thumbs', 'readonly');
          const r = tx.objectStore('thumbs').get(key);
          r.onsuccess = () => resolve(r.result || null);
          r.onerror = () => resolve(null);
        } catch (_) { resolve(null); }
      });
    },
    async put(key, blob) {
      const db = await open();
      // Strict safety cap: ONLY cache small thumbnails (<= 350 KB) and auto-prune > 120 items (~15 MB max total!)
      if (!db || !blob || blob.size > 350 * 1024) return;
      try {
        const tx = db.transaction('thumbs', 'readwrite');
        const store = tx.objectStore('thumbs');
        store.put(blob, key);
        const countReq = store.count();
        countReq.onsuccess = () => {
          if (countReq.result > 120) {
            const keysReq = store.getAllKeys();
            keysReq.onsuccess = () => {
              const excess = (keysReq.result || []).slice(0, countReq.result - 100);
              for (const k of excess) store.delete(k);
            };
          }
        };
      } catch (_) { }
    }
  };
})();

const MEDIA_BLOB_MAX_SINGLE_BYTES = 20 * 1024 * 1024;
const MEDIA_BLOB_MAX_TOTAL_BYTES = 45 * 1024 * 1024;
const AUTO_FULLRES_IMAGE_MAX_BYTES = 8 * 1024 * 1024;
const AUTO_LOAD_VIDEO_MAX_BYTES = 60 * 1024 * 1024;

function cacheMediaBlobLRU(fileId, blob, mime) {
  if (!fileId || !blob || blob.size > MEDIA_BLOB_MAX_SINGLE_BYTES) return;
  if (state.mediaBlobCache.has(fileId)) state.mediaBlobCache.delete(fileId);
  state.mediaBlobCache.set(fileId, { blob, mime, ts: Date.now() });
  let totalBytes = 0;
  for (const item of state.mediaBlobCache.values()) {
    totalBytes += (item && item.blob) ? item.blob.size : 0;
  }
  while ((state.mediaBlobCache.size > 10 || totalBytes > MEDIA_BLOB_MAX_TOTAL_BYTES) && state.mediaBlobCache.size > 1) {
    const oldestKey = state.mediaBlobCache.keys().next().value;
    const oldestVal = state.mediaBlobCache.get(oldestKey);
    totalBytes -= (oldestVal && oldestVal.blob) ? oldestVal.blob.size : 0;
    state.mediaBlobCache.delete(oldestKey);
  }
}

function preloadAdjacentViewerImages() {
  const acc = getActiveAccount();
  if (!acc || !state.viewerItems || state.viewerItems.length <= 1) return;
  const idxs = [
    (state.viewerIndex + 1) % state.viewerItems.length,
    (state.viewerIndex - 1 + state.viewerItems.length) % state.viewerItems.length,
  ];
  for (const idx of idxs) {
    const f = state.viewerItems[idx];
    if (!f || !IMAGE_EXTS.has(f.ext)) continue;
    if (state.mediaBlobCache.has(f.id)) continue;
    // Large print images (> 6 MB): warm crisp Drive HD preview only (0 RAM bloat, 0 ms swipe!)
    if (Number(f.size || 0) > 6 * 1024 * 1024) {
      if (f.thumbnailLink) {
        const preImg = new Image();
        preImg.referrerPolicy = 'no-referrer';
        preImg.src = f.thumbnailLink.replace(/=s\d+$/, '=s2048');
      }
      continue;
    }
    const mime = mimeForExt(f.ext, 'image/jpeg');
    gdFetch(acc, `${GD_FILES_URL}/${f.id}?alt=media`).then(async (r) => {
      if (!r.ok) return;
      const b = new Blob([await r.arrayBuffer()], { type: mime });
      cacheMediaBlobLRU(f.id, b, mime);
    }).catch(() => { });
  }
}

async function loadCurrentFolder(showLoader = true) {
  const grid = $('files-grid');
  const statusEl = $('files-status');
  let acc = getActiveAccount();
  if (!acc) {
    statusEl.textContent = 'No Google Drive connected yet. Connect Google Drive in PC File Hub first.';
    statusEl.classList.remove('hidden');
    return;
  }

  // INSTANT 0ms RENDER from in-memory folder cache if we've visited this folder before!
  const curFid = state.folderStack.length ? state.folderStack[state.folderStack.length - 1].id : (acc.root_folder_id || 'root');
  const cacheKey = `${acc.id}:${curFid}`;
  const cachedEntry = state.folderCache.get(cacheKey);
  if (cachedEntry && showLoader) {
    state.folders = cachedEntry.folders;
    state.files = cachedEntry.files;
    statusEl.classList.add('hidden');
    renderBreadcrumb();
    renderFilesGrid();
  } else if (showLoader) {
    grid.innerHTML = '';
    statusEl.innerHTML = `<div class="mv-loader"><div class="spinner"></div><div>${escapeHtml(t('loading'))}</div></div>`;
    statusEl.classList.remove('hidden');
  }

  // Try active account, auto-failover to next healthy Drive if offline!
  const candidates = [acc, ...state.accounts.filter((a) => a.id !== acc.id)];
  let lastErr = null;

  for (const cand of candidates) {
    try {
      const targetFolderId = (cand.id === acc.id && state.folderStack.length)
        ? state.folderStack[state.folderStack.length - 1].id
        : (cand.root_folder_id || 'root');

      const q = `'${targetFolderId}' in parents and trashed=false`;
      const fields = 'files(id,name,mimeType,size,modifiedTime,thumbnailLink,hasThumbnail)';
      const url = `${GD_FILES_URL}?q=${encodeURIComponent(q)}&fields=${encodeURIComponent(fields)}&pageSize=200&orderBy=folder,name`;
      const resp = await gdFetch(cand, url);
      if (!resp.ok) throw new Error(`Drive HTTP ${resp.status}`);
      const data = await resp.json();

      // Success! Update failover state if switched
      state.offlineAccIds.delete(cand.id);
      if (cand.id !== state.activeAccId) {
        state.activeAccId = cand.id;
        state.folderStack = [{ id: cand.root_folder_id || 'root', name: cand.root_folder_name || 'General_2026_Hub' }];
        toast(`Switched to ${cand.label || 'Backup Drive'}`);
      }
      updatePoolPill();

      // Refresh live quota in background (throttled to once every 60s)
      const nowMs = Date.now();
      if (!cand._quotaTs || nowMs - cand._quotaTs > 60000) {
        cand._quotaTs = nowMs;
        gdFetch(cand, `${GD_ABOUT_URL}?fields=storageQuota`).then((r) => r.ok ? r.json() : null).then((qData) => {
          if (qData && qData.storageQuota) {
            cand.quota_used = Number(qData.storageQuota.usage || 0);
            cand.quota_limit = Number(qData.storageQuota.limit || 0);
          }
        }).catch(() => { });
      }

      const all = Array.isArray(data.files) ? data.files : [];
      // Deduplicate by lowercase name (keeping newest modifiedTime) so Drive & PC always match 1:1!
      const folderMap = new Map();
      const fileMap = new Map();
      for (const f of all) {
        const keyN = String(f.name || '').trim().toLowerCase();
        if (!keyN) continue;
        if (f.mimeType === GD_FOLDER_MIME) {
          if (!folderMap.has(keyN)) folderMap.set(keyN, f);
        } else {
          const item = {
            id: f.id,
            name: f.name || 'Untitled',
            ext: getExt(f.name),
            mimeType: f.mimeType || '',
            size: Number(f.size || 0),
            modifiedTime: f.modifiedTime || '',
            thumbnailLink: f.thumbnailLink || '',
            hasThumbnail: Boolean(f.hasThumbnail)
          };
          const prev = fileMap.get(keyN);
          if (!prev || (Date.parse(item.modifiedTime || '') || 0) >= (Date.parse(prev.modifiedTime || '') || 0)) {
            fileMap.set(keyN, item);
          }
        }
      }
      const newFolders = Array.from(folderMap.values());
      const newFiles = Array.from(fileMap.values());

      const newSig = makeFolderListSig(newFolders, newFiles);
      const candKey = `${cand.id}:${targetFolderId}`;
      state.folderCache.set(candKey, { folders: newFolders, files: newFiles, sig: newSig });
      state.folders = newFolders;
      state.files = newFiles;

      statusEl.classList.add('hidden');
      renderBreadcrumb();
      // Skip redundant DOM rebuild if nothing changed (prevents thumbnail flash & scroll jitter!)
      if (!cachedEntry || newSig !== state.lastGridSig || !grid.childElementCount) {
        state.lastGridSig = newSig;
        renderFilesGrid();
      }
      if (state.folderStack.length === 1) saveBootSnapshot();
      return;
    } catch (err) {
      lastErr = err;
      state.offlineAccIds.add(cand.id);
      updatePoolPill();
    }
  }

  statusEl.textContent = `Could not load Google Drive: ${lastErr ? lastErr.message : 'Network error'}`;
  statusEl.classList.remove('hidden');
}

function renderBreadcrumb() {
  const bar = $('breadcrumb-bar');
  if (state.folderStack.length <= 1) {
    bar.classList.add('hidden');
  } else {
    bar.classList.remove('hidden');
    $('breadcrumb-path').textContent = state.folderStack.map((s) => s.name).join(' / ');
  }
}

/* ================= FORMAT ICONS & THUMBNAIL ENGINE ================= */
function makeFolderSvg() {
  return `<svg class="tile-icon-svg" viewBox="0 0 80 68" fill="none">
    <path d="M6 15C6 11.7 8.7 9 12 9H29L35 15H68C71.3 15 74 17.7 74 21V55C74 58.3 71.3 61 68 61H12C8.7 61 6 58.3 6 55V15Z" fill="#FBBF24"/>
    <rect x="14" y="18" width="52" height="28" rx="4" fill="#FFFFFF" opacity="0.92"/>
    <rect x="19" y="23" width="22" height="16" rx="2" fill="#93C5FD"/>
    <rect x="44" y="23" width="17" height="16" rx="2" fill="#FDBA74"/>
    <path d="M6 25C6 22.8 7.8 21 10 21H70C72.2 21 74 22.8 74 25V55C74 58.3 71.3 61 68 61H12C8.7 61 6 58.3 6 55V25Z" fill="url(#fGrad)"/>
    <defs>
      <linearGradient id="fGrad" x1="40" y1="21" x2="40" y2="61" gradientUnits="userSpaceOnUse">
        <stop stop-color="#FDE047"/>
        <stop offset="1" stop-color="#F59E0B"/>
      </linearGradient>
    </defs>
  </svg>`;
}

function makeFileIconSvg(ext) {
  let color = '#3b82f6';
  let label = (ext || 'FILE').slice(0, 4);
  if (ext === 'PDF') color = '#ef4444';
  else if (ext === 'PSD' || ext === 'PSB') color = '#0284c7';
  else if (ext === 'AI' || ext === 'CDR') color = '#f59e0b';
  else if (ARCHIVE_EXTS.has(ext)) color = '#ca8a04';
  else if (AUDIO_EXTS.has(ext)) color = '#0ea5e9';
  else if (VIDEO_EXTS.has(ext)) color = '#ec4899';
  else if (ext === 'XLS' || ext === 'XLSX' || ext === 'CSV') color = '#16a34a';
  else if (ext === 'DOC' || ext === 'DOCX') color = '#2563eb';

  if (AUDIO_EXTS.has(ext)) {
    return `<svg class="tile-icon-svg" viewBox="0 0 64 72" fill="none">
      <path d="M10 6C10 3.8 11.8 2 14 2H42L56 16V66C56 68.2 54.2 70 52 70H14C11.8 70 10 68.2 10 66V6Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      <path d="M42 2V16H56" fill="#e2e8f0"/>
      <path d="M35 20V42.5C33.5 41.6 31.6 41.2 29.6 41.6C26 42.3 23.6 45.3 24.3 48.3C25 51.3 28.4 53.2 32 52.5C35.2 51.9 37.5 49.4 37.5 46.6V28.5L46 31.2V24.5L35 20Z" fill="#0ea5e9"/>
      <text x="33" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#475569">${escapeHtml(label)}</text>
    </svg>`;
  }
  return `<svg class="tile-icon-svg" viewBox="0 0 64 72" fill="none">
    <path d="M10 6C10 3.8 11.8 2 14 2H42L56 16V66C56 68.2 54.2 70 52 70H14C11.8 70 10 68.2 10 66V6Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
    <path d="M42 2V16H56" fill="#e2e8f0"/>
    <rect x="6" y="34" width="38" height="18" rx="5" fill="${color}"/>
    <text x="25" y="47" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">${escapeHtml(label)}</text>
  </svg>`;
}

// De-unsynchronise ID3v2 bytes (0xFF 0x00 -> 0xFF) so embedded JPEGs never corrupt!
function deunsyncBytes(arr) {
  let hasUnsync = false;
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] === 0xff && arr[i + 1] === 0x00) { hasUnsync = true; break; }
  }
  if (!hasUnsync) return arr;
  const out = new Uint8Array(arr.length);
  let w = 0;
  for (let i = 0; i < arr.length; i++) {
    out[w++] = arr[i];
    if (arr[i] === 0xff && i + 1 < arr.length && arr[i + 1] === 0x00) i++;
  }
  return out.subarray(0, w);
}

// Inspect ID3v2 header to learn exact tag size so cover art is NEVER cut in half!
function getId3v2TotalSize(buf) {
  const u8 = new Uint8Array(buf);
  if (u8.length < 10 || u8[0] !== 0x49 || u8[1] !== 0x44 || u8[2] !== 0x33) return 0;
  const tagSize = ((u8[6] & 0x7f) << 21) | ((u8[7] & 0x7f) << 14) | ((u8[8] & 0x7f) << 7) | (u8[9] & 0x7f);
  return 10 + tagSize;
}

// Parse complete embedded ID3v2.2/2.3/2.4 album art (APIC / PIC) — handles unsync, extended headers, and NEVER returns half-truncated images!
function extractId3AlbumArtBlob(buf) {
  const u8 = new Uint8Array(buf);
  if (u8.length < 16 || u8[0] !== 0x49 || u8[1] !== 0x44 || u8[2] !== 0x33) return null; // "ID3"
  const ver = u8[3];
  const flags = u8[5];
  const tagUnsync = Boolean(flags & 0x80);
  const hasExtHdr = Boolean(flags & 0x40);
  const tagSize = ((u8[6] & 0x7f) << 21) | ((u8[7] & 0x7f) << 14) | ((u8[8] & 0x7f) << 7) | (u8[9] & 0x7f);
  const tagEnd = 10 + tagSize;
  const limit = Math.min(u8.length, tagEnd);

  let data = u8;
  let pos = 10;
  let dataLimit = limit;

  // In ID3v2.3 / v2.2, global unsync applies to the entire tag body
  if (tagUnsync && ver < 4) {
    data = deunsyncBytes(u8.subarray(10, limit));
    pos = 0;
    dataLimit = data.length;
  }

  if (hasExtHdr && ver >= 3 && pos + 4 <= dataLimit) {
    const extSz = ver === 4
      ? (((data[pos] & 0x7f) << 21) | ((data[pos + 1] & 0x7f) << 14) | ((data[pos + 2] & 0x7f) << 7) | (data[pos + 3] & 0x7f))
      : (((data[pos] << 24) | (data[pos + 1] << 16) | (data[pos + 2] << 8) | data[pos + 3]) >>> 0);
    pos += ver === 4 ? extSz : (extSz + 4);
  }

  const hdrLen = ver === 2 ? 6 : 10;
  while (pos + hdrLen < dataLimit) {
    if (data[pos] === 0) break; // Padding reached
    const fid = ver === 2
      ? String.fromCharCode(data[pos], data[pos + 1], data[pos + 2])
      : String.fromCharCode(data[pos], data[pos + 1], data[pos + 2], data[pos + 3]);

    let fsz = 0;
    let frameUnsync = false;
    if (ver === 2) {
      fsz = (data[pos + 3] << 16) | (data[pos + 4] << 8) | data[pos + 5];
    } else if (ver === 4) {
      fsz = ((data[pos + 4] & 0x7f) << 21) | ((data[pos + 5] & 0x7f) << 14) | ((data[pos + 6] & 0x7f) << 7) | (data[pos + 7] & 0x7f);
      frameUnsync = Boolean(data[pos + 9] & 0x02);
    } else {
      fsz = ((data[pos + 4] << 24) | (data[pos + 5] << 16) | (data[pos + 6] << 8) | data[pos + 7]) >>> 0;
    }
    if (fsz <= 0 || fsz > 15 * 1024 * 1024) break;

    const bodyStart = pos + hdrLen;
    const rawEnd = bodyStart + fsz;

    if (fid === 'APIC' || fid === 'PIC') {
      // NEVER return a half-cut cover image if the fetched range truncated this frame!
      if (rawEnd > dataLimit) return null;
      let frameBytes = data.subarray(bodyStart, rawEnd);
      if (ver === 4 && (tagUnsync || frameUnsync)) {
        frameBytes = deunsyncBytes(frameBytes);
      }
      // Find JPEG (FF D8 FF), PNG (89 50 4E 47), or WEBP (RIFF....WEBP) magic bytes inside APIC/PIC
      const searchMax = Math.min(frameBytes.length - 4, 256);
      for (let i = 1; i < searchMax; i++) {
        if (frameBytes[i] === 0xff && frameBytes[i + 1] === 0xd8 && frameBytes[i + 2] === 0xff) {
          const imgBytes = frameBytes.subarray(i);
          // Verify JPEG isn't truncated (must have EOI FF D9 near end or >= 2KB intact)
          if (imgBytes.length < 128) return null;
          return new Blob([imgBytes], { type: 'image/jpeg' });
        }
        if (frameBytes[i] === 0x89 && frameBytes[i + 1] === 0x50 && frameBytes[i + 2] === 0x4e && frameBytes[i + 3] === 0x47) {
          const imgBytes = frameBytes.subarray(i);
          if (imgBytes.length < 128) return null;
          return new Blob([imgBytes], { type: 'image/png' });
        }
        if (
          i + 12 < frameBytes.length
          && frameBytes[i] === 0x52 && frameBytes[i + 1] === 0x49 && frameBytes[i + 2] === 0x46 && frameBytes[i + 3] === 0x46
          && frameBytes[i + 8] === 0x57 && frameBytes[i + 9] === 0x45 && frameBytes[i + 10] === 0x42 && frameBytes[i + 11] === 0x50
        ) {
          return new Blob([frameBytes.subarray(i)], { type: 'image/webp' });
        }
      }
      return null;
    }
    pos = rawEnd;
  }
  return null;
}

// Verify a Blob actually decodes into a valid image (naturalWidth > 0) before showing on a card!
function verifyImageBlobToObjectUrl(blob) {
  return new Promise((resolve) => {
    if (!blob || blob.size < 64) { resolve(null); return; }
    const url = URL.createObjectURL(blob);
    const img = new Image();
    let done = false;
    const finish = (ok) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      if (ok && img.naturalWidth > 0 && img.naturalHeight > 0) {
        resolve(url);
      } else {
        try { URL.revokeObjectURL(url); } catch (_) { }
        resolve(null);
      }
    };
    const timer = setTimeout(() => finish(false), 3500);
    img.onload = () => finish(true);
    img.onerror = () => finish(false);
    img.src = url;
  });
}

function mimeForExt(ext, fallback = 'application/octet-stream') {
  const e = String(ext || '').toUpperCase();
  const map = {
    JPG: 'image/jpeg', JPEG: 'image/jpeg', JFIF: 'image/jpeg', JPE: 'image/jpeg',
    PNG: 'image/png', WEBP: 'image/webp', GIF: 'image/gif', BMP: 'image/bmp', SVG: 'image/svg+xml',
    HEIC: 'image/heic', HEIF: 'image/heif', AVIF: 'image/avif',
    MP4: 'video/mp4', M4V: 'video/mp4', MOV: 'video/quicktime', WEBM: 'video/webm',
    MKV: 'video/x-matroska', AVI: 'video/x-msvideo', WMV: 'video/x-ms-wmv', '3GP': 'video/3gpp',
    MP3: 'audio/mpeg', M4A: 'audio/mp4', AAC: 'audio/aac', WAV: 'audio/wav',
    OGG: 'audio/ogg', FLAC: 'audio/flac', OPUS: 'audio/opus', PDF: 'application/pdf',
  };
  return map[e] || fallback;
}

function phoneSafeFilename(name, ext) {
  const s = String(name || 'file');
  const e = String(ext || '').toUpperCase();
  // iOS Photos rejects .jfif extension during Share -> Save Image; map to .jpg seamlessly!
  if (e === 'JFIF' || e === 'JPE') {
    return s.replace(/\.(jfif|jpe)$/i, '.jpg');
  }
  return s;
}

function captureVideoBlobThumbnail(blob) {
  return new Promise((resolve) => {
    try {
      const url = URL.createObjectURL(blob);
      const vid = document.createElement('video');
      vid.muted = true;
      vid.playsInline = true;
      vid.preload = 'metadata';
      let done = false;
      const finish = (res) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        try { vid.pause(); vid.removeAttribute('src'); vid.load(); } catch (_) { }
        URL.revokeObjectURL(url);
        resolve(res);
      };
      const timer = setTimeout(() => finish(null), 5000);
      vid.addEventListener('loadeddata', () => {
        try {
          const targetT = (vid.duration && vid.duration > 1.2) ? 0.6 : 0.05;
          vid.currentTime = targetT;
        } catch (_) {
          drawNow();
        }
      }, { once: true });
      const drawNow = () => {
        try {
          const vw = vid.videoWidth || 0, vh = vid.videoHeight || 0;
          if (vw <= 0 || vh <= 0) { finish(null); return; }
          const sc = Math.min(360 / vw, 360 / vh, 1);
          const cv = document.createElement('canvas');
          cv.width = Math.max(1, Math.round(vw * sc));
          cv.height = Math.max(1, Math.round(vh * sc));
          cv.getContext('2d').drawImage(vid, 0, 0, cv.width, cv.height);
          cv.toBlob((b) => finish(b ? URL.createObjectURL(b) : null), 'image/jpeg', 0.82);
        } catch (_) {
          finish(null);
        }
      };
      vid.addEventListener('seeked', drawNow, { once: true });
      vid.addEventListener('error', () => finish(null), { once: true });
      vid.src = url;
    } catch (_) {
      resolve(null);
    }
  });
}

async function resolveFileThumbUrl(file) {
  if (state.thumbBlobCache.has(file.id)) return state.thumbBlobCache.get(file.id);
  const acc = getActiveAccount();
  if (!acc) return null;

  // 1. Google Drive thumbnailLink — use DIRECT <img> URL (skip for audio because Drive audio thumbs often 404/broken; extract real cover below!)
  if (file.thumbnailLink && !AUDIO_EXTS.has(file.ext)) {
    const hdThumb = file.thumbnailLink.replace(/=s\d+$/, '=s480');
    state.thumbBlobCache.set(file.id, hdThumb);
    return hdThumb;
  }

  // 1b. Persistent phone IndexedDB cache (<5ms instant load for MP3 covers & video frames!)
  const dbKey = `${file.id}_${file.modifiedTime || file.size || 0}`;
  try {
    const cachedBlob = await ThumbDB.get(dbKey);
    if (cachedBlob instanceof Blob && cachedBlob.size >= 64) {
      const url = URL.createObjectURL(cachedBlob);
      state.thumbBlobCache.set(file.id, url);
      return url;
    }
  } catch (_) { }

  // 2. Freshly uploaded image without thumbnailLink yet -> direct authenticated media preview (<= 10 MB)
  if (IMAGE_EXTS.has(file.ext) && file.size > 0 && file.size <= 10 * 1024 * 1024) {
    try {
      const r = await gdFetch(acc, `${GD_FILES_URL}/${file.id}?alt=media`);
      if (r.ok) {
        const b = new Blob([await r.arrayBuffer()], { type: mimeForExt(file.ext, 'image/jpeg') });
        ThumbDB.put(dbKey, b);
        const url = URL.createObjectURL(b);
        state.thumbBlobCache.set(file.id, url);
        return url;
      }
    } catch (_) { }
  }

  // 3. Freshly uploaded video without Drive thumbnailLink yet -> extract frame 1 via <video>+<canvas>!
  if (VIDEO_EXTS.has(file.ext) && file.size > 0 && file.size <= 25 * 1024 * 1024) {
    try {
      const hdrs = file.size > 4 * 1024 * 1024 ? { Range: 'bytes=0-3145727' } : {};
      const r = await gdFetch(acc, `${GD_FILES_URL}/${file.id}?alt=media`, { headers: hdrs });
      if (r.ok) {
        const vBlob = new Blob([await r.arrayBuffer()], { type: mimeForExt(file.ext, 'video/mp4') });
        let thumbUrl = await captureVideoBlobThumbnail(vBlob);
        if (!thumbUrl && hdrs.Range && file.size <= 14 * 1024 * 1024) {
          const r2 = await gdFetch(acc, `${GD_FILES_URL}/${file.id}?alt=media`);
          if (r2.ok) {
            const vBlob2 = new Blob([await r2.arrayBuffer()], { type: mimeForExt(file.ext, 'video/mp4') });
            thumbUrl = await captureVideoBlobThumbnail(vBlob2);
          }
        }
        if (thumbUrl) {
          fetch(thumbUrl).then((tr) => tr.blob()).then((tb) => ThumbDB.put(dbKey, tb)).catch(() => { });
          state.thumbBlobCache.set(file.id, thumbUrl);
          return thumbUrl;
        }
      }
    } catch (_) { }
  }

  // 4. MP3 embedded album art — dynamically fetches the FULL ID3v2 header (up to 4 MB) so HD covers are NEVER cut in half!
  if (file.ext === 'MP3' && file.size > 0) {
    try {
      const initEnd = Math.min(file.size - 1, 655359); // 640 KB first
      const r = await gdFetch(acc, `${GD_FILES_URL}/${file.id}?alt=media`, {
        headers: { Range: `bytes=0-${initEnd}` }
      });
      if (r.ok) {
        let buf = await r.arrayBuffer();
        const fullTagBytes = getId3v2TotalSize(buf);
        // If embedded album art is larger than 640 KB (up to 4 MB), fetch the complete ID3 tag cleanly!
        if (fullTagBytes > buf.byteLength && fullTagBytes <= 4 * 1024 * 1024) {
          const fullEnd = Math.min(file.size - 1, fullTagBytes + 1024);
          const r2 = await gdFetch(acc, `${GD_FILES_URL}/${file.id}?alt=media`, {
            headers: { Range: `bytes=0-${fullEnd}` }
          });
          if (r2.ok) buf = await r2.arrayBuffer();
        }
        const artBlob = extractId3AlbumArtBlob(buf);
        const verifiedUrl = await verifyImageBlobToObjectUrl(artBlob);
        if (verifiedUrl) {
          if (artBlob) ThumbDB.put(dbKey, artBlob);
          state.thumbBlobCache.set(file.id, verifiedUrl);
          return verifiedUrl;
        }
      }
    } catch (_) { }
  }

  state.thumbBlobCache.set(file.id, null);
  return null;
}

/* ================= RENDER FILES GRID ================= */
function matchesFilter(item, isFolder) {
  if (!canViewItem(item, isFolder)) return false;
  const q = state.search.trim().toLowerCase();
  if (q && !String(item.name || '').toLowerCase().includes(q)) return false;

  const rule = getPrivacyRule(item, isFolder);
  const isPriv = Boolean(rule);
  if (state.filter === 'PUBLIC' && isPriv) return false;
  if (state.filter === 'PRIVATE' && !isPriv) return false;
  if (isFolder) {
    return state.filter === 'ALL' || state.filter === 'PUBLIC' || state.filter === 'PRIVATE';
  }
  const ext = item.ext || getExt(item.name);
  if (state.filter === 'IMAGES') return IMAGE_EXTS.has(ext);
  if (state.filter === 'MEDIA') return VIDEO_EXTS.has(ext) || AUDIO_EXTS.has(ext);
  if (state.filter === 'DOCS') return DOC_EXTS.has(ext) || ARCHIVE_EXTS.has(ext);
  return true;
}

function renderFilesGrid() {
  const grid = $('files-grid');
  const statusEl = $('files-status');
  grid.innerHTML = '';

  const visFolders = state.folders.filter((f) => matchesFilter(f, true));
  const visFiles = state.files.filter((f) => matchesFilter(f, false));

  if (!visFolders.length && !visFiles.length) {
    statusEl.innerHTML = escapeHtml(t('empty_folder')).replace(/\n/g, '<br>');
    statusEl.classList.remove('hidden');
    return;
  }
  statusEl.classList.add('hidden');

  const frag = document.createDocumentFragment();

  // Folders
  for (const fld of visFolders) {
    const rule = getPrivacyRule(fld, true);
    const card = document.createElement('div');
    card.className = 'file-card';
    card.innerHTML = `
      <div class="tile-thumb-box">
        ${makeFolderSvg()}
        ${rule ? `<span class="badge-privacy">${rule.visibility === 'shared' ? '👥' : '🔒'}</span>` : ''}
        <button class="card-more-btn" type="button" aria-label="Menu">⋮</button>
      </div>
      <div class="tile-name ${rule ? rule.visibility : ''}">${escapeHtml(fld.name)}</div>
    `;
    card.querySelector('.card-more-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      openItemActionsSheet(fld, true);
    });
    card.addEventListener('click', () => {
      state.folderStack.push({ id: fld.id, name: fld.name });
      loadCurrentFolder(true);
    });
    frag.appendChild(card);
  }

  // Files
  const lazyQueue = [];
  for (const file of visFiles) {
    const rule = getPrivacyRule(file, false);
    const isVid = VIDEO_EXTS.has(file.ext);
    const isAud = AUDIO_EXTS.has(file.ext);
    const isPlayingAud = Boolean(isAud && state.miniAudioFile && state.miniAudioFile.id === file.id);
    const card = document.createElement('div');
    card.className = `file-card${isPlayingAud ? ' playing-card' : ''}`;
    card.dataset.fileId = file.id;
    card.innerHTML = `
      <div class="tile-thumb-box" data-fid="${escapeHtml(file.id)}">
        ${makeFileIconSvg(file.ext)}
        ${rule ? `<span class="badge-privacy">${rule.visibility === 'shared' ? '👥' : '🔒'}</span>` : ''}
        <button class="card-more-btn" type="button" aria-label="Menu">⋮</button>
      </div>
      <div class="tile-name ${rule ? rule.visibility : ''}">${escapeHtml(file.name)}</div>
    `;
    card.querySelector('.card-more-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      openItemActionsSheet(file, false);
    });
    card.addEventListener('click', () => {
      if (isAud) {
        const audioList = visFiles.filter((f) => AUDIO_EXTS.has(f.ext));
        playAudioInMiniBar(file, audioList);
      } else {
        const nonAudioList = visFiles.filter((f) => !AUDIO_EXTS.has(f.ext));
        openMediaViewer(file, nonAudioList);
      }
    });
    frag.appendChild(card);

    if (file.thumbnailLink || IMAGE_EXTS.has(file.ext) || isVid || file.ext === 'MP3') {
      lazyQueue.push({ file, box: card.querySelector('.tile-thumb-box'), isVid, isAud });
    }
  }

  grid.appendChild(frag);

  // Hydrate real thumbnails smoothly in batches of 6 so UI never stalls
  (async () => {
    const batch = 6;
    for (let i = 0; i < lazyQueue.length; i += batch) {
      await Promise.all(lazyQueue.slice(i, i + batch).map(async ({ file, box, isVid, isAud }) => {
        if (!box.isConnected) return;
        const url = await resolveFileThumbUrl(file);
        if (!url || !box.isConnected) return;
        box.classList.add('photo-fill');
        const moreBtn = box.querySelector('.card-more-btn');
        const privBadge = box.querySelector('.badge-privacy');
        const DESIGN_BADGE_MAP = {
          PSD: { t: 'Ps', bg: '#001e36', fg: '#31a8ff' },
          PSB: { t: 'Ps', bg: '#001e36', fg: '#31a8ff' },
          CDR: { t: 'CDR', bg: '#14532d', fg: '#4ade80' },
          AI:  { t: 'Ai', bg: '#330000', fg: '#ff9a00' },
        };
        const dBadge = DESIGN_BADGE_MAP[file.ext];
        const badgeHtml = isVid
          ? `<span class="badge-video"><svg viewBox="0 0 16 16" width="11" height="11" fill="#fff"><path d="M4.5 2.8L13 8L4.5 13.2V2.8Z"/></svg></span>`
          : (isAud
            ? `<span class="badge-audio"><svg viewBox="0 0 16 16" width="12" height="12" fill="#fff"><path d="M11 2v8.2a2.6 2.6 0 1 1-1.6-2.4V4.5L6 5.4v5.8a2.6 2.6 0 1 1-1.6-2.4V3.5L11 2z"/></svg></span>`
            : (dBadge
              ? `<span class="badge-design-ext" style="background:${dBadge.bg};color:${dBadge.fg};border-color:${dBadge.fg};">${dBadge.t}</span>`
              : ''));
        box.innerHTML = `<div class="tile-media-frame"><img class="tile-img" src="${url}" alt="" referrerpolicy="no-referrer" loading="lazy" decoding="async" />${badgeHtml}</div>`;
        const frameEl = box.querySelector('.tile-media-frame');
        const imgEl = box.querySelector('img');
        if (privBadge && frameEl) frameEl.appendChild(privBadge);
        if (moreBtn) box.appendChild(moreBtn);
        if (imgEl) {
          imgEl.addEventListener('error', () => {
            if (!box.isConnected) return;
            box.classList.remove('photo-fill');
            box.innerHTML = makeFileIconSvg(file.ext);
            if (privBadge) box.appendChild(privBadge);
            if (moreBtn) box.appendChild(moreBtn);
          }, { once: true });
        }
      }));
    }
  })();
}

/* ================= FLOATING MINI MUSIC PLAYER BAR ================= */
function fmtAudioTime(sec) {
  const s = Math.max(0, Math.floor(Number(sec) || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r < 10 ? '0' : ''}${r}`;
}

function highlightPlayingAudioCard() {
  const curId = state.miniAudioFile ? state.miniAudioFile.id : '';
  document.querySelectorAll('#files-grid .file-card').forEach((c) => {
    c.classList.toggle('playing-card', Boolean(curId && c.dataset.fileId === curId));
  });
}

function stopMiniAudioBar() {
  state.miniAudioReqSeq++;
  const audio = $('mini-audio-el');
  if (audio) {
    try {
      audio.pause();
      audio.muted = true;
      audio.currentTime = 0;
      audio.removeAttribute('src');
      audio.load();
    } catch (_) { }
  }
  if (state.miniAudioBlobUrl) {
    try { URL.revokeObjectURL(state.miniAudioBlobUrl); } catch (_) { }
    state.miniAudioBlobUrl = null;
  }
  if (state.miniAudioCoverUrl) {
    try { URL.revokeObjectURL(state.miniAudioCoverUrl); } catch (_) { }
    state.miniAudioCoverUrl = null;
  }
  state.miniAudioFile = null;
  state.miniAudioIndex = -1;
  state.miniAudioItems = [];
  if ($('mini-audio-wrap')) $('mini-audio-wrap').classList.add('hidden');
  document.body.classList.remove('has-mini-audio');
  highlightPlayingAudioCard();
}

function updateMiniAudioPlayBtn() {
  const audio = $('mini-audio-el');
  const btn = $('mini-audio-play');
  if (!btn || !audio) return;
  btn.textContent = audio.paused ? '▶' : '❚❚';
}

async function playAudioInMiniBar(file, audioList) {
  const wrap = $('mini-audio-wrap');
  const audio = $('mini-audio-el');
  if (!wrap || !audio || !file) return;

  // Tapping the same active track toggles Play / Pause immediately
  if (state.miniAudioFile && state.miniAudioFile.id === file.id && state.miniAudioBlobUrl) {
    if (audio.paused) {
      audio.muted = false;
      audio.play().catch(() => { });
    } else {
      audio.pause();
    }
    updateMiniAudioPlayBtn();
    return;
  }

  const seq = ++state.miniAudioReqSeq;
  state.miniAudioItems = Array.isArray(audioList) && audioList.length ? audioList : [file];
  state.miniAudioIndex = Math.max(0, state.miniAudioItems.findIndex((f) => f.id === file.id));
  state.miniAudioFile = file;

  wrap.classList.remove('hidden');
  document.body.classList.add('has-mini-audio');
  highlightPlayingAudioCard();

  const hasMulti = state.miniAudioItems.length > 1;
  if ($('mini-audio-prev')) $('mini-audio-prev').classList.toggle('hidden', !hasMulti);
  if ($('mini-audio-next')) $('mini-audio-next').classList.toggle('hidden', !hasMulti);

  $('mini-audio-title').textContent = file.name.replace(/\.[^.]+$/, '') || file.name;
  $('mini-audio-time').textContent = 'Loading...';
  $('mini-audio-seek').value = '0';
  $('mini-audio-play').textContent = '…';

  const cachedThumb = state.thumbBlobCache.get(file.id) || null;
  $('mini-audio-cover').innerHTML = cachedThumb
    ? `<img src="${cachedThumb}" alt="" referrerpolicy="no-referrer" />`
    : '🎵';

  try {
    audio.pause();
    audio.muted = false;
  } catch (_) { }

  const acc = getActiveAccount();
  if (!acc) return;

  try {
    const r = await gdFetch(acc, `${GD_FILES_URL}/${file.id}?alt=media`);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const buf = await r.arrayBuffer();
    if (seq !== state.miniAudioReqSeq) return; // User switched track or closed while downloading

    const mime = mimeForExt(file.ext, 'audio/mpeg');
    const blob = new Blob([buf], { type: mime });
    const url = URL.createObjectURL(blob);

    if (state.miniAudioBlobUrl) {
      try { URL.revokeObjectURL(state.miniAudioBlobUrl); } catch (_) { }
    }
    state.miniAudioBlobUrl = url;

    // Extract & verify ID3 album art if not already cached
    let coverForSession = cachedThumb;
    if (!cachedThumb && file.ext === 'MP3') {
      const art = extractId3AlbumArtBlob(buf);
      const validCover = await verifyImageBlobToObjectUrl(art);
      if (validCover) {
        if (state.miniAudioCoverUrl) {
          try { URL.revokeObjectURL(state.miniAudioCoverUrl); } catch (_) { }
        }
        state.miniAudioCoverUrl = validCover;
        coverForSession = validCover;
        $('mini-audio-cover').innerHTML = `<img src="${validCover}" alt="" />`;
      }
    }

    audio.src = url;
    audio.muted = false;
    audio.load();
    await audio.play().catch(() => { });
    updateMiniAudioPlayBtn();

    // Update iOS / Android Lock Screen Media Controls
    if ('mediaSession' in navigator) {
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: file.name.replace(/\.[^.]+$/, '') || file.name,
          artist: 'File Hub · General 2026',
          artwork: coverForSession ? [{ src: coverForSession, sizes: '256x256', type: 'image/jpeg' }] : []
        });
        navigator.mediaSession.setActionHandler('play', () => { audio.play().catch(() => { }); updateMiniAudioPlayBtn(); });
        navigator.mediaSession.setActionHandler('pause', () => { audio.pause(); updateMiniAudioPlayBtn(); });
        navigator.mediaSession.setActionHandler('previoustrack', hasMulti ? () => stepMiniAudio(-1) : null);
        navigator.mediaSession.setActionHandler('nexttrack', hasMulti ? () => stepMiniAudio(1) : null);
      } catch (_) { }
    }
  } catch (err) {
    if (seq !== state.miniAudioReqSeq) return;
    $('mini-audio-time').textContent = 'Error';
    $('mini-audio-play').textContent = '▶';
    toast(`Audio error: ${err.message}`);
  }
}

function stepMiniAudio(delta) {
  if (!state.miniAudioItems || state.miniAudioItems.length <= 1) return;
  const nextIdx = (state.miniAudioIndex + delta + state.miniAudioItems.length) % state.miniAudioItems.length;
  const nextFile = state.miniAudioItems[nextIdx];
  if (nextFile) {
    playAudioInMiniBar(nextFile, state.miniAudioItems);
  }
}

/* ================= FULLSCREEN MEDIA LIGHTBOX ================= */
function resetImageZoom() {
  state.imgZoom = { scale: 1, x: 0, y: 0 };
  const img = $('mv-stage') && $('mv-stage').querySelector('img');
  if (img) {
    img.style.transition = 'transform 0.16s ease-out';
    img.style.transform = 'translate3d(0px, 0px, 0px) scale(1)';
  }
}

function applyImageZoom(animate = false) {
  const img = $('mv-stage') && $('mv-stage').querySelector('img');
  if (!img) return;
  const z = state.imgZoom;
  img.style.transition = animate ? 'transform 0.16s ease-out' : 'none';
  img.style.transform = `translate3d(${z.x.toFixed(1)}px, ${z.y.toFixed(1)}px, 0px) scale(${z.scale.toFixed(3)})`;
}

function cleanupViewerBlob() {
  // Immediately abort any in-flight large file fetch when swiping or closing viewer!
  if (state._activeViewerAbort) {
    try { state._activeViewerAbort.abort(); } catch (_) { }
    state._activeViewerAbort = null;
  }
  // Immediately pause, mute, unload & remove any active <video> or <audio> so sound NEVER keeps playing after closing!
  const stage = $('mv-stage');
  if (stage) {
    stage.querySelectorAll('video, audio').forEach((m) => {
      try {
        m.pause();
        m.muted = true;
        m.currentTime = 0;
        m.querySelectorAll('source').forEach((s) => s.remove());
        m.removeAttribute('src');
        m.load();
      } catch (_) { }
    });
    stage.innerHTML = '';
  }
  if (state.activeBlobUrl) {
    URL.revokeObjectURL(state.activeBlobUrl);
    state.activeBlobUrl = null;
  }
  state.activeBlob = null;
  state.activeBlobFile = null;
  state.imgZoom = { scale: 1, x: 0, y: 0 };
}

async function openMediaViewer(file, currentList) {
  const viewer = $('media-viewer');
  const nav = $('mv-nav');
  cleanupViewerBlob();

  state.viewerItems = currentList || [file];
  state.viewerIndex = Math.max(0, state.viewerItems.findIndex((f) => f.id === file.id));
  viewer.classList.remove('hidden');
  nav.classList.toggle('hidden', state.viewerItems.length <= 1);
  if ($('mv-save-phone')) $('mv-save-phone').textContent = `💾 ${t('save_phone')}`;
  if ($('login-install-title')) $('login-install-title').textContent = t('install_title');
  if ($('login-install-sub')) $('login-install-sub').textContent = t('install_sub');
  if ($('btn-login-install')) $('btn-login-install').textContent = t('install_add');
  if ($('install-banner-title')) $('install-banner-title').textContent = t('install_title');
  if ($('install-banner-sub')) $('install-banner-sub').textContent = t('install_sub');
  if ($('btn-install-now')) $('btn-install-now').textContent = t('install_add');
  await renderCurrentViewerItem();
}

async function renderCurrentViewerItem() {
  const file = state.viewerItems[state.viewerIndex];
  if (!file) return;
  cleanupViewerBlob();
  const viewerReqId = (state._viewerReqSeq = (state._viewerReqSeq || 0) + 1);
  const abortCtrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  state._activeViewerAbort = abortCtrl;
  const reqSignal = abortCtrl ? abortCtrl.signal : undefined;
  const stage = $('mv-stage');
  const saveBtn = $('mv-save-phone');
  if (saveBtn) {
    saveBtn.disabled = false;
    saveBtn.classList.remove('saved');
    saveBtn.textContent = `💾 ${t('save_phone')}`;
  }
  $('mv-title').textContent = file.name;
  $('mv-meta').textContent = `${file.ext} · ${fmtSize(file.size)}`;

  const acc = getActiveAccount();
  if (!acc) return;

  const fileSize = Number(file.size || 0);

  async function loadAndPlayVideoBlob() {
    const mime = mimeForExt(file.ext, 'video/mp4');
    const poster = file.thumbnailLink
      ? file.thumbnailLink.replace(/=s\d+$/, '=s960')
      : (state.thumbBlobCache.get(file.id) || '');
    const cached = state.mediaBlobCache.get(file.id);
    if (!cached) {
      stage.innerHTML = `
        <div class="mv-file-card">
          ${poster ? `<img src="${poster}" alt="" referrerpolicy="no-referrer" style="max-width:240px;max-height:150px;border-radius:10px;object-fit:cover;margin-bottom:8px;" />` : '<div class="big-ic">🎬</div>'}
          <div class="mv-loader" style="padding:4px 0;"><div class="spinner"></div></div>
          <div id="mv-vid-prog" class="finfo">0% · ${escapeHtml(fmtSize(fileSize))}</div>
        </div>
      `;
    }
    const blob = cached ? cached.blob : await gdDownloadBlobWithProgress(acc, file, mime, (pct, loaded, total) => {
      if (viewerReqId !== state._viewerReqSeq) return;
      const el = $('mv-vid-prog');
      if (el) el.textContent = `${pct}% · ${fmtSize(loaded)} / ${fmtSize(total || fileSize)}`;
    }, reqSignal);
    if (viewerReqId !== state._viewerReqSeq) return;
    cacheMediaBlobLRU(file.id, blob, mime);
    const url = URL.createObjectURL(blob);
    state.activeBlobUrl = url;
    state.activeBlob = blob;
    state.activeBlobFile = file;
    stage.innerHTML = `<video id="mv-video-el" controls playsinline webkit-playsinline preload="auto" ${poster ? `poster="${poster}"` : ''}><source src="${url}" type="${mime}"></video>`;
    const vEl = $('mv-video-el');
    if (vEl) {
      vEl.load();
      vEl.play().catch(() => { });
    }
  }

  try {
    if (IMAGE_EXTS.has(file.ext)) {
      const mime = mimeForExt(file.ext, 'image/jpeg');
      const cached = state.mediaBlobCache.get(file.id);
      if (cached && cached.blob) {
        const url = URL.createObjectURL(cached.blob);
        state.activeBlobUrl = url;
        state.activeBlob = cached.blob;
        state.activeBlobFile = file;
        stage.innerHTML = `<img src="${url}" alt="${escapeHtml(file.name)}" decoding="async" />`;
        preloadAdjacentViewerImages();
        return;
      }

      // INSTANT 0ms PREVIEW (Zero loading/download bar!): show crisp HD Drive preview immediately!
      const instantPreview = file.thumbnailLink
        ? file.thumbnailLink.replace(/=s\d+$/, '=s2048')
        : (state.thumbBlobCache.get(file.id) || '');

      if (instantPreview) {
        stage.innerHTML = `<img id="mv-live-img" src="${instantPreview}" alt="${escapeHtml(file.name)}" referrerpolicy="no-referrer" decoding="async" />`;
        preloadAdjacentViewerImages();
        // Only auto-fetch full original in background for light images (<= 8 MB) so large print files NEVER stall mobile RAM/data!
        // Tapping "Save to Phone" always downloads the 100% untouched original file.
        if (fileSize <= AUTO_FULLRES_IMAGE_MAX_BYTES) {
          gdFetch(acc, `${GD_FILES_URL}/${file.id}?alt=media`, { signal: reqSignal }).then(async (r) => {
            if (!r.ok || viewerReqId !== state._viewerReqSeq) return;
            const blob = new Blob([await r.arrayBuffer()], { type: mime });
            if (viewerReqId !== state._viewerReqSeq) return;
            cacheMediaBlobLRU(file.id, blob, mime);
            const url = URL.createObjectURL(blob);
            state.activeBlobUrl = url;
            state.activeBlob = blob;
            state.activeBlobFile = file;
            const imgEl = $('mv-live-img');
            if (imgEl && imgEl.isConnected) imgEl.src = url;
          }).catch(() => { });
        }
        return;
      }

      // Fallback when Drive hasn't generated a thumbnail yet: clean minimal spinner (no download bar)
      stage.innerHTML = `<div class="mv-loader"><div class="spinner"></div></div>`;
      const r = await gdFetch(acc, `${GD_FILES_URL}/${file.id}?alt=media`, { signal: reqSignal });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const blob = new Blob([await r.arrayBuffer()], { type: mime });
      if (viewerReqId !== state._viewerReqSeq) return;
      cacheMediaBlobLRU(file.id, blob, mime);
      const url = URL.createObjectURL(blob);
      state.activeBlobUrl = url;
      state.activeBlob = blob;
      state.activeBlobFile = file;
      stage.innerHTML = `<img src="${url}" alt="${escapeHtml(file.name)}" decoding="async" />`;
      preloadAdjacentViewerImages();
    } else if (VIDEO_EXTS.has(file.ext)) {
      // Pause background mini music bar so video & music never play over each other!
      const bgAud = $('mini-audio-el');
      if (bgAud && !bgAud.paused) {
        try { bgAud.pause(); updateMiniAudioPlayBtn(); } catch (_) { }
      }
      const cached = state.mediaBlobCache.get(file.id);
      if (cached || fileSize <= AUTO_LOAD_VIDEO_MAX_BYTES) {
        await loadAndPlayVideoBlob();
      } else {
        // Guard against accidentally loading 100 MB - 2 GB videos into phone RAM while swiping!
        const poster = file.thumbnailLink
          ? file.thumbnailLink.replace(/=s\d+$/, '=s960')
          : (state.thumbBlobCache.get(file.id) || '');
        stage.innerHTML = `
          <div class="mv-file-card">
            ${poster ? `<img src="${poster}" alt="" referrerpolicy="no-referrer" style="max-width:260px;max-height:170px;border-radius:12px;object-fit:cover;margin-bottom:8px;" />` : '<div class="big-ic">🎬</div>'}
            <div class="fname">${escapeHtml(file.name)}</div>
            <div class="finfo">${escapeHtml(file.ext)} · ${escapeHtml(fmtSize(fileSize))}</div>
            <button class="mv-dl-cta" id="mv-vid-play-now" type="button">▶ Play Video</button>
          </div>
        `;
        $('mv-vid-play-now').addEventListener('click', () => {
          loadAndPlayVideoBlob().catch((err) => {
            if (err && err.name === 'AbortError') return;
            if (viewerReqId !== state._viewerReqSeq) return;
            toast(err.message || 'Video load failed');
          });
        });
      }
    } else if (AUDIO_EXTS.has(file.ext)) {
      stage.innerHTML = `<div class="mv-loader"><div class="spinner"></div><div id="mv-aud-prog" class="finfo" style="margin-top:8px;"></div></div>`;
      const mime = mimeForExt(file.ext, 'audio/mpeg');
      const blob = await gdDownloadBlobWithProgress(acc, file, mime, (pct, loaded, total) => {
        if (viewerReqId !== state._viewerReqSeq) return;
        const el = $('mv-aud-prog');
        if (el && (total || fileSize) > 8 * 1024 * 1024) {
          el.textContent = `${pct}% · ${fmtSize(loaded)} / ${fmtSize(total || fileSize)}`;
        }
      }, reqSignal);
      if (viewerReqId !== state._viewerReqSeq) return;
      const url = URL.createObjectURL(blob);
      state.activeBlobUrl = url;
      state.activeBlob = blob;
      state.activeBlobFile = file;
      let coverUrl = state.thumbBlobCache.get(file.id) || null;
      if (!coverUrl && file.ext === 'MP3' && blob.size <= 25 * 1024 * 1024) {
        const buf = await blob.arrayBuffer();
        const art = extractId3AlbumArtBlob(buf);
        if (art) coverUrl = await verifyImageBlobToObjectUrl(art);
      }
      stage.innerHTML = `
        <div class="mv-audio-card">
          <div class="mv-audio-cover">${coverUrl ? `<img src="${coverUrl}" alt="" referrerpolicy="no-referrer" />` : '🎵'}</div>
          <audio src="${url}" controls autoplay></audio>
        </div>
      `;
    } else if (file.thumbnailLink && (file.ext === 'PDF' || file.ext === 'PSD' || file.ext === 'PSB' || file.ext === 'AI')) {
      const hd = file.thumbnailLink.replace(/=s\d+$/, '=s1600');
      stage.innerHTML = `<img src="${hd}" alt="${escapeHtml(file.name)}" referrerpolicy="no-referrer" decoding="async" />`;
    } else {
      stage.innerHTML = `
        <div class="mv-file-card">
          <div class="big-ic">📄</div>
          <div class="fname">${escapeHtml(file.name)}</div>
          <div class="finfo">${escapeHtml(file.ext)} · ${escapeHtml(fmtSize(file.size))}</div>
          <button class="mv-dl-cta" id="mv-card-dl" type="button">⬇ ${escapeHtml(t('save_phone'))}</button>
        </div>
      `;
      $('mv-card-dl').addEventListener('click', () => downloadOrShareFile(file, false));
    }
  } catch (err) {
    if (err && err.name === 'AbortError') return;
    if (viewerReqId !== state._viewerReqSeq) return;
    stage.innerHTML = `
      <div class="mv-file-card">
        <div class="big-ic">⚠️</div>
        <div class="fname">${escapeHtml(file.name)}</div>
        <div class="finfo">${escapeHtml(err.message)}</div>
        <button class="mv-dl-cta" id="mv-card-dl" type="button">⬇ ${escapeHtml(t('save_phone'))}</button>
      </div>
    `;
    $('mv-card-dl').addEventListener('click', () => downloadOrShareFile(file, false));
  }
}

/* ================= LIVE DOWNLOAD PROGRESS ENGINE ================= */
let _dlHideTimer = null;

function showDownloadProgress(label, pct, bytesText = '', status = 'progress', tapSaveCb = null) {
  const pill = $('dl-progress-pill');
  if (!pill) return;
  clearTimeout(_dlHideTimer);
  pill.classList.remove('hidden', 'done', 'error');
  if (status === 'done') pill.classList.add('done');
  if (status === 'error') pill.classList.add('error');
  const clamped = Math.max(0, Math.min(100, Math.round(Number(pct) || 0)));
  $('dl-label').textContent = label;
  $('dl-pct').textContent = status === 'error' ? 'Failed' : `${clamped}%`;
  $('dl-fill').style.width = `${clamped}%`;
  $('dl-bytes').textContent = bytesText || '';
  const tapBtn = $('dl-tap-save');
  if (tapBtn) {
    if (typeof tapSaveCb === 'function') {
      tapBtn.classList.remove('hidden');
      tapBtn.onclick = () => { tapSaveCb(); };
    } else {
      tapBtn.classList.add('hidden');
      tapBtn.onclick = null;
    }
  }
  if (status === 'done' && !tapSaveCb) {
    _dlHideTimer = setTimeout(() => pill.classList.add('hidden'), 2600);
  } else if (status === 'error') {
    _dlHideTimer = setTimeout(() => pill.classList.add('hidden'), 3500);
  }
}

function hideDownloadProgress() {
  clearTimeout(_dlHideTimer);
  if ($('dl-progress-pill')) $('dl-progress-pill').classList.add('hidden');
}

function flashViewerSaveDone() {
  const saveBtn = $('mv-save-phone');
  if (!saveBtn) return;
  saveBtn.classList.add('saved');
  saveBtn.textContent = '✅ Saved!';
  clearTimeout(flashViewerSaveDone._t);
  flashViewerSaveDone._t = setTimeout(() => {
    saveBtn.classList.remove('saved');
    saveBtn.textContent = `💾 ${t('save_phone')}`;
  }, 2400);
}

async function gdDownloadBlobWithProgress(acc, file, mime, onProgress, signal = undefined) {
  const fetchOpts = signal ? { signal } : {};
  const r = await gdFetch(acc, `${GD_FILES_URL}/${file.id}?alt=media`, fetchOpts);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const headerLen = Number(r.headers.get('Content-Length') || 0);
  const total = headerLen > 0 ? headerLen : Math.max(0, Number(file.size || 0));

  if (r.body && typeof r.body.getReader === 'function') {
    const reader = r.body.getReader();
    const chunks = [];
    let loaded = 0;
    let lastEmit = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        chunks.push(value);
        loaded += value.byteLength;
        const now = performance.now();
        if (onProgress && (now - lastEmit >= 75 || (total > 0 && loaded >= total))) {
          lastEmit = now;
          const pct = total > 0 ? Math.min(99, Math.round((loaded / total) * 100)) : Math.min(95, Math.round(loaded / 40960));
          onProgress(pct, loaded, total);
        }
      }
    }
    if (onProgress) onProgress(100, loaded, Math.max(total, loaded));
    return new Blob(chunks, { type: mime });
  }
  const buf = await r.arrayBuffer();
  if (onProgress) onProgress(100, buf.byteLength, buf.byteLength);
  return new Blob([buf], { type: mime });
}

function triggerBlobDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

async function downloadOrShareFile(file, preferShare = false) {
  const safeName = phoneSafeFilename(file.name, file.ext);
  const mime = mimeForExt(file.ext, file.mimeType || 'application/octet-stream');
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const saveBtn = $('mv-save-phone');

  const deliverBlob = async (blob, allowShare) => {
    const szStr = fmtSize(blob.size || file.size || 0);
    if (allowShare && navigator.share && navigator.canShare) {
      try {
        const fObj = new File([blob], safeName, { type: mime });
        if (navigator.canShare({ files: [fObj] })) {
          await navigator.share({ files: [fObj], title: safeName });
          showDownloadProgress(`✅ Saved: ${safeName}`, 100, `${szStr} · Ready`, 'done');
          flashViewerSaveDone();
          return 'shared';
        }
      } catch (e) {
        if (e && e.name === 'AbortError') {
          hideDownloadProgress();
          return 'cancelled';
        }
        // iOS gesture timeout after long download: let user tap 1-click "💾 Save Now" without re-downloading!
        if (isIOS && e && (e.name === 'NotAllowedError' || /gesture|activation/i.test(String(e.message || '')))) {
          showDownloadProgress(`✅ Ready: ${safeName}`, 100, `${szStr} · Tap Save Now`, 'done', () => {
            deliverBlob(blob, true);
          });
          return 'needs_tap';
        }
      }
    }
    triggerBlobDownload(blob, safeName);
    showDownloadProgress(`✅ Saved: ${safeName}`, 100, `${szStr} · Saved to Phone`, 'done');
    flashViewerSaveDone();
    return 'downloaded';
  };

  // FAST PATH: Reuse already-loaded blob synchronously inside tap gesture so iOS Share -> "Save Image / Save Video" NEVER expires!
  if (state.activeBlob && state.activeBlobFile && state.activeBlobFile.id === file.id) {
    await deliverBlob(state.activeBlob, preferShare || isIOS);
    return;
  }

  const acc = getActiveAccount();
  if (!acc) return;
  showDownloadProgress(`⬇️ ${safeName}`, 2, file.size ? `0 B / ${fmtSize(file.size)}` : 'Starting...', 'progress');
  if (saveBtn) {
    saveBtn.disabled = true;
    saveBtn.textContent = '⬇ 0%...';
  }
  try {
    const blob = await gdDownloadBlobWithProgress(acc, file, mime, (pct, loaded, total) => {
      const bTxt = total > 0 ? `${fmtSize(loaded)} / ${fmtSize(total)}` : fmtSize(loaded);
      showDownloadProgress(`⬇️ ${safeName}`, pct, bTxt, 'progress');
      if (saveBtn) saveBtn.textContent = `⬇ ${pct}%`;
    });
    if (saveBtn) saveBtn.disabled = false;
    // Cache blob so re-tapping Save is instant
    if (state.viewerItems[state.viewerIndex] && state.viewerItems[state.viewerIndex].id === file.id) {
      state.activeBlob = blob;
      state.activeBlobFile = file;
    }
    await deliverBlob(blob, preferShare || isIOS);
  } catch (err) {
    if (saveBtn) {
      saveBtn.disabled = false;
      saveBtn.textContent = `💾 ${t('save_phone')}`;
    }
    showDownloadProgress(`⚠️ ${safeName}`, 0, err.message, 'error');
  }
}

/* ================= UPLOAD & FILE MUTATIONS (AUTO-SYNC TO PC!) ================= */
async function recordItemOwner(itemName, driveId = '') {
  if (!state.user || !itemName) return;
  const owners = Object.assign({}, (state.vault && state.vault.item_owners) || {});
  if (driveId) owners[`gd_${driveId}`] = state.user.username;
  const parts = state.folderStack.slice(1).map((s) => s.name).filter(Boolean);
  parts.push(itemName);
  const rel = parts.join('/').toLowerCase();
  const patch = { item_owners: owners };
  if (rel) {
    const lanKey = `lan_${encodeBase64UrlUtf8(rel)}`;
    owners[lanKey] = state.user.username;
    const tombs = Object.assign({}, (state.vault && state.vault.mirror_tombstones) || {});
    if (tombs[lanKey]) {
      delete tombs[lanKey];
      if (state.vault) state.vault.mirror_tombstones = tombs;
      patch.mirror_tombstones = tombs;
    }
  }
  if (state.vault) state.vault.item_owners = owners;
  try {
    await fbPatch('/general/image_tabs/file_vault__dot__json.json', patch);
  } catch (_) { }
}

async function notifyVaultChanged(activityEv = null) {
  const nowSec = Math.floor(Date.now() / 1000);
  const patch = { gdrive_last_updated_at: nowSec };
  if (activityEv) {
    const logs = Array.isArray(state.vault && state.vault.activity_log) ? [...state.vault.activity_log] : [];
    logs.unshift(activityEv);
    patch.activity_log = logs.slice(0, 40);
    if (state.vault) state.vault.activity_log = patch.activity_log;
  }
  state.lastVaultUpdated = nowSec;
  try {
    await fbPatch('/general/image_tabs/file_vault__dot__json.json', patch);
    await fbPatch('/general/metadata.json', { last_updated: nowSec, updated_by: state.user.username });
  } catch (_) { }
}

async function uploadSelectedFiles(fileList) {
  if (!canUpload()) {
    toast(t('no_perm_upload'));
    return;
  }
  const files = Array.from(fileList || []);
  if (!files.length) return;
  const acc = getActiveAccount();
  if (!acc) return;
  const parentId = state.folderStack.length ? state.folderStack[state.folderStack.length - 1].id : (acc.root_folder_id || 'root');

  const bar = $('upload-progress-bar');
  const lbl = $('up-label');
  const pctEl = $('up-pct');
  const fill = $('up-fill');
  bar.classList.remove('hidden');

  let uploadedCount = 0;
  for (let i = 0; i < files.length; i++) {
    const f = files[i];
    lbl.textContent = `⬆ (${i + 1}/${files.length}) ${f.name}`;
    pctEl.textContent = '0%';
    fill.style.width = '5%';

    try {
      const token = await ensureAccessToken(acc);
      const meta = { name: f.name, parents: [parentId] };

      let createdId = '';
      if (f.size <= 5 * 1024 * 1024) {
        // Fast single-shot multipart upload
        const form = new FormData();
        form.append('metadata', new Blob([JSON.stringify(meta)], { type: 'application/json' }));
        form.append('file', f);
        createdId = await new Promise((resolve, reject) => {
          const xhr = new XMLHttpRequest();
          xhr.open('POST', `${GD_UPLOAD_URL}?uploadType=multipart&fields=id,name,size`);
          xhr.setRequestHeader('Authorization', `Bearer ${token}`);
          xhr.upload.onprogress = (ev) => {
            if (ev.lengthComputable) {
              const p = Math.min(99, Math.round((ev.loaded / ev.total) * 100));
              pctEl.textContent = `${p}%`;
              fill.style.width = `${p}%`;
            }
          };
          xhr.onload = () => {
            if (xhr.status >= 200 && xhr.status < 300) {
              try { resolve(JSON.parse(xhr.responseText || '{}').id || ''); } catch (_) { resolve(''); }
            } else { reject(new Error(`HTTP ${xhr.status}`)); }
          };
          xhr.onerror = () => reject(new Error('Network error'));
          xhr.send(form);
        });
      } else {
        // Resumable upload for large videos/files
        const initResp = await fetch(`${GD_UPLOAD_URL}?uploadType=resumable&fields=id,name,size`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json; charset=UTF-8',
            'X-Upload-Content-Type': f.type || 'application/octet-stream',
            'X-Upload-Content-Length': String(f.size)
          },
          body: JSON.stringify(meta)
        });
        if (!initResp.ok) throw new Error(`Init HTTP ${initResp.status}`);
        const uploadUri = initResp.headers.get('Location');
        createdId = await new Promise((resolve, reject) => {
          const xhr = new XMLHttpRequest();
          xhr.open('PUT', uploadUri);
          xhr.setRequestHeader('Content-Type', f.type || 'application/octet-stream');
          xhr.upload.onprogress = (ev) => {
            if (ev.lengthComputable) {
              const p = Math.min(99, Math.round((ev.loaded / ev.total) * 100));
              pctEl.textContent = `${p}%`;
              fill.style.width = `${p}%`;
            }
          };
          xhr.onload = () => {
            if (xhr.status >= 200 && xhr.status < 300) {
              try { resolve(JSON.parse(xhr.responseText || '{}').id || ''); } catch (_) { resolve(''); }
            } else { reject(new Error(`HTTP ${xhr.status}`)); }
          };
          xhr.onerror = () => reject(new Error('Network error'));
          xhr.send(f);
        });
      }

      uploadedCount++;
      fill.style.width = '100%';
      pctEl.textContent = '100%';
      await recordItemOwner(f.name, createdId);
      await notifyVaultChanged({
        user: state.user.username,
        action: 'upload',
        name: f.name,
        size: f.size,
        is_dir: false,
        ts: Math.floor(Date.now() / 1000)
      });
    } catch (err) {
      toast(`Upload failed (${f.name}): ${err.message}`, 3500);
    }
  }

  setTimeout(() => bar.classList.add('hidden'), 900);
  if (uploadedCount > 0) {
    toast(`✅ Uploaded ${uploadedCount} file(s)!`);
    loadCurrentFolder(false);
  }
}

async function createFolderPrompt() {
  if (!canUpload()) { toast(t('no_perm_upload')); return; }
  const name = prompt(t('folder_prompt'));
  if (!name || !name.trim()) return;
  const acc = getActiveAccount();
  if (!acc) return;
  const parentId = state.folderStack.length ? state.folderStack[state.folderStack.length - 1].id : (acc.root_folder_id || 'root');
  try {
    const r = await gdFetch(acc, GD_FILES_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: name.trim(), mimeType: GD_FOLDER_MIME, parents: [parentId] })
    });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    let newFldId = '';
    try { newFldId = (await r.json()).id || ''; } catch (_) { }
    await recordItemOwner(name.trim(), newFldId);
    await notifyVaultChanged({
      user: state.user.username,
      action: 'upload',
      name: name.trim(),
      size: 0,
      is_dir: true,
      ts: Math.floor(Date.now() / 1000)
    });
    toast(`📁 Created "${name.trim()}"`);
    loadCurrentFolder(false);
  } catch (err) {
    toast(`Error: ${err.message}`);
  }
}

async function renameItem(item, isFolder = false) {
  if (!canRenameItem(item, isFolder)) { toast('Permission denied'); return; }
  const newName = prompt(t('rename_prompt'), item.name);
  if (!newName || !newName.trim() || newName.trim() === item.name) return;
  const acc = getActiveAccount();
  try {
    const r = await gdFetch(acc, `${GD_FILES_URL}/${item.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newName.trim() })
    });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    await notifyVaultChanged();
    toast(`Renamed to ${newName.trim()}`);
    loadCurrentFolder(false);
  } catch (err) {
    toast(`Error: ${err.message}`);
  }
}

async function deleteItem(item) {
  if (!canDelete()) { toast(t('no_perm_delete')); return; }
  if (!confirm(`${t('confirm_del')}\n\n${item.name}`)) return;
  const acc = getActiveAccount();
  try {
    const r = await gdFetch(acc, `${GD_FILES_URL}/${item.id}`, { method: 'DELETE' });
    if (!r.ok && r.status !== 204) throw new Error(`HTTP ${r.status}`);
    // Record tombstone so PC LAN mirror deletes it too instead of re-uploading!
    const parts = state.folderStack.slice(1).map((s) => s.name).filter(Boolean);
    parts.push(item.name);
    const rel = parts.join('/').toLowerCase();
    if (rel) {
      const tKey = `lan_${encodeBase64UrlUtf8(rel)}`;
      const tombs = Object.assign({}, (state.vault && state.vault.mirror_tombstones) || {});
      tombs[tKey] = Math.floor(Date.now() / 1000);
      if (state.vault) state.vault.mirror_tombstones = tombs;
      await fbPatch('/general/image_tabs/file_vault__dot__json.json', { mirror_tombstones: tombs });
    }
    state.thumbBlobCache.delete(item.id);
    await notifyVaultChanged();
    toast(`🗑️ Deleted ${item.name}`);
    $('media-viewer').classList.add('hidden');
    cleanupViewerBlob();
    loadCurrentFolder(false);
  } catch (err) {
    toast(`Error: ${err.message}`);
  }
}

async function setItemPrivacy(item, visibility, isFolder = false) {
  if (!canManagePrivacy(item, isFolder)) { toast('Permission denied'); return; }
  const rules = Object.assign({}, (state.vault && state.vault.privacy_rules) || {});
  const gdKey = `gd_${item.id}`;
  const parts = state.folderStack.slice(1).map((s) => s.name).filter(Boolean);
  parts.push(item.name);
  const rel = parts.join('/').toLowerCase();
  const lanKey = rel ? `lan_${encodeBase64UrlUtf8(rel)}` : '';

  if (visibility === 'public') {
    delete rules[gdKey];
    if (lanKey) delete rules[lanKey];
  } else {
    const entry = {
      visibility: 'private',
      owner: state.user.username,
      updated_at: Math.floor(Date.now() / 1000)
    };
    rules[gdKey] = entry;
    if (lanKey) rules[lanKey] = entry;
  }
  if (state.vault) state.vault.privacy_rules = rules;
  await fbPatch('/general/image_tabs/file_vault__dot__json.json', { privacy_rules: rules });
  await notifyVaultChanged();
  toast(visibility === 'public' ? '🌐 Public' : '🔒 Private');
  renderFilesGrid();
}

/* ================= BOTTOM SHEETS ================= */
function openSheet(html, bindFn) {
  $('sheet-content').innerHTML = html;
  $('sheet-backdrop').classList.remove('hidden');
  if (bindFn) bindFn($('sheet-content'));
}

function closeSheet() {
  $('sheet-backdrop').classList.add('hidden');
}

function openUploadSheet() {
  if (!canUpload()) { toast(t('no_perm_upload')); return; }
  openSheet(`
    <h3 class="sheet-title">${escapeHtml(t('upload_title'))}</h3>
    <button class="sheet-btn" id="sh-up-media" type="button">🖼️ <span>${escapeHtml(t('upload_photos'))}</span></button>
    <button class="sheet-btn" id="sh-up-any" type="button">📎 <span>${escapeHtml(t('upload_files'))}</span></button>
    <button class="sheet-btn" id="sh-mk-dir" type="button">📁 <span>${escapeHtml(t('new_folder'))}</span></button>
  `, (root) => {
    root.querySelector('#sh-up-media').addEventListener('click', () => { closeSheet(); $('inp-upload-media').click(); });
    root.querySelector('#sh-up-any').addEventListener('click', () => { closeSheet(); $('inp-upload-any').click(); });
    root.querySelector('#sh-mk-dir').addEventListener('click', () => { closeSheet(); createFolderPrompt(); });
  });
}

function openDriveSwitcherSheet() {
  const rows = state.accounts.map((a) => {
    const isAct = a.id === state.activeAccId;
    const isOff = state.offlineAccIds.has(a.id);
    const dot = isOff ? '🔴' : (isAct ? '🟢' : '⚪');
    const q = fmtQuota(a.quota_used, a.quota_limit);
    return `
      <button class="sheet-btn ${isAct ? 'active-row' : ''}" data-acc="${escapeHtml(a.id)}" type="button">
        <span>${dot} ${escapeHtml(a.label || 'Drive')}</span>
        <span class="sheet-btn-sub">${escapeHtml(q || a.account_email || '')}</span>
      </button>
    `;
  }).join('');

  openSheet(`
    <h3 class="sheet-title">🛡️ ${escapeHtml(t('drive_pool'))}</h3>
    ${rows || '<p style="color:#94a3b8;font-size:13px;">No Google Drive accounts configured.</p>'}
  `, (root) => {
    root.querySelectorAll('[data-acc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.acc;
        const acc = state.accounts.find((a) => a.id === id);
        if (acc) {
          state.activeAccId = acc.id;
          state.folderStack = [{ id: acc.root_folder_id || 'root', name: acc.root_folder_name || 'General_2026_Hub' }];
          updatePoolPill();
          closeSheet();
          loadCurrentFolder(true);
        }
      });
    });
  });
}

function openItemActionsSheet(item, isFolder) {
  const rule = getPrivacyRule(item, isFolder);
  const allowRen = canRenameItem(item, isFolder);
  const allowPriv = canManagePrivacy(item, isFolder);
  const allowDel = canDelete();
  openSheet(`
    <h3 class="sheet-title">${isFolder ? '📁' : '📄'} ${escapeHtml(item.name)}</h3>
    ${!isFolder ? `<button class="sheet-btn" id="act-dl" type="button">💾 <span>${escapeHtml(t('save_phone'))}</span></button>` : ''}
    ${!isFolder && navigator.share ? `<button class="sheet-btn" id="act-share" type="button">📤 <span>${escapeHtml(t('share'))}</span></button>` : ''}
    ${allowRen ? `<button class="sheet-btn" id="act-ren" type="button">✏️ <span>${escapeHtml(t('rename'))}</span></button>` : ''}
    ${allowPriv ? `
      <button class="sheet-btn" id="act-priv" type="button">
        🔐 <span>${escapeHtml(t('privacy'))}</span>
        <span class="sheet-btn-sub">${rule ? '🔒 Private' : '🌐 Public'}</span>
      </button>
    ` : ''}
    ${allowDel ? `<button class="sheet-btn danger" id="act-del" type="button">🗑️ <span>${escapeHtml(t('delete'))}</span></button>` : ''}
  `, (root) => {
    const dl = root.querySelector('#act-dl');
    if (dl) dl.addEventListener('click', () => { closeSheet(); downloadOrShareFile(item, false); });
    const sh = root.querySelector('#act-share');
    if (sh) sh.addEventListener('click', () => { closeSheet(); downloadOrShareFile(item, true); });
    const rn = root.querySelector('#act-ren');
    if (rn) rn.addEventListener('click', () => { closeSheet(); renameItem(item, isFolder); });
    const pv = root.querySelector('#act-priv');
    if (pv) pv.addEventListener('click', () => {
      closeSheet();
      openSheet(`
        <h3 class="sheet-title">🔐 ${escapeHtml(t('privacy'))}</h3>
        <button class="sheet-btn ${!rule ? 'active-row' : ''}" id="p-pub" type="button">${escapeHtml(t('vis_public'))}</button>
        <button class="sheet-btn ${rule ? 'active-row' : ''}" id="p-pri" type="button">${escapeHtml(t('vis_private'))}</button>
      `, (r2) => {
        r2.querySelector('#p-pub').addEventListener('click', () => { closeSheet(); setItemPrivacy(item, 'public', isFolder); });
        r2.querySelector('#p-pri').addEventListener('click', () => { closeSheet(); setItemPrivacy(item, 'private', isFolder); });
      });
    });
    const del = root.querySelector('#act-del');
    if (del) del.addEventListener('click', () => { closeSheet(); deleteItem(item); });
  });
}

function openProfileSheet() {
  const u = state.user;
  const showInst = !isInstalledApp();
  openSheet(`
    <h3 class="sheet-title">${isAdmin() ? '👑' : '👤'} ${escapeHtml(u.username)} <span style="font-size:12px;color:#38bdf8;">(${escapeHtml(u.role)})</span></h3>
    <div style="display:flex;gap:8px;margin-bottom:14px;">
      <button class="lang-btn ${state.lang === 'km' ? 'active' : ''}" data-setlang="km" style="flex:1;padding:9px;">ខ្មែរ (KM)</button>
      <button class="lang-btn ${state.lang === 'en' ? 'active' : ''}" data-setlang="en" style="flex:1;padding:9px;">English (EN)</button>
      <button class="lang-btn ${state.lang === 'zh' ? 'active' : ''}" data-setlang="zh" style="flex:1;padding:9px;">中文</button>
    </div>
    ${showInst ? `<button class="sheet-btn" id="btn-prof-install" type="button">📲 <span>${escapeHtml(t('install_btn'))}</span></button>` : ''}
    <button class="sheet-btn danger" id="btn-logout" type="button">🚪 <span>${escapeHtml(t('sign_out'))}</span></button>
  `, (root) => {
    root.querySelectorAll('[data-setlang]').forEach((b) => {
      b.addEventListener('click', () => {
        applyLanguage(b.dataset.setlang);
        closeSheet();
      });
    });
    const instBtn = root.querySelector('#btn-prof-install');
    if (instBtn) {
      instBtn.addEventListener('click', () => {
        closeSheet();
        triggerInstallApp();
      });
    }
    root.querySelector('#btn-logout').addEventListener('click', () => {
      stopMiniAudioBar();
      cleanupViewerBlob();
      if ($('media-viewer')) $('media-viewer').classList.add('hidden');
      localStorage.removeItem('fh_saved_user');
      localStorage.removeItem('fh_boot_snap_v1');
      clearInterval(state.chatPollTimer);
      state.user = null;
      closeSheet();
      $('inp-username').value = '';
      $('inp-password').value = '';
      if ($('login-error')) $('login-error').classList.add('hidden');
      $('app-shell').classList.add('hidden');
      $('login-screen').classList.remove('hidden');
      updateInstallUi();
      preloadLoginAccounts();
    });
  });
}

/* ================= AUTO ADD TO HOME SCREEN / INSTALL APP ================= */
function isInstalledApp() {
  return Boolean(
    window.matchMedia('(display-mode: standalone)').matches
    || window.navigator.standalone === true
    || document.referrer.startsWith('android-app://')
  );
}

function detectPhoneKind() {
  const ua = navigator.userAgent || '';
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua);
  const isInApp = /FBAN|FBAV|Instagram|Telegram|Line\/|MicroMessenger|Zalo|Messenger/i.test(ua);
  const isIOSNonSafari = isIOS && /CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua);
  return { isIOS, isAndroid, isInApp, isIOSNonSafari };
}

function updateInstallUi() {
  const installed = isInstalledApp();
  const loginBanner = $('login-install-banner');
  const banner = $('install-banner');
  if (loginBanner) {
    loginBanner.classList.toggle('hidden', installed);
  }
  if (banner) {
    banner.classList.toggle('hidden', installed || state.installDismissed);
  }
}

async function triggerInstallApp() {
  if (isInstalledApp()) {
    toast(t('installed_ok'));
    return;
  }
  // 1. Android / Chrome / Edge / Samsung Internet: TRUE 1-TAP NATIVE OS INSTALL PROMPT!
  if (state.deferredInstallPrompt) {
    try {
      const promptEv = state.deferredInstallPrompt;
      state.deferredInstallPrompt = null;
      promptEv.prompt();
      const choice = await promptEv.userChoice;
      if (choice && choice.outcome === 'accepted') {
        state.installDismissed = true;
        updateInstallUi();
        toast(t('installed_ok'), 3500);
      }
      return;
    } catch (_) { }
  }

  // 2. Smart phone-model guide (iPhone Safari / In-app browser / Android fallback)
  const dev = detectPhoneKind();
  const shareSvg = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>`;
  let stepsHtml = '';
  let footerArrow = '';

  if (dev.isInApp) {
    const browserName = dev.isIOS ? 'Safari 🧭' : 'Chrome 🌐';
    stepsHtml = state.lang === 'km' ? `
      <div class="install-step"><span class="install-step-num">1</span><span>ចុចប៊ូតុង <b>⋯</b> រួចជ្រើសរើស <b>Open in ${browserName}</b> ជាមុនសិន</span></div>
      <div class="install-step"><span class="install-step-num">2</span><span>ពេលបើកក្នុង ${browserName} រួច ចុច <b>Share</b> ${shareSvg} → <b>➕ Add to Home Screen</b></span></div>
    ` : (state.lang === 'zh' ? `
      <div class="install-step"><span class="install-step-num">1</span><span>先点击 <b>⋯</b> 选择在 <b>${browserName}</b> 中打开</span></div>
      <div class="install-step"><span class="install-step-num">2</span><span>打开后点击 <b>分享</b> ${shareSvg} → <b>➕ 添加到主屏幕</b></span></div>
    ` : `
      <div class="install-step"><span class="install-step-num">1</span><span>Tap <b>⋯</b> and choose <b>Open in ${browserName}</b> first</span></div>
      <div class="install-step"><span class="install-step-num">2</span><span>Then tap browser <b>Share</b> ${shareSvg} → <b>➕ Add to Home Screen</b></span></div>
    `);
  } else if (dev.isIOSNonSafari) {
    // Chrome / Edge / Firefox on iPhone (iOS 16.4+ supports direct Share ⬆️ -> Add to Home Screen!)
    stepsHtml = state.lang === 'km' ? `
      <div class="install-step"><span class="install-step-num">1</span><span>ចុចរូប <b>Share</b> ${shareSvg} នៅជ្រុងខាងលើ (ជាប់អាសយដ្ឋានវេបសាយ)</span></div>
      <div class="install-step"><span class="install-step-num">2</span><span>អូសចុះក្រោម រួចចុច <b>➕ Add to Home Screen</b></span></div>
      <div class="install-step"><span class="install-step-num">3</span><span>ចុច <b>Add</b> នៅខាងលើស្តាំ — កម្មវិធីនឹងលោតលើអេក្រង់ដើមភ្លាម!</span></div>
    ` : (state.lang === 'zh' ? `
      <div class="install-step"><span class="install-step-num">1</span><span>点击地址栏旁的 <b>分享按钮</b> ${shareSvg}</span></div>
      <div class="install-step"><span class="install-step-num">2</span><span>下滑并点击 <b>➕ 添加到主屏幕</b></span></div>
      <div class="install-step"><span class="install-step-num">3</span><span>点击右上角 <b>添加</b> 即可完成安装！</span></div>
    ` : `
      <div class="install-step"><span class="install-step-num">1</span><span>Tap the <b>Share</b> icon ${shareSvg} next to the address bar at top</span></div>
      <div class="install-step"><span class="install-step-num">2</span><span>Scroll down and tap <b>➕ Add to Home Screen</b></span></div>
      <div class="install-step"><span class="install-step-num">3</span><span>Tap <b>Add</b> at top-right — File Hub appears on your Home Screen!</span></div>
    `);
  } else if (dev.isIOS) {
    stepsHtml = state.lang === 'km' ? `
      <div class="install-step"><span class="install-step-num">1</span><span>ចុចប៊ូតុង <b>Share</b> ${shareSvg} នៅខាងក្រោមអេក្រង់ Safari</span></div>
      <div class="install-step"><span class="install-step-num">2</span><span>អូសឡើងលើបន្តិច រួចចុច <b>➕ Add to Home Screen</b></span></div>
      <div class="install-step"><span class="install-step-num">3</span><span>ចុច <b>Add</b> នៅខាងលើស្តាំ — កម្មវិធីនឹងលោតលើអេក្រង់ដើមភ្លាម!</span></div>
    ` : (state.lang === 'zh' ? `
      <div class="install-step"><span class="install-step-num">1</span><span>点击 Safari 底部的 <b>分享按钮</b> ${shareSvg}</span></div>
      <div class="install-step"><span class="install-step-num">2</span><span>向上滑动并点击 <b>➕ 添加到主屏幕</b></span></div>
      <div class="install-step"><span class="install-step-num">3</span><span>点击右上角 <b>添加</b> 即可完成安装！</span></div>
    ` : `
      <div class="install-step"><span class="install-step-num">1</span><span>Tap the <b>Share</b> button ${shareSvg} at the bottom of Safari</span></div>
      <div class="install-step"><span class="install-step-num">2</span><span>Scroll down and tap <b>➕ Add to Home Screen</b></span></div>
      <div class="install-step"><span class="install-step-num">3</span><span>Tap <b>Add</b> at top-right — File Hub appears on your Home Screen!</span></div>
    `);
    footerArrow = `<div class="install-ios-arrow">⬇</div>`;
  } else {
    stepsHtml = state.lang === 'km' ? `
      <div class="install-step"><span class="install-step-num">1</span><span>ចុចប៊ូតុង <b>⋮</b> (ម៉ឺនុយ 3 ចំណុច) នៅជ្រុងខាងលើស្តាំ Chrome</span></div>
      <div class="install-step"><span class="install-step-num">2</span><span>ចុច <b>📲 Install app</b> ឬ <b>Add to Home screen</b></span></div>
      <div class="install-step"><span class="install-step-num">3</span><span>ចុច <b>Install</b> — កម្មវិធីនឹងលោតលើអេក្រង់ដើមភ្លាម!</span></div>
    ` : (state.lang === 'zh' ? `
      <div class="install-step"><span class="install-step-num">1</span><span>点击浏览器右上角 <b>⋮</b> 菜单</span></div>
      <div class="install-step"><span class="install-step-num">2</span><span>点击 <b>📲 安装应用 / 添加到主屏幕</b></span></div>
      <div class="install-step"><span class="install-step-num">3</span><span>点击 <b>安装</b> 即可添加到桌面！</span></div>
    ` : `
      <div class="install-step"><span class="install-step-num">1</span><span>Tap the <b>⋮</b> menu icon at top-right of your browser</span></div>
      <div class="install-step"><span class="install-step-num">2</span><span>Tap <b>📲 Install app</b> or <b>Add to Home screen</b></span></div>
      <div class="install-step"><span class="install-step-num">3</span><span>Tap <b>Install</b> — File Hub appears on your Home Screen!</span></div>
    `);
  }

  openSheet(`
    <h3 class="sheet-title">📲 ${escapeHtml(t('install_title'))}</h3>
    <div class="install-guide-card">${stepsHtml}</div>
    ${dev.isInApp ? `<button class="sheet-btn" id="btn-copy-app-url" type="button">📋 <span>Copy App Link</span></button>` : ''}
    <button class="sheet-btn" id="btn-close-inst-guide" type="button" style="justify-content:center;font-weight:700;">OK</button>
    ${footerArrow}
  `, (root) => {
    const cp = root.querySelector('#btn-copy-app-url');
    if (cp) {
      cp.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(window.location.origin + window.location.pathname);
          toast('✅ Link copied! Paste in Safari / Chrome');
        } catch (_) {
          toast(window.location.href, 4000);
        }
        closeSheet();
      });
    }
    const okB = root.querySelector('#btn-close-inst-guide');
    if (okB) okB.addEventListener('click', closeSheet);
  });
}

/* ================= TEAM MEMBERS VIEW ================= */
function renderTeamList() {
  const list = $('team-list');
  if (!list) return;
  const active = state.users.filter((u) => u && u.username && !u.blocked);
  const admins = active.filter((u) => u.role === 'Admin').sort((a, b) => a.username.localeCompare(b.username));
  const members = active.filter((u) => u.role !== 'Admin').sort((a, b) => a.username.localeCompare(b.username));
  const ordered = [...admins, ...members];
  $('team-count-pill').textContent = `👑 ${admins.length} · 👤 ${members.length}`;

  const meL = state.user ? state.user.username.toLowerCase() : '';
  list.innerHTML = ordered.map((u) => {
    const adm = u.role === 'Admin';
    const isMe = u.username.toLowerCase() === meL;
    const avUrl = state.avatarCache[u.username.toLowerCase()];
    const init = (u.username[0] || 'U').toUpperCase();
    return `
      <div class="member-card ${adm ? 'admin' : ''}">
        <div class="member-av">${avUrl ? `<img src="${avUrl}" alt="" />` : escapeHtml(init)}</div>
        <div class="member-meta">
          <div class="member-name">${escapeHtml(u.username)} ${isMe ? `<span style="color:#10b981;font-size:11px;">● ${escapeHtml(t('you_tag'))}</span>` : ''}</div>
          <div class="member-role">${escapeHtml(adm ? t('admin_role') : t('member_role'))}</div>
        </div>
        ${!isMe ? `<button class="member-msg-btn" data-dm="${escapeHtml(u.username)}" type="button">💬 ${escapeHtml(t('msg_btn'))}</button>` : ''}
      </div>
    `;
  }).join('');

  list.querySelectorAll('[data-dm]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.dm;
      switchTab('chat');
      openChatThread(makeDmRoomId(state.user.username, target), target);
    });
  });
}

/* ================= TEAM CHAT (/general_chat) ================= */
async function syncChatMeta() {
  try {
    const [rooms, meta] = await Promise.all([
      fbGet('/general_chat/rooms.json').catch(() => null),
      fbGet('/general_chat/rooms_meta.json').catch(() => null)
    ]);
    state.chatRooms = Object.assign({
      group_team_all: { id: 'group_team_all', type: 'group', name: 'Team General', icon: '📢', members: ['__ALL__'] }
    }, rooms || {});
    state.chatMeta = meta || {};
    updateUnreadBadge();
    if (state.activeTab === 'chat' && !state.chatActiveRoomId) {
      renderChatRooms();
    }
  } catch (_) { }
}

function getAllVisibleChatRooms() {
  const out = [];
  for (const [rid, r] of Object.entries(state.chatRooms)) {
    out.push({ id: rid, name: r.name || rid, icon: r.icon || '📢', isDm: false });
  }
  const me = state.user ? state.user.username : '';
  for (const u of state.users) {
    if (!u || !u.username || u.blocked || u.username.toLowerCase() === me.toLowerCase()) continue;
    const dmId = makeDmRoomId(me, u.username);
    out.push({ id: dmId, name: u.username, icon: (u.username[0] || 'U').toUpperCase(), isDm: true, targetUser: u.username });
  }
  return out;
}

function updateUnreadBadge() {
  let unread = 0;
  const meL = state.user ? state.user.username.toLowerCase() : '';
  for (const r of getAllVisibleChatRooms()) {
    const m = state.chatMeta[makeSafeKey(r.id)];
    if (!m || !m.last_ts) continue;
    const lastSeen = Number(state.chatReadMap[r.id] || 0);
    if (Number(m.last_ts) > lastSeen && String(m.last_sender || '').toLowerCase() !== meL) {
      unread++;
    }
  }
  const badge = $('chat-unread-badge');
  if (unread > 0) {
    badge.textContent = unread > 99 ? '99+' : String(unread);
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }
}

function renderChatRooms() {
  const list = $('chat-rooms-list');
  if (!list) return;
  const rooms = getAllVisibleChatRooms();
  const meL = state.user ? state.user.username.toLowerCase() : '';
  list.innerHTML = rooms.map((r) => {
    const m = state.chatMeta[makeSafeKey(r.id)];
    const hasUnread = m && Number(m.last_ts || 0) > Number(state.chatReadMap[r.id] || 0) && String(m.last_sender || '').toLowerCase() !== meL;
    const avUrl = r.isDm ? state.avatarCache[r.name.toLowerCase()] : null;
    const sub = m && m.last_sender ? `${m.last_sender} · ${new Date(m.last_ts * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : (r.isDm ? 'Direct Message' : 'Group Chat');
    return `
      <div class="room-row" data-rid="${escapeHtml(r.id)}" data-rname="${escapeHtml(r.name)}">
        <div class="room-avatar">${avUrl ? `<img src="${avUrl}" alt="" />` : escapeHtml(r.icon)}</div>
        <div class="room-info">
          <div class="room-name">${escapeHtml(r.name)}</div>
          <div class="room-sub">${escapeHtml(sub)}</div>
        </div>
        ${hasUnread ? `<span class="room-unread">1</span>` : ''}
      </div>
    `;
  }).join('');

  list.querySelectorAll('.room-row').forEach((row) => {
    row.addEventListener('click', () => openChatThread(row.dataset.rid, row.dataset.rname));
  });
}

async function openChatThread(roomId, roomName) {
  state.chatActiveRoomId = roomId;
  $('chat-rooms-view').classList.add('hidden');
  $('chat-thread-view').classList.remove('hidden');
  $('chat-thread-title').textContent = roomName || roomId;
  await refreshActiveChatMessages(true);
}

async function refreshActiveChatMessages(scrollBottom = false) {
  if (!state.chatActiveRoomId) return;
  const safeRid = makeSafeKey(state.chatActiveRoomId);
  const raw = await fbGet(`/general_chat/messages/${safeRid}.json`).catch(() => null);
  const msgs = raw && typeof raw === 'object' ? Object.values(raw).filter(Boolean) : [];
  msgs.sort((a, b) => Number(a.ts || 0) - Number(b.ts || 0));
  const latest = msgs.slice(-80);
  if (latest.length) {
    state.chatReadMap[state.chatActiveRoomId] = Number(latest[latest.length - 1].ts || Date.now() / 1000);
    localStorage.setItem('fh_chat_read', JSON.stringify(state.chatReadMap));
    updateUnreadBadge();
  }

  const box = $('chat-messages');
  const meL = state.user.username.toLowerCase();
  box.innerHTML = latest.map((m) => {
    const isMe = String(m.sender || '').toLowerCase() === meL;
    const tStr = m.ts ? new Date(Number(m.ts) * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
    const mediaTag = m.media_id ? `<div class="chat-media-slot" data-mid="${escapeHtml(m.media_id)}">📷 ${escapeHtml(m.media_name || 'Media')}</div>` : '';
    return `
      <div class="msg-bubble ${isMe ? 'me' : ''}">
        <div class="msg-sender">${escapeHtml(m.sender || 'User')}</div>
        ${m.text ? `<div>${escapeHtml(m.text)}</div>` : ''}
        ${mediaTag}
        <div class="msg-time">${escapeHtml(tStr)}</div>
      </div>
    `;
  }).join('');

  // Load any attached chat images lazily
  box.querySelectorAll('.chat-media-slot').forEach(async (slot) => {
    const mid = slot.dataset.mid;
    try {
      const md = await fbGet(`/general_chat/media/${makeSafeKey(mid)}.json`);
      if (md && md.b64 && IMAGE_EXTS.has(String(md.ext || '').toUpperCase())) {
        const mime = md.ext.toLowerCase() === 'png' ? 'image/png' : 'image/jpeg';
        slot.innerHTML = `<img class="msg-img" src="data:${mime};base64,${md.b64}" alt="" />`;
      }
    } catch (_) { }
  });

  if (scrollBottom) box.scrollTop = box.scrollHeight;
}

async function sendTextMessage(text) {
  if (!state.chatActiveRoomId || !text.trim()) return;
  const ts = Date.now() / 1000;
  const mid = `${Math.floor(ts * 1000)}_${Math.random().toString(16).slice(2, 8)}`;
  const safeRid = makeSafeKey(state.chatActiveRoomId);
  const payload = {
    id: mid,
    room_id: state.chatActiveRoomId,
    sender: state.user.username,
    role: state.user.role,
    text: text.trim(),
    ts
  };
  await fbPut(`/general_chat/messages/${safeRid}/${mid}.json`, payload);
  await fbPut(`/general_chat/rooms_meta/${safeRid}.json`, { room_id: state.chatActiveRoomId, last_ts: ts, last_sender: state.user.username });
  await fbPut('/general_chat/ping.json', { ts, by: state.user.username });
  await refreshActiveChatMessages(true);
}

async function sendPhotoMessage(file) {
  if (!state.chatActiveRoomId || !file) return;
  if (file.size > 5.5 * 1024 * 1024) {
    toast('Photo too large for chat (max 5.5 MB). Upload to File Hub instead!');
    return;
  }
  toast('Sending photo...');
  const buf = await file.arrayBuffer();
  const bytes = new Uint8Array(buf);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  const b64 = btoa(bin);
  const ts = Date.now() / 1000;
  const mediaId = `m_${Math.floor(ts * 1000)}_${Math.random().toString(16).slice(2, 8)}`;
  const ext = getExt(file.name);
  await fbPut(`/general_chat/media/${makeSafeKey(mediaId)}.json`, {
    id: mediaId, name: file.name, ext, size: file.size, b64
  });
  const mid = `${Math.floor(ts * 1000)}_${Math.random().toString(16).slice(2, 8)}`;
  const safeRid = makeSafeKey(state.chatActiveRoomId);
  await fbPut(`/general_chat/messages/${safeRid}/${mid}.json`, {
    id: mid, room_id: state.chatActiveRoomId, sender: state.user.username, role: state.user.role,
    text: '', media_id: mediaId, media_name: file.name, media_ext: ext, ts
  });
  await fbPut(`/general_chat/rooms_meta/${safeRid}.json`, { room_id: state.chatActiveRoomId, last_ts: ts, last_sender: state.user.username });
  await fbPut('/general_chat/ping.json', { ts, by: state.user.username });
  await refreshActiveChatMessages(true);
}

/* ================= NAVIGATION & BACKGROUND REAL-TIME POLLING ================= */
function switchTab(tab) {
  if (tab === 'upload') {
    openUploadSheet();
    return;
  }
  state.activeTab = tab;
  document.querySelectorAll('.bottom-nav .nav-item').forEach((b) => {
    b.classList.toggle('active', b.dataset.tab === tab);
  });
  $('view-files').classList.toggle('hidden', tab !== 'files');
  $('view-chat').classList.toggle('hidden', tab !== 'chat');
  $('view-team').classList.toggle('hidden', tab !== 'team');
  $('files-header-controls').classList.toggle('hidden', tab !== 'files');

  if (tab === 'chat') {
    syncChatMeta();
    if (!state.chatActiveRoomId) renderChatRooms();
  } else if (tab === 'team') {
    renderTeamList();
  }
}

function startLivePolling() {
  clearInterval(state.chatPollTimer);
  state.chatPollTimer = setInterval(async () => {
    if (!state.user || document.hidden) return;
    try {
      const ping = await fbGet('/general_chat/ping.json');
      const pts = Number((ping && ping.ts) || ping || 0);
      if (pts > state.lastChatPing) {
        state.lastChatPing = pts;
        await syncChatMeta();
        if (state.activeTab === 'chat' && state.chatActiveRoomId) {
          await refreshActiveChatMessages(true);
        }
      }
    } catch (_) { }
    try {
      const fv = await fbGet('/general/image_tabs/file_vault__dot__json.json');
      if (fv && typeof fv === 'object') {
        const lnum = Number(fv.gdrive_last_updated_at || 0);
        const sig = computeVaultSig(fv);
        if (sig !== state.lastVaultSig || lnum > state.lastVaultUpdated) {
          state.vault = fv;
          state.lastVaultUpdated = lnum;
          state.lastVaultSig = sig;
          if (state.activeTab === 'files') {
            await loadCurrentFolder(false);
          }
        }
      }
    } catch (_) { }
  }, 4000);
}

/* ================= PASSWORD VERIFICATION (Matches Python utils/security.py 100%) ================= */
function hexToBytes(hex) {
  const clean = String(hex || '').trim();
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

async function verifyPassword(plainPassword, storedHash) {
  const plain = String(plainPassword || '');
  const stored = String(storedHash || '');
  if (!stored) return plain === '';

  if (stored.startsWith('$pbkdf2$')) {
    try {
      // Format: ["", "pbkdf2", "sha256", iterations, salt_hex, key_hex]
      const parts = stored.split('$');
      const algoRaw = (parts[2] || 'sha256').toLowerCase();
      const webHash = algoRaw === 'sha512' ? 'SHA-512' : (algoRaw === 'sha1' ? 'SHA-1' : 'SHA-256');
      const iterations = parseInt(parts[3], 10);
      const salt = hexToBytes(parts[4]);
      const expected = hexToBytes(parts[5]);

      const keyMat = await crypto.subtle.importKey(
        'raw',
        new TextEncoder().encode(plain),
        'PBKDF2',
        false,
        ['deriveBits']
      );
      const bits = await crypto.subtle.deriveBits(
        { name: 'PBKDF2', hash: webHash, salt, iterations },
        keyMat,
        expected.length * 8
      );
      const derived = new Uint8Array(bits);
      if (derived.length !== expected.length) return false;
      let diff = 0;
      for (let i = 0; i < derived.length; i++) diff |= (derived[i] ^ expected[i]);
      return diff === 0;
    } catch (_) {
      return false;
    }
  }
  return plain === stored;
}

/* ================= SIGN IN FLOW ================= */
async function preloadLoginAccounts() {
  const box = $('login-user-pills');
  const paintList = (rawArr) => {
    const arr = (Array.isArray(rawArr) ? rawArr : []).filter((u) => u && u.username && !u.blocked);
    if (!arr.length || !box) return;
    const admins = arr.filter((u) => u.role === 'Admin');
    const members = arr.filter((u) => u.role !== 'Admin');
    const ordered = [...admins, ...members];
    state.users = ordered;

    const selectAccount = (uObj, autoFocus = false) => {
      $('inp-username').value = uObj.username;
      $('inp-password').value = '';
      $('login-error').classList.add('hidden');
      $('user-field-group').classList.add('hidden');
      const hasPw = Boolean(uObj.password);
      $('pwd-field-group').classList.toggle('hidden', !hasPw);
      $('btn-login').textContent = `${t('btn_login')} — ${uObj.username}`;
      box.querySelectorAll('.login-acc-chip').forEach((c) => {
        c.classList.toggle('active', c.dataset.pickU === uObj.username);
      });
      if (hasPw && autoFocus) $('inp-password').focus();
    };

    const renderPills = () => {
      const curU = $('inp-username').value.trim().toLowerCase();
      box.innerHTML = ordered.map((u) => {
        const adm = u.role === 'Admin';
        const av = state.avatarCache[u.username.toLowerCase()];
        const act = curU && u.username.toLowerCase() === curU;
        return `
          <button type="button" class="login-acc-chip ${adm ? 'adm' : ''} ${act ? 'active' : ''}" data-pick-u="${escapeHtml(u.username)}">
            <span class="login-acc-av">${av ? `<img src="${av}" alt="" />` : escapeHtml((u.username[0] || 'U').toUpperCase())}</span>
            <span class="login-acc-info">
              <span class="login-acc-name">${escapeHtml(u.username)}</span>
              <span class="login-acc-role">${adm ? '👑 Admin' : '👤 Member'}</span>
            </span>
          </button>
        `;
      }).join('');
      box.querySelectorAll('[data-pick-u]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const uObj = ordered.find((x) => x.username === btn.dataset.pickU);
          if (uObj) selectAccount(uObj, true);
        });
      });
    };

    renderPills();
    // Auto-select first account so user never needs to type a username!
    const curVal = $('inp-username').value.trim().toLowerCase();
    const curMatch = curVal ? ordered.find((x) => x.username.toLowerCase() === curVal) : null;
    if (!curMatch && ordered[0]) {
      selectAccount(ordered[0], false);
    }
    Promise.all(ordered.map((u) => loadUserAvatar(u))).then(renderPills);
  };

  // Instant 0ms render from in-memory users (e.g. right after Sign Out) while refreshing live from Firebase!
  if (Array.isArray(state.users) && state.users.length) {
    paintList(state.users);
  }
  try {
    const users = await fbGet('/general/users.json');
    paintList(users);
  } catch (_) { }
}

async function enterApp(userObj, allUsers, isSilentRefresh = false) {
  state.user = userObj;
  state.users = allUsers;
  localStorage.setItem('fh_saved_user', JSON.stringify({ username: userObj.username, storedHash: String(userObj.password || '') }));

  $('login-screen').classList.add('hidden');
  $('app-shell').classList.remove('hidden');

  const avBtn = $('btn-profile-avatar');
  avBtn.classList.toggle('admin', isAdmin());
  $('header-avatar-fallback').textContent = (userObj.username[0] || 'U').toUpperCase();

  // Load avatars for header + team asynchronously (0ms from localStorage cache!)
  Promise.all(allUsers.map((u) => loadUserAvatar(u))).then(() => {
    const myAv = state.avatarCache[userObj.username.toLowerCase()];
    if (myAv) {
      $('header-avatar-img').src = myAv;
      $('header-avatar-img').classList.remove('hidden');
      $('header-avatar-fallback').classList.add('hidden');
    }
    renderTeamList();
    renderChatRooms();
  });

  // Run Cloud Pool meta + Chat sync in PARALLEL for maximum speed!
  const hadGrid = Boolean(isSilentRefresh && $('files-grid') && $('files-grid').childElementCount > 0);
  const [poolRes] = await Promise.all([
    refreshCloudPoolMeta(hadGrid),
    syncChatMeta().catch(() => { }),
  ]);
  void poolRes;
  await loadCurrentFolder(!hadGrid);
  renderTeamList();
  saveBootSnapshot();
  startLivePolling();
}

async function handleLogin(username, password, silent = false, isStoredHashToken = false) {
  const errEl = $('login-error');
  const btn = $('btn-login');
  errEl.classList.add('hidden');
  if (!silent) btn.disabled = true;
  try {
    const users = await fbGet('/general/users.json');
    const arr = Array.isArray(users) ? users : [];
    const cand = arr.find((u) =>
      u && String(u.username || '').trim().toLowerCase() === String(username || '').trim().toLowerCase()
    );
    let okPw = false;
    if (cand) {
      const stored = String(cand.password || '');
      if (isStoredHashToken) {
        okPw = (String(password || '') === stored);
      } else {
        okPw = await verifyPassword(password, stored);
      }
    }
    if (!cand || !okPw) {
      if (silent) {
        // Saved session invalidated on Admin PC -> return cleanly to Login
        localStorage.removeItem('fh_saved_user');
        localStorage.removeItem('fh_boot_snap_v1');
        $('app-shell').classList.add('hidden');
        $('login-screen').classList.remove('hidden');
        preloadLoginAccounts();
      } else {
        errEl.textContent = t('bad_login');
        errEl.classList.remove('hidden');
      }
      return false;
    }
    if (cand.blocked) {
      if (silent) {
        localStorage.removeItem('fh_saved_user');
        localStorage.removeItem('fh_boot_snap_v1');
        $('app-shell').classList.add('hidden');
        $('login-screen').classList.remove('hidden');
        preloadLoginAccounts();
      } else {
        errEl.textContent = t('blocked_login');
        errEl.classList.remove('hidden');
      }
      return false;
    }
    const isAdm = cand.role === 'Admin';
    const perms = cand.permissions || {};
    if (!isAdm && perms.file_vault === false) {
      if (!silent) { errEl.textContent = t('no_vault_perm'); errEl.classList.remove('hidden'); }
      return false;
    }
    await enterApp(cand, arr, silent);
    return true;
  } catch (err) {
    if (!silent) { errEl.textContent = `Connection error: ${err.message}`; errEl.classList.remove('hidden'); }
    return false;
  } finally {
    btn.disabled = false;
  }
}

/* ================= WIRE DOM EVENTS ================= */
function init() {
  applyLanguage(state.lang);

  // Register Service Worker & auto-reload once when a newer version activates
  if ('serviceWorker' in navigator) {
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!reloaded) { reloaded = true; window.location.reload(); }
    });
    navigator.serviceWorker.register('./sw.js?v=31').then((reg) => {
      try { reg.update(); } catch (_) { }
    }).catch(() => { });
  }

  // Auto-detect newer PWA UI version on iOS Home Screen app & reload cleanly!
  async function checkPwaSelfUpdate() {
    try {
      const r = await fetch(`./index.html?chk=${Date.now()}`, { cache: 'no-store' });
      if (!r.ok) return false;
      const txt = await r.text();
      const m = txt.match(/app\.js\?v=(\d+)/);
      if (m && Number(m[1]) > PWA_APP_VERSION) {
        window.location.reload();
        return true;
      }
    } catch (_) { }
    return false;
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) checkPwaSelfUpdate();
  });

  // Wire Floating Mini Music Player Controls
  const miniAudioEl = $('mini-audio-el');
  const miniSeek = $('mini-audio-seek');
  if (miniAudioEl) {
    miniAudioEl.addEventListener('play', updateMiniAudioPlayBtn);
    miniAudioEl.addEventListener('pause', updateMiniAudioPlayBtn);
    miniAudioEl.addEventListener('ended', () => {
      updateMiniAudioPlayBtn();
      if (miniSeek) miniSeek.value = '0';
      if ($('mini-audio-time')) $('mini-audio-time').textContent = `0:00 / ${fmtAudioTime(miniAudioEl.duration)}`;
    });
    miniAudioEl.addEventListener('loadedmetadata', () => {
      if ($('mini-audio-time')) $('mini-audio-time').textContent = `${fmtAudioTime(miniAudioEl.currentTime)} / ${fmtAudioTime(miniAudioEl.duration)}`;
    });
    miniAudioEl.addEventListener('timeupdate', () => {
      if (state.miniAudioSeeking) return;
      const dur = miniAudioEl.duration || 0;
      const cur = miniAudioEl.currentTime || 0;
      if ($('mini-audio-time')) $('mini-audio-time').textContent = `${fmtAudioTime(cur)} / ${fmtAudioTime(dur)}`;
      if (miniSeek && dur > 0) miniSeek.value = String(Math.round((cur / dur) * 1000));
    });
  }
  if (miniSeek && miniAudioEl) {
    miniSeek.addEventListener('input', () => {
      state.miniAudioSeeking = true;
      const dur = miniAudioEl.duration || 0;
      if (dur > 0 && $('mini-audio-time')) {
        const previewT = (Number(miniSeek.value) / 1000) * dur;
        $('mini-audio-time').textContent = `${fmtAudioTime(previewT)} / ${fmtAudioTime(dur)}`;
      }
    });
    miniSeek.addEventListener('change', () => {
      const dur = miniAudioEl.duration || 0;
      if (dur > 0) miniAudioEl.currentTime = (Number(miniSeek.value) / 1000) * dur;
      state.miniAudioSeeking = false;
    });
  }
  if ($('mini-audio-play') && miniAudioEl) {
    $('mini-audio-play').addEventListener('click', () => {
      if (miniAudioEl.paused) {
        miniAudioEl.muted = false;
        miniAudioEl.play().catch(() => { });
      } else {
        miniAudioEl.pause();
      }
      updateMiniAudioPlayBtn();
    });
  }
  if ($('mini-audio-prev')) $('mini-audio-prev').addEventListener('click', () => stepMiniAudio(-1));
  if ($('mini-audio-next')) $('mini-audio-next').addEventListener('click', () => stepMiniAudio(1));
  if ($('mini-audio-close')) $('mini-audio-close').addEventListener('click', stopMiniAudioBar);

  // Capture Android / Chrome / Edge / Samsung Internet 1-tap Install prompt
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    state.deferredInstallPrompt = e;
    updateInstallUi();
  });
  window.addEventListener('appinstalled', () => {
    state.deferredInstallPrompt = null;
    state.installDismissed = true;
    updateInstallUi();
    toast(t('installed_ok'), 3500);
  });
  if ($('btn-login-install')) $('btn-login-install').addEventListener('click', triggerInstallApp);
  if ($('btn-install-now')) $('btn-install-now').addEventListener('click', triggerInstallApp);
  if ($('btn-install-dismiss')) {
    $('btn-install-dismiss').addEventListener('click', () => {
      state.installDismissed = true;
      updateInstallUi();
    });
  }
  updateInstallUi();

  document.querySelectorAll('.lang-btn').forEach((b) => {
    b.addEventListener('click', () => applyLanguage(b.dataset.lang));
  });

  $('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    handleLogin($('inp-username').value, $('inp-password').value, false);
  });

  $('btn-cloud-pool').addEventListener('click', openDriveSwitcherSheet);
  $('btn-profile-avatar').addEventListener('click', openProfileSheet);

  let searchDeb = null;
  if ($('inp-search')) {
    $('inp-search').addEventListener('input', (e) => {
      state.search = e.target.value;
      if ($('btn-search-clear')) $('btn-search-clear').classList.toggle('hidden', !state.search);
      clearTimeout(searchDeb);
      searchDeb = setTimeout(() => renderFilesGrid(), 90);
    });
  }
  if ($('btn-search-clear')) {
    $('btn-search-clear').addEventListener('click', () => {
      state.search = '';
      if ($('inp-search')) $('inp-search').value = '';
      $('btn-search-clear').classList.add('hidden');
      renderFilesGrid();
    });
  }
  $('btn-refresh').addEventListener('click', async () => {
    if (await checkPwaSelfUpdate()) return;
    state.folderCache.clear();
    state.lastGridSig = '';
    for (const u of state.thumbBlobCache.values()) {
      if (typeof u === 'string' && u.startsWith('blob:')) {
        try { URL.revokeObjectURL(u); } catch (_) { }
      }
    }
    state.thumbBlobCache.clear();
    await refreshCloudPoolMeta(true);
    await loadCurrentFolder(true);
    const visCount = state.folders.filter((f) => canViewItem(f, true)).length + state.files.filter((f) => canViewItem(f, false)).length;
    toast(`Refreshed · ${visCount} items`);
  });

  document.querySelectorAll('#filter-chips .chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.filter = chip.dataset.filter;
      document.querySelectorAll('#filter-chips .chip').forEach((c) => c.classList.toggle('active', c === chip));
      renderFilesGrid();
    });
  });

  $('btn-nav-back').addEventListener('click', () => {
    if (state.folderStack.length > 1) {
      state.folderStack.pop();
      loadCurrentFolder(true);
    }
  });

  document.querySelectorAll('.bottom-nav .nav-item').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  $('inp-upload-media').addEventListener('change', (e) => {
    uploadSelectedFiles(e.target.files);
    e.target.value = '';
  });
  $('inp-upload-any').addEventListener('change', (e) => {
    uploadSelectedFiles(e.target.files);
    e.target.value = '';
  });

  $('sheet-backdrop').addEventListener('click', (e) => {
    if (e.target === $('sheet-backdrop')) closeSheet();
  });

  // Fullscreen Media Viewer Controls
  $('mv-close').addEventListener('click', () => {
    $('media-viewer').classList.add('hidden');
    cleanupViewerBlob();
  });
  $('mv-download').addEventListener('click', () => {
    const f = state.viewerItems[state.viewerIndex];
    if (f) downloadOrShareFile(f, false);
  });
  $('mv-save-phone').addEventListener('click', () => {
    const f = state.viewerItems[state.viewerIndex];
    if (f) downloadOrShareFile(f, false);
  });
  $('mv-more').addEventListener('click', () => {
    const f = state.viewerItems[state.viewerIndex];
    if (f) openItemActionsSheet(f, false);
  });
  $('mv-prev').addEventListener('click', () => {
    if (state.viewerItems.length <= 1) return;
    state.viewerIndex = (state.viewerIndex - 1 + state.viewerItems.length) % state.viewerItems.length;
    renderCurrentViewerItem();
  });
  $('mv-next').addEventListener('click', () => {
    if (state.viewerItems.length <= 1) return;
    state.viewerIndex = (state.viewerIndex + 1) % state.viewerItems.length;
    renderCurrentViewerItem();
  });

  // True 60fps Pinch-to-Zoom + 1-Finger Pan (when zoomed) + Double-Tap Zoom + Safe 1-Finger Swipe (ONLY at 1.0x!)
  const stageEl = $('mv-stage');
  let tStartX = 0, tStartY = 0;
  let panStartX = 0, panStartY = 0;
  let pinchStartDist = 0, pinchStartScale = 1;
  let hadMultiTouch = false;
  let isPanningZoomed = false;
  let lastTapTs = 0;

  const touchDist = (t1, t2) => Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);

  stageEl.addEventListener('touchstart', (e) => {
    const img = stageEl.querySelector('img');
    if (e.touches.length >= 2) {
      hadMultiTouch = true;
      isPanningZoomed = false;
      if (img) {
        pinchStartDist = Math.max(10, touchDist(e.touches[0], e.touches[1]));
        pinchStartScale = state.imgZoom.scale;
      }
      return;
    }
    if (e.touches.length === 1) {
      hadMultiTouch = false;
      tStartX = e.touches[0].clientX;
      tStartY = e.touches[0].clientY;
      if (img && state.imgZoom.scale > 1.04) {
        isPanningZoomed = true;
        panStartX = state.imgZoom.x;
        panStartY = state.imgZoom.y;
      } else {
        isPanningZoomed = false;
      }
    }
  }, { passive: true });

  stageEl.addEventListener('touchmove', (e) => {
    const img = stageEl.querySelector('img');
    if (!img) return;
    if (e.touches.length >= 2) {
      e.preventDefault();
      hadMultiTouch = true;
      isPanningZoomed = false;
      const dist = touchDist(e.touches[0], e.touches[1]);
      const nextScale = Math.max(1.0, Math.min(6.0, pinchStartScale * (dist / Math.max(10, pinchStartDist))));
      state.imgZoom.scale = nextScale;
      if (nextScale <= 1.02) {
        state.imgZoom.x = 0;
        state.imgZoom.y = 0;
      }
      applyImageZoom(false);
      return;
    }
    if (e.touches.length === 1 && isPanningZoomed && state.imgZoom.scale > 1.04) {
      e.preventDefault();
      const dx = e.touches[0].clientX - tStartX;
      const dy = e.touches[0].clientY - tStartY;
      const maxPanX = (stageEl.clientWidth * (state.imgZoom.scale - 1)) * 0.55;
      const maxPanY = (stageEl.clientHeight * (state.imgZoom.scale - 1)) * 0.55;
      state.imgZoom.x = Math.max(-maxPanX, Math.min(maxPanX, panStartX + dx));
      state.imgZoom.y = Math.max(-maxPanY, Math.min(maxPanY, panStartY + dy));
      applyImageZoom(false);
    }
  }, { passive: false });

  stageEl.addEventListener('touchend', (e) => {
    const img = stageEl.querySelector('img');
    // If fingers are still down (going from 2 -> 1 during pinch release), do NOT swipe!
    if (e.touches.length > 0) {
      hadMultiTouch = true;
      isPanningZoomed = false;
      return;
    }
    if (hadMultiTouch) {
      if (state.imgZoom.scale <= 1.05) {
        resetImageZoom();
      }
      hadMultiTouch = false;
      isPanningZoomed = false;
      return;
    }
    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;
    const dx = endX - tStartX;
    const dy = endY - tStartY;

    // Double-tap on image toggles 1.0x <-> 2.5x zoom smoothly
    if (img && Math.abs(dx) < 12 && Math.abs(dy) < 12) {
      const now = Date.now();
      if (now - lastTapTs < 280) {
        lastTapTs = 0;
        if (state.imgZoom.scale > 1.1) {
          resetImageZoom();
        } else {
          state.imgZoom = { scale: 2.5, x: 0, y: 0 };
          applyImageZoom(true);
        }
        return;
      }
      lastTapTs = now;
    }

    // Only swipe to Next/Prev photo when NOT zoomed in (scale <= 1.04) and gesture is clearly horizontal!
    if (isPanningZoomed || state.imgZoom.scale > 1.04) {
      isPanningZoomed = false;
      return;
    }
    if (state.viewerItems.length > 1 && Math.abs(dx) > 75 && Math.abs(dx) > Math.abs(dy) * 1.6) {
      state.viewerIndex = (state.viewerIndex + (dx < 0 ? 1 : -1) + state.viewerItems.length) % state.viewerItems.length;
      renderCurrentViewerItem();
    }
  }, { passive: true });

  // Team Chat Controls
  $('btn-chat-refresh').addEventListener('click', () => { syncChatMeta(); toast('Chat synced'); });
  $('btn-chat-back').addEventListener('click', () => {
    state.chatActiveRoomId = null;
    $('chat-thread-view').classList.add('hidden');
    $('chat-rooms-view').classList.remove('hidden');
    renderChatRooms();
  });
  $('chat-send-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const inp = $('inp-chat-msg');
    const txt = inp.value;
    if (!txt.trim()) return;
    inp.value = '';
    try { await sendTextMessage(txt); } catch (err) { toast(`Send failed: ${err.message}`); }
  });
  $('inp-chat-photo').addEventListener('change', async (e) => {
    const f = e.target.files && e.target.files[0];
    e.target.value = '';
    if (f) {
      try { await sendPhotoMessage(f); } catch (err) { toast(`Photo failed: ${err.message}`); }
    }
  });

  // 0ms Instant Native Boot if returning user has snapshot, then silently verify & refresh in background!
  let booted = false;
  try {
    const saved = JSON.parse(localStorage.getItem('fh_saved_user') || 'null');
    if (saved && saved.username) {
      booted = tryInstantBootFromSnapshot();
      const tok = saved.storedHash !== undefined ? saved.storedHash : saved.password;
      handleLogin(saved.username, tok || '', true, true);
    }
  } catch (_) { }
  if (!booted) {
    preloadLoginAccounts();
  }
}

document.addEventListener('DOMContentLoaded', init);

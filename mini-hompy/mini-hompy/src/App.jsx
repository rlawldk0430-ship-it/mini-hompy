import { useState, useEffect, useRef } from "react";

const ADMIN_PASSWORD = "teacher2024";

const EMOTICONS = [
  "🌸","💕","✨","🎀","🌈","💫","🍓","🌺","💖","🦋",
  "🌙","⭐","🎶","🍑","🌻","💝","🎠","🍒","🌷","💗",
  "😊","😄","🥰","😍","🤗","😜","😎","🥺","😭","😂",
  "🙈","🐱","🐰","🦊","🐻","🐼","🐸","🐶","🦄","🍰",
  "🎂","🧁","🍭","🍬","🎵","🎸","🎨","📷","💌","🎁",
  "🎈","🎉","🎊","🏆","💎","🌟","🔥","🍀","🌊","🦁",
];

const SPECIAL_CHARS = [
  "♡","♥","★","☆","♪","♫","✿","❀","◆","◇",
  "▲","△","●","○","■","□","※","∞","☀","☁",
  "☂","☃","✉","☎","✂","✏","♦","♣","♠","♘",
  "『","』","【","】","〔","〕","《","》","〜","・",
  "ㅠㅠ","ㅎㅎ","ㄷㄷ","ㅋㅋ","ㅇㅇ","ㄱㄱ","ㅜㅜ","ㅠ","~","~~",
];

const KAOMOJI = {
  "해피 ◡̎": [
    "◡̎","ヾ(๑''๑)ﾉﾞ","( ˶˙° ˙ ˶)⑉♥","⸜( ᵒ̴̶̷͈ᗜᵒ̴̶̷͈ )⸝",
    "｡ﾟ･｡ﾟᐠ( ᐢ ᵕ ᐢ )ᐟ｡ﾟ･｡ﾟ","⌯･3·⌯ಣ","꒰⑅◡̎ ꒱𓈒𓏸","⊹꒰⍢⑅ ꒱꙳",
    "｡·͜·｡","♪˞͛◖₍ᐢ. ̫.ᐢ₎◗˞͛♪","- ̗̀( ˶'ᵕ'˶) ̖́-",
    "ꧦ𐅁𐀸𐋠𛰙᭜𖫴𖫰𖫱𖫳𖫲𖫲𖫳𖫴𖫰𖫱꛰ﯩᩝ︪᭜𖫴𖫰𖫱𖫳𖫲𖫲𖫳𖫴𖫰𖫱꛰ީᩝ𛰚っ ≡ ♡",
    "☀︎ ꒰◡̈ ꒱◡̈ ꒱◡̈ ꒱◞ ̑̑","♡⸜(ˆᗜˆ˵ )⸝♡","ヾ꒰ྀི *ˊᵕˋ ꒱ྀིﾉ",
    "ꊞ ʕ⁰̈ʕ⁰̈ʔ ⁼³","𓂂 ꒰ ᐧ༚̮ᐧ ꒱ᐧ༚̮ᐧ ꒱ ꙳","♡⁺◟(●˙▾˙●)◞⁺♡",
    "٩(*´ᗜ`)ㅅ(ˊᗜˋ*)و",
  ],
  "화이팅 ✧": [
    "꒰ง'̀꒳'́꒱ง ✧","(ง︡'-'︠)ง","ദ്ദി •⤙• )","(＊'͜' )ʕ𐭩",
    "( ദ്ദി ˙ᗜ˙ )","( ‎¨̮ )و✧","੭ ᐕ)੭","꙳꒰ ੭ ˃̶̀·̮˂̶́꒱੭ ⊹",
    "⊹ ✧⁺⸜₍ᐢ.𓂂.ᐢ₎⸝⁺✧","٩(ˊᗜˋ*)و","(╯✧▽✧)╯",
  ],
  "부끄 ෆ": [
    "𐔌՞ ܸ.ˬ.ܸ՞𐦯","✧ ݂Ꮚ݁ ⷭ⸝⸝ʚ̴̶̷̷ · ʚ̴̶̷̷⸝⸝՞𐦯˚ ݂𓂂",
    "(՞ ᵒ̴̶̷̤-ᵒ̴̶̷̤՞)","ෆ•͈ᴗ•͈ෆ","- ̗̀(⌯ˊᗜˋ⌯) ̖́-","(⸝⸝⍢⸝⸝) ෆ",
  ],
  "화남 ꐦ": [
    "ꐦ≖ ≖","ʕ ҂ •̻̀•́ ʔ","ʕ•̀⤙•́ ʔ","₍ᐢꙬᐢ₎",
    "₍՞-.-՞₎˖ ࣪⊹ ⊹","( ｰ̀֊ｰ́ )✧","･̀߸･́","٩( Ӧ̆ )و",
  ],
  "놀람 ꙭ": [
    "𖦹ࡇ𖦹.ᐟ.ᐟ.ᐟ","!!ʕ•'╻'•","( ꙭ )‪‪.ᐟ.ᐟ","\\(⊙⊙;)/",
    "꒳ᵒ꒳ᵎᵎ","₍՞･•･՞₎","‧˚₊*̥(* ⁰̷̴͈꒨⁰̷̴͈)‧˚₊*̥","∑ᔪ(°ᐤ°;)ᔭ",
    "( ૦هᐤ )!",
  ],
};

const PICKER_TABS = [
  { id: "emoji",   label: "😊 이모지" },
  { id: "special", label: "✿ 특수문자" },
  ...Object.keys(KAOMOJI).map(k => ({ id: k, label: k })),
];

// ── localStorage 헬퍼 ──────────────────────────────────
function lsGet(key) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : null; } catch { return null; }
}
function lsSet(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

// ── 이미지 압축 ────────────────────────────────────────
function compressImage(file, maxW = 800) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const scale = Math.min(1, maxW / img.width);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.72));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}
function compressAvatar(file) { return compressImage(file, 160); }

function pad(n) { return String(n).padStart(2, "0"); }
function fmt(ts) {
  const d = new Date(ts);
  return `${d.getFullYear()}.${pad(d.getMonth()+1)}.${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

// ── 색상 & 스타일 ──────────────────────────────────────
const colors = {
  bg: "#FFF0F5", card: "rgba(255,255,255,0.88)",
  pink: "#FF69B4", lightPink: "#FFB6C1",
  mauve: "#C06080", darkMauve: "#8B4B6B", mutedMauve: "#D4A0B5",
  inputBg: "#FFF8FA", secretBg: "#FFF0FF", tagBg: "#FFE8F0",
};

const s = {
  wrap: {
    minHeight: "100vh",
    background: `linear-gradient(150deg, ${colors.bg} 0%, #FFE4E1 45%, #FFF5EE 100%)`,
    fontFamily: "'Apple SD Gothic Neo', 'Malgun Gothic', 'Noto Sans KR', sans-serif",
    display: "flex", flexDirection: "column", alignItems: "center",
    padding: "16px 12px 60px",
  },
  card: {
    background: colors.card, borderRadius: "22px",
    border: `2px solid ${colors.lightPink}`,
    padding: "18px 16px", width: "100%", maxWidth: "560px",
    marginBottom: "12px", boxShadow: "0 4px 24px rgba(255,150,180,0.12)",
    boxSizing: "border-box",
  },
  input: {
    width: "100%", padding: "12px 14px", borderRadius: "14px",
    border: `2px solid #FFD0DC`, outline: "none", fontSize: "16px",
    background: colors.inputBg, color: colors.darkMauve,
    boxSizing: "border-box", fontFamily: "inherit",
    WebkitAppearance: "none", appearance: "none",
  },
  label: { fontSize: "14px", fontWeight: "700", color: colors.mauve, marginBottom: "8px", display: "block" },
  btnPrimary: {
    padding: "0 22px", minHeight: "44px", borderRadius: "22px", border: "none",
    cursor: "pointer", fontWeight: "700", fontSize: "15px",
    background: `linear-gradient(135deg, ${colors.lightPink}, ${colors.pink})`,
    color: "white", fontFamily: "inherit", touchAction: "manipulation",
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  btnGhost: {
    padding: "0 14px", minHeight: "44px", borderRadius: "22px",
    border: `2px dashed ${colors.lightPink}`, cursor: "pointer",
    fontWeight: "700", fontSize: "14px", background: "transparent",
    color: colors.mauve, fontFamily: "inherit", touchAction: "manipulation",
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  btnSecondary: {
    padding: "0 16px", minHeight: "44px", borderRadius: "22px", border: "none",
    cursor: "pointer", fontWeight: "700", fontSize: "15px",
    background: colors.tagBg, color: colors.mauve, fontFamily: "inherit",
    touchAction: "manipulation", display: "flex", alignItems: "center", justifyContent: "center",
  },
  btnDanger: {
    padding: "0 12px", minHeight: "36px", borderRadius: "12px", border: "none",
    cursor: "pointer", fontSize: "12px", background: "#FFE8F0", color: "#D06080",
    fontFamily: "inherit", touchAction: "manipulation",
    display: "flex", alignItems: "center", justifyContent: "center",
  },
};

// ── 컴포넌트 ───────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("login");
  const [currentUser, setCurrentUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState({});
  const [loading, setLoading] = useState(true);

  const [loginNick, setLoginNick] = useState("");
  const [loginError, setLoginError] = useState("");
  const [regNick, setRegNick] = useState("");
  const [regReal, setRegReal] = useState("");
  const [regPic, setRegPic] = useState(null);
  const [regError, setRegError] = useState("");
  const [adminPw, setAdminPw] = useState("");
  const [adminError, setAdminError] = useState("");

  const [postContent, setPostContent] = useState("");
  const [postImage, setPostImage] = useState(null);
  const [postSecret, setPostSecret] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [pickerTab, setPickerTab] = useState("emoji");
  const [adminTab, setAdminTab] = useState("posts");
  const [expandedImg, setExpandedImg] = useState(null);

  const textareaRef = useRef(null);
  const postImgRef = useRef(null);

  useEffect(() => {
    const p = lsGet("hompy_posts"); if (p) setPosts(p);
    const u = lsGet("hompy_users"); if (u) setUsers(u);
    setLoading(false);
  }, []);

  function saveUsers(u) { setUsers(u); lsSet("hompy_users", u); }
  function savePosts(p) { setPosts(p); lsSet("hompy_posts", p); }

  function handleLogin() {
    const nick = loginNick.trim();
    if (!nick) { setLoginError("닉네임을 입력해주세요 ♡"); return; }
    if (nick === "선생님") { setScreen("adminLogin"); setLoginError(""); return; }
    if (users[nick]) { setCurrentUser({ nickname: nick, ...users[nick] }); setScreen("main"); }
    else { setRegNick(nick); setRegReal(""); setRegPic(null); setRegError(""); setScreen("register"); }
    setLoginError("");
  }

  function handleRegister() {
    if (!regNick.trim()) { setRegError("닉네임을 입력해주세요!"); return; }
    if (!regReal.trim()) { setRegError("실명을 꼭 입력해주세요 (선생님께만 보여요 🔒)"); return; }
    if (regNick === "선생님") { setRegError("이 닉네임은 사용할 수 없어요!"); return; }
    if (users[regNick]) { setRegError("이미 사용 중인 닉네임이에요 ㅠㅠ"); return; }
    const nu = { realName: regReal.trim(), profilePic: regPic, createdAt: Date.now() };
    saveUsers({ ...users, [regNick]: nu });
    setCurrentUser({ nickname: regNick, ...nu });
    setScreen("main");
  }

  function handleAdminLogin() {
    if (adminPw === ADMIN_PASSWORD) {
      setIsAdmin(true); setCurrentUser({ nickname: "선생님", realName: "선생님", profilePic: null });
      setAdminError(""); setScreen("main");
    } else { setAdminError("비밀번호가 틀렸어요 ㅠㅠ"); }
  }

  function handlePost() {
    if (!postContent.trim() && !postImage) return;
    savePosts([{
      id: Date.now().toString(), nickname: currentUser.nickname,
      profilePic: currentUser.profilePic, content: postContent.trim(),
      image: postImage, isSecret: postSecret, createdAt: Date.now(),
    }, ...posts]);
    setPostContent(""); setPostImage(null); setPostSecret(false); setShowPicker(false);
  }

  function handleDelete(id) { savePosts(posts.filter(p => p.id !== id)); }

  function handleDeleteUser(nick) {
    const nu = { ...users }; delete nu[nick]; saveUsers(nu);
  }

  function insertChar(ch) {
    const ta = textareaRef.current;
    if (ta) {
      const s2 = ta.selectionStart, e2 = ta.selectionEnd;
      setPostContent(postContent.slice(0, s2) + ch + postContent.slice(e2));
      setTimeout(() => { ta.selectionStart = ta.selectionEnd = s2 + ch.length; }, 0);
    } else { setPostContent(c => c + ch); }
  }

  function canSee(post) {
    if (!post.isSecret) return true;
    if (isAdmin) return true;
    return currentUser?.nickname === post.nickname;
  }
  function canDelete(post) { return isAdmin || currentUser?.nickname === post.nickname; }

  async function handleAvatarChange(e, setter) {
    const file = e.target.files[0]; if (!file) return;
    setter(await compressAvatar(file));
  }

  async function handleUpdatePic(e) {
    const file = e.target.files[0]; if (!file || !currentUser || isAdmin) return;
    const compressed = await compressAvatar(file);
    const nu = { ...users, [currentUser.nickname]: { ...users[currentUser.nickname], profilePic: compressed } };
    saveUsers(nu);
    setCurrentUser(u => ({ ...u, profilePic: compressed }));
  }

  async function handlePostImageChange(e) {
    const file = e.target.files[0]; if (!file) return;
    setPostImage(await compressImage(file, 800));
  }

  const Avatar = ({ user, size = 44, isTeacher = false }) => (
    <div style={{
      width: size, height: size, borderRadius: "50%", flexShrink: 0,
      background: user?.profilePic ? `url(${user.profilePic}) center/cover no-repeat` : `linear-gradient(135deg, #FFD0DC, ${colors.lightPink})`,
      border: `2px solid ${colors.lightPink}`,
      display: "flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.44,
    }}>
      {!user?.profilePic && (isTeacher ? "👩‍🏫" : "🐱")}
    </div>
  );

  function pickerItems() {
    if (pickerTab === "emoji") return { items: EMOTICONS, isEmoji: true };
    if (pickerTab === "special") return { items: SPECIAL_CHARS, isEmoji: false };
    return { items: KAOMOJI[pickerTab] || [], isEmoji: false };
  }

  if (loading) return (
    <div style={{ ...s.wrap, justifyContent: "center", alignItems: "center" }}>
      <div style={{ fontSize: "48px", marginBottom: "12px" }}>🌸</div>
      <p style={{ color: colors.mauve, fontSize: "16px" }}>로딩 중... ✨</p>
    </div>
  );

  // ── 로그인 ─────────────────────────────────────────────
  if (screen === "login") return (
    <div style={s.wrap}>
      <div style={{ textAlign: "center", fontSize: "36px", margin: "12px 0 6px", letterSpacing: "4px" }}>🌸✨🌸</div>
      <h1 style={{ margin: "0 0 4px", fontSize: "24px", color: colors.mauve, fontWeight: "900", textAlign: "center" }}>1학년 2반 미니홈피</h1>
      <p style={{ margin: "0 0 22px", color: "#E8889C", fontSize: "14px", textAlign: "center" }}>♡ 우리들만의 아늑한 공간 ♡</p>
      <div style={s.card}>
        <label style={s.label}>닉네임으로 입장하기 ✿</label>
        <input style={s.input} value={loginNick} onChange={e => setLoginNick(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()} placeholder="닉네임 입력 (처음이면 회원가입!)" maxLength={20} enterKeyHint="go" autoComplete="off" />
        {loginError && <p style={{ color: colors.pink, fontSize: "14px", margin: "8px 0 0" }}>{loginError}</p>}
        <button style={{ ...s.btnPrimary, width: "100%", marginTop: "14px" }} onClick={handleLogin}>입장하기 ♡</button>
        <p style={{ fontSize: "13px", color: colors.mutedMauve, margin: "14px 0 0", textAlign: "center", lineHeight: "1.8" }}>✿ 처음 오시는 분은 회원가입 후 입장돼요</p>
      </div>
      <div style={{ textAlign: "center", color: colors.mutedMauve, fontSize: "18px", letterSpacing: "3px", marginTop: "4px" }}>꒰ᵕ̤༚ᵕ̤꒱✨</div>
    </div>
  );

  // ── 회원가입 ───────────────────────────────────────────
  if (screen === "register") return (
    <div style={s.wrap}>
      <div style={{ fontSize: "40px", textAlign: "center", marginBottom: "8px" }}>🎀</div>
      <h2 style={{ margin: "0 0 4px", color: colors.mauve, fontSize: "20px", textAlign: "center" }}>처음 오셨나요? 반가워요!</h2>
      <p style={{ margin: "0 0 18px", color: "#E8889C", fontSize: "14px", textAlign: "center" }}>프로필을 설정해주세요 ✨</p>
      <div style={s.card}>
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <div style={{ width: "88px", height: "88px", borderRadius: "50%", background: regPic ? `url(${regPic}) center/cover no-repeat` : `linear-gradient(135deg, #FFD0DC, ${colors.lightPink})`, margin: "0 auto 12px", border: `3px solid ${colors.lightPink}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "38px" }}>
            {!regPic && "🐱"}
          </div>
          <div style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
            <label style={{ cursor: "pointer" }}>
              <span style={{ ...s.btnGhost, fontSize: "13px", display: "inline-flex", alignItems: "center", padding: "0 14px" }}>📷 사진 업로드</span>
              <input type="file" accept="image/*" style={{ display: "none" }} onChange={e => handleAvatarChange(e, setRegPic)} />
            </label>
            {regPic && <button onClick={() => setRegPic(null)} style={s.btnDanger}>삭제</button>}
          </div>
        </div>
        <div style={{ marginBottom: "16px" }}>
          <label style={s.label}>닉네임 ★</label>
          <input style={s.input} value={regNick} onChange={e => setRegNick(e.target.value)} maxLength={15} placeholder="귀여운 닉네임으로 설정해요" enterKeyHint="next" autoComplete="off" />
        </div>
        <div style={{ marginBottom: "16px" }}>
          <label style={s.label}>실명 ★ (선생님께만 보여요 🔒)</label>
          <input style={s.input} value={regReal} onChange={e => setRegReal(e.target.value)} maxLength={10} placeholder="실제 이름" enterKeyHint="done" autoComplete="off" />
        </div>
        {regError && <p style={{ color: colors.pink, fontSize: "14px", margin: "0 0 10px" }}>{regError}</p>}
        <div style={{ display: "flex", gap: "10px" }}>
          <button style={s.btnSecondary} onClick={() => setScreen("login")}>← 뒤로</button>
          <button style={{ ...s.btnPrimary, flex: 1 }} onClick={handleRegister}>가입하기 ♡</button>
        </div>
      </div>
    </div>
  );

  // ── 관리자 로그인 ──────────────────────────────────────
  if (screen === "adminLogin") return (
    <div style={s.wrap}>
      <div style={{ fontSize: "40px", textAlign: "center", marginBottom: "8px" }}>🔑</div>
      <h2 style={{ margin: "0 0 18px", color: colors.mauve, textAlign: "center" }}>관리자 로그인</h2>
      <div style={s.card}>
        <label style={s.label}>관리자 비밀번호</label>
        <input type="password" style={s.input} value={adminPw} onChange={e => setAdminPw(e.target.value)} onKeyDown={e => e.key === "Enter" && handleAdminLogin()} placeholder="비밀번호를 입력하세요" enterKeyHint="go" />
        {adminError && <p style={{ color: colors.pink, fontSize: "14px", margin: "8px 0 0" }}>{adminError}</p>}
        <div style={{ display: "flex", gap: "10px", marginTop: "16px" }}>
          <button style={s.btnSecondary} onClick={() => setScreen("login")}>← 뒤로</button>
          <button style={{ ...s.btnPrimary, flex: 1 }} onClick={handleAdminLogin}>입장 🔑</button>
        </div>
      </div>
    </div>
  );

  // ── 메인 ───────────────────────────────────────────────
  const visiblePosts = posts.filter(canSee);
  const secretCount = isAdmin ? posts.filter(p => p.isSecret).length : 0;
  const { items: picItems, isEmoji } = pickerItems();

  return (
    <div style={s.wrap}>
      {expandedImg && (
        <div onClick={() => setExpandedImg(null)} style={{ position: "fixed", inset: 0, zIndex: 999, background: "rgba(0,0,0,0.85)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
          <img src={expandedImg} alt="" style={{ maxWidth: "100%", maxHeight: "90vh", borderRadius: "16px", objectFit: "contain" }} />
          <div style={{ position: "absolute", top: "16px", right: "20px", fontSize: "28px", color: "white", cursor: "pointer" }}>✕</div>
        </div>
      )}

      {/* 헤더 */}
      <div style={{ ...s.card, textAlign: "center" }}>
        <div style={{ fontSize: "28px", marginBottom: "4px" }}>🌸 💕 🌸</div>
        <h1 style={{ margin: "0 0 4px", fontSize: "21px", color: colors.mauve, fontWeight: "900" }}>1학년 2반 미니홈피</h1>
        <p style={{ margin: "0 0 14px", fontSize: "13px", color: "#E8889C" }}>♡ 우리들만의 아늑한 공간 ♡</p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            {isAdmin ? (
              <div style={{ width: "44px", height: "44px", borderRadius: "50%", background: `linear-gradient(135deg, #FFD0DC, ${colors.lightPink})`, border: `2px solid ${colors.lightPink}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px" }}>👩‍🏫</div>
            ) : (
              <label style={{ cursor: "pointer", position: "relative", display: "block" }}>
                <Avatar user={currentUser} size={44} />
                <div style={{ position: "absolute", bottom: 0, right: 0, background: colors.pink, borderRadius: "50%", width: "18px", height: "18px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", color: "white", border: "2px solid white" }}>📷</div>
                <input type="file" accept="image/*" style={{ display: "none" }} onChange={handleUpdatePic} />
              </label>
            )}
            <div>
              <div style={{ fontWeight: "700", color: colors.mauve, fontSize: "15px" }}>
                {currentUser?.nickname}{isAdmin && <span style={{ fontSize: "12px", color: colors.mutedMauve }}> 👩‍🏫 관리자</span>}
              </div>
              {!isAdmin && <div style={{ fontSize: "11px", color: colors.mutedMauve }}>사진 눌러서 변경</div>}
            </div>
          </div>
          <button style={{ ...s.btnGhost, fontSize: "13px", padding: "0 14px", whiteSpace: "nowrap" }} onClick={() => { setCurrentUser(null); setIsAdmin(false); setScreen("login"); setLoginNick(""); }}>로그아웃</button>
        </div>

        {isAdmin && (
          <div style={{ marginTop: "14px", padding: "12px", background: "#FFF0F5", borderRadius: "14px", border: "1.5px dashed #FFB6C1", textAlign: "left" }}>
            <div style={{ display: "flex", gap: "8px", marginBottom: "10px" }}>
              {["posts", "students"].map(tab => (
                <button key={tab} onClick={() => setAdminTab(tab)} style={{ ...(adminTab === tab ? s.btnPrimary : s.btnSecondary), fontSize: "13px", minHeight: "38px", padding: "0 14px" }}>
                  {tab === "posts" ? `📋 게시글 ${posts.length}` : `👥 학생 ${Object.keys(users).length}`}
                </button>
              ))}
            </div>
            {adminTab === "posts" && <p style={{ margin: 0, fontSize: "13px", color: colors.mauve }}>전체 {posts.length}개 | 비밀글 {secretCount}개 | 공개 {posts.length - secretCount}개</p>}
            {adminTab === "students" && (
              Object.keys(users).length === 0
                ? <p style={{ margin: 0, fontSize: "13px", color: colors.mutedMauve }}>아직 가입한 학생이 없어요</p>
                : <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    {Object.entries(users).map(([nick, u]) => (
                      <div key={nick} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", background: "white", borderRadius: "10px", padding: "8px 10px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", minWidth: 0 }}>
                          <Avatar user={u} size={30} />
                          <div>
                            <span style={{ fontWeight: "700", color: colors.mauve, fontSize: "13px" }}>{nick}</span>
                            <span style={{ fontSize: "12px", color: "#E8889C", marginLeft: "6px", background: colors.tagBg, padding: "2px 8px", borderRadius: "8px" }}>{u.realName}</span>
                          </div>
                        </div>
                        <button onClick={() => handleDeleteUser(nick)} style={{ ...s.btnDanger, flexShrink: 0, marginLeft: "8px" }}>탈퇴</button>
                      </div>
                    ))}
                  </div>
            )}
          </div>
        )}
      </div>

      {/* 방명록 작성 */}
      <div style={s.card}>
        <label style={s.label}>방명록 남기기 ✿</label>
        <textarea ref={textareaRef} style={{ ...s.input, resize: "none", minHeight: "90px", lineHeight: "1.6" }} value={postContent} onChange={e => setPostContent(e.target.value)} placeholder="따뜻한 말 한마디 남겨주세요 ♡" maxLength={500} rows={4} />
        <div style={{ fontSize: "12px", color: colors.mutedMauve, textAlign: "right", marginTop: "4px" }}>{postContent.length}/500</div>

        {postImage && (
          <div style={{ position: "relative", marginTop: "10px", display: "inline-block" }}>
            <img src={postImage} alt="첨부" style={{ maxWidth: "100%", maxHeight: "200px", borderRadius: "14px", border: `2px solid ${colors.lightPink}`, display: "block", objectFit: "cover" }} />
            <button onClick={() => { setPostImage(null); if (postImgRef.current) postImgRef.current.value = ""; }} style={{ position: "absolute", top: "6px", right: "6px", background: "rgba(0,0,0,0.55)", color: "white", border: "none", borderRadius: "50%", width: "26px", height: "26px", fontSize: "14px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
          </div>
        )}

        {showPicker && (
          <div style={{ background: "#FFF8FA", borderRadius: "14px", border: `2px solid #FFD0DC`, padding: "10px", marginTop: "8px" }}>
            <div style={{ display: "flex", gap: "6px", marginBottom: "10px", overflowX: "auto", paddingBottom: "4px", WebkitOverflowScrolling: "touch" }}>
              {PICKER_TABS.map(t => (
                <button key={t.id} style={{ ...(pickerTab === t.id ? s.btnPrimary : s.btnSecondary), fontSize: "12px", minHeight: "36px", padding: "0 12px", whiteSpace: "nowrap", flexShrink: 0 }} onClick={() => setPickerTab(t.id)}>
                  {t.label}
                </button>
              ))}
            </div>
            {(pickerTab === "emoji" || pickerTab === "special") ? (
              <div style={{ display: "grid", gridTemplateColumns: `repeat(auto-fill, minmax(${isEmoji ? "48px" : "56px"}, 1fr))`, gap: "4px" }}>
                {picItems.map((ch, i) => (
                  <button key={i} onPointerDown={e => { e.preventDefault(); insertChar(ch); }} style={{ background: "white", border: `1px solid #FFD0DC`, borderRadius: "10px", cursor: "pointer", fontSize: isEmoji ? "22px" : "15px", fontFamily: "inherit", minHeight: "44px", display: "flex", alignItems: "center", justifyContent: "center", userSelect: "none", touchAction: "manipulation" }}>
                    {ch}
                  </button>
                ))}
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                {picItems.map((ch, i) => (
                  <button key={i} onPointerDown={e => { e.preventDefault(); insertChar(ch); }} style={{ background: "white", border: `1px solid #FFD0DC`, borderRadius: "10px", cursor: "pointer", fontSize: "14px", fontFamily: "inherit", minHeight: "44px", padding: "0 14px", display: "flex", alignItems: "center", textAlign: "left", userSelect: "none", touchAction: "manipulation", wordBreak: "break-all" }}>
                    {ch}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div style={{ marginTop: "12px" }}>
          <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "10px", flexWrap: "wrap" }}>
            <button style={{ ...(showPicker ? s.btnPrimary : s.btnGhost), fontSize: "13px", padding: "0 14px" }} onClick={() => setShowPicker(v => !v)}>😊 이모지</button>
            <label style={{ cursor: "pointer" }}>
              <span style={{ ...s.btnGhost, fontSize: "13px", padding: "0 14px", display: "inline-flex", alignItems: "center", gap: "4px", background: postImage ? colors.tagBg : "transparent", border: postImage ? `2px solid ${colors.lightPink}` : `2px dashed ${colors.lightPink}` }}>📎 사진 첨부{postImage ? " ✓" : ""}</span>
              <input ref={postImgRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handlePostImageChange} />
            </label>
            <label style={{ display: "flex", alignItems: "center", gap: "6px", cursor: "pointer", userSelect: "none", minHeight: "44px", padding: "0 4px" }}>
              <input type="checkbox" checked={postSecret} onChange={e => setPostSecret(e.target.checked)} style={{ accentColor: colors.pink, width: "20px", height: "20px", flexShrink: 0 }} />
              <span style={{ fontSize: "15px", color: colors.mauve, fontWeight: "700" }}>🔒 비밀글</span>
            </label>
          </div>
          <button style={{ ...s.btnPrimary, width: "100%" }} onClick={handlePost}>남기기 ♡</button>
        </div>
      </div>

      <div style={{ width: "100%", maxWidth: "560px", textAlign: "center", fontSize: "16px", margin: "4px 0 10px", letterSpacing: "6px", color: colors.mutedMauve }}>✿ ★ ✿ ★ ✿</div>

      {/* 게시글 */}
      <div style={{ width: "100%", maxWidth: "560px" }}>
        {visiblePosts.length === 0 && (
          <div style={{ ...s.card, textAlign: "center", color: "#E8889C" }}>
            <div style={{ fontSize: "44px", marginBottom: "10px" }}>🌸</div>
            <p style={{ margin: 0, fontSize: "15px" }}>아직 글이 없어요.<br />첫 번째 방명록을 남겨보세요!</p>
          </div>
        )}
        {visiblePosts.map(post => (
          <div key={post.id} style={{ ...s.card, border: post.isSecret ? `2px dashed ${colors.lightPink}` : `2px solid #FFE0EC`, background: post.isSecret ? colors.secretBg : colors.card }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
              <Avatar user={{ profilePic: post.profilePic }} size={44} isTeacher={post.nickname === "선생님"} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "4px", marginBottom: "6px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "5px", flexWrap: "wrap" }}>
                    <span style={{ fontWeight: "700", color: colors.mauve, fontSize: "15px" }}>{post.nickname}</span>
                    {isAdmin && users[post.nickname] && <span style={{ fontSize: "12px", color: "#D06080", background: colors.tagBg, padding: "2px 8px", borderRadius: "10px" }}>{users[post.nickname].realName}</span>}
                    {post.isSecret && <span style={{ fontSize: "12px", color: "#A060A0", background: "#F0E8F8", padding: "2px 8px", borderRadius: "10px" }}>🔒 비밀글</span>}
                  </div>
                  <span style={{ fontSize: "11px", color: colors.mutedMauve, whiteSpace: "nowrap", flexShrink: 0, paddingTop: "2px" }}>{fmt(post.createdAt)}</span>
                </div>
                {post.content && <p style={{ margin: "0 0 10px", fontSize: "15px", color: colors.darkMauve, lineHeight: "1.7", wordBreak: "break-word", whiteSpace: "pre-wrap" }}>{post.content}</p>}
                {post.image && (
                  <div style={{ marginBottom: "10px" }}>
                    <img src={post.image} alt="첨부 이미지" onClick={() => setExpandedImg(post.image)} style={{ maxWidth: "100%", borderRadius: "14px", border: `2px solid ${colors.lightPink}`, display: "block", cursor: "pointer", objectFit: "cover" }} />
                    <p style={{ margin: "4px 0 0", fontSize: "11px", color: colors.mutedMauve }}>탭해서 크게 보기</p>
                  </div>
                )}
                {canDelete(post) && <button onClick={() => handleDelete(post.id)} style={s.btnDanger}>🗑 삭제</button>}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ fontSize: "13px", color: colors.mutedMauve, margin: "16px 0 0", textAlign: "center", letterSpacing: "1px" }}>♡ 1학년 2반 ♡ made with love ✨</div>
    </div>
  );
}

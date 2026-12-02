// =====================================================================
//  cloud.js  –  Kết nối Firebase (Đăng nhập + Cloud Firestore)
//  Chỉ chạy khi firebase-config.js đã được điền. Nếu chưa, trang dùng chế độ lưu trong trình duyệt.
// =====================================================================
const cfg = window.RF_FIREBASE || {};
const V = "10.12.2"; // phiên bản Firebase SDK (cố định để không bị đổi bất ngờ)

const VI = {
  "auth/invalid-email": "Gmail không hợp lệ.",
  "auth/email-already-in-use": "Gmail này đã được đăng ký.",
  "auth/weak-password": "Mật khẩu quá yếu, hãy dùng ít nhất 8 ký tự.",
  "auth/invalid-credential": "Sai Gmail hoặc mật khẩu.",
  "auth/wrong-password": "Sai Gmail hoặc mật khẩu.",
  "auth/user-not-found": "Sai Gmail hoặc mật khẩu.",
  "auth/too-many-requests": "Bạn thử quá nhiều lần, hãy đợi một lúc rồi thử lại.",
  "auth/network-request-failed": "Không kết nối được mạng.",
  "auth/user-disabled": "Tài khoản này đã bị khóa.",
  "permission-denied": "Máy chủ từ chối thao tác. Hãy kiểm tra lại luật trong Firestore."
};
const fail = e => { const m = new Error(VI[e && e.code] || "Có lỗi, hãy thử lại."); m.code = e && e.code; return m; };

(async () => {
  if (!cfg.apiKey || !cfg.projectId) return; // chưa cấu hình: dùng chế độ trình duyệt
  try {
    const [{ initializeApp }, A, S] = await Promise.all([
      import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`),
      import(`https://www.gstatic.com/firebasejs/${V}/firebase-auth.js`),
      import(`https://www.gstatic.com/firebasejs/${V}/firebase-firestore.js`)
    ]);
    const app = initializeApp(cfg), auth = A.getAuth(app), db = S.getFirestore(app);
    const uref = u => S.doc(db, "users", u.uid);
    let regName = "", timer = 0, pending = null;

    const flushNow = async () => {
      clearTimeout(timer); const u = auth.currentUser, d = pending; pending = null;
      if (u && d) { try { await S.updateDoc(uref(u), { data: d }); } catch (e) { console.warn("Không lưu được dữ liệu:", e.code || e); } }
    };

    window.RFCloud = {
      onAuth(cb) {
        A.onAuthStateChanged(auth, async u => {
          if (!u) return cb(null);
          try {
            const snap = await S.getDoc(uref(u)); let d = snap.exists() ? snap.data() : null;
            if (!d) { d = { name: regName || (u.email || "").split("@")[0], avatar: "s0", data: {} }; regName = ""; await S.setDoc(uref(u), d); }
            cb({ uid: u.uid, email: (u.email || "").toLowerCase(), verified: u.emailVerified, name: d.name, avatar: d.avatar || "s0", data: d.data || {} });
          } catch (e) { console.warn("Không đọc được dữ liệu tài khoản:", e.code || e); cb(null); }
        });
      },
      async register(name, email, pw) {
        regName = name;
        try { const c = await A.createUserWithEmailAndPassword(auth, email, pw); A.sendEmailVerification(c.user).catch(() => { }); }
        catch (e) { regName = ""; throw fail(e); }
      },
      async login(email, pw) { try { await A.signInWithEmailAndPassword(auth, email, pw); } catch (e) { throw fail(e); } },
      async logout() { await flushNow(); await A.signOut(auth); },
      async reset(email) { try { await A.sendPasswordResetEmail(auth, email); } catch (e) { if (e.code !== "auth/user-not-found") throw fail(e); } },
      async resend() { try { await A.sendEmailVerification(auth.currentUser); } catch (e) { throw fail(e); } },
      async saveProfile(p) { try { await S.setDoc(uref(auth.currentUser), p, { merge: true }); } catch (e) { throw fail(e); } },
      saveData(d) { pending = d; clearTimeout(timer); timer = setTimeout(flushNow, 1200); }, // gom nhiều lần lưu thành một
      flush() { flushNow(); },
      async setVote(key, score) {
        const u = auth.currentUser; if (!u) return;
        const ref = S.doc(db, "ratings", `${encodeURIComponent(key)}__${u.uid}`);
        if (!score) await S.deleteDoc(ref);
        else await S.setDoc(ref, { movie: key, uid: u.uid, score, at: S.serverTimestamp() });
      },
      async aggregate(key) {
        const q = S.query(S.collection(db, "ratings"), S.where("movie", "==", key));
        const r = (await S.getAggregateFromServer(q, { n: S.count(), avg: S.average("score") })).data();
        return { n: r.n || 0, avg: r.avg || 0 };
      }
    };
    dispatchEvent(new Event("rf-cloud-ready"));
  } catch (e) {
    console.warn("Không kết nối được Firebase, dùng chế độ lưu trong trình duyệt:", e);
  }
})();

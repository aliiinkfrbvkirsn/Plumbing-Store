# Архив: регистрация покупателей (отключена)

Регистрация покупателей удалена из публичного интерфейса по просьбе владельца магазина. Файл сохранён, чтобы при необходимости можно было восстановить прежнюю реализацию.

## Старая HTML-разметка окна входа и регистрации

```html
  <div class="overlay" id="auth-overlay" hidden>
    <aside class="drawer auth-drawer" role="dialog" aria-modal="true" aria-labelledby="auth-title">
      <div class="drawer-head"><div><p class="eyebrow">ACCOUNT</p><h2 id="auth-title">Вход и регистрация</h2></div><button class="icon-button" data-close="auth" aria-label="Закрыть">×</button></div>
      <p class="small-note" id="auth-help">Создайте аккаунт покупателя или войдите в существующий.</p>
      <form id="auth-form" class="product-form">
        <label id="auth-name-wrap"><span>Имя</span><input name="full_name" autocomplete="name" placeholder="Ваше имя"></label>
        <label><span>Email</span><input name="email" type="email" required autocomplete="email" placeholder="name@example.com"></label>
        <label><span>Пароль</span><input name="password" type="password" required minlength="8" autocomplete="current-password" placeholder="Минимум 8 символов"></label>
        <button class="button button-primary full-width" id="auth-submit" type="submit">Войти</button>
      </form>
      <p class="auth-status" id="auth-status" role="status" aria-live="polite"></p>
      <button class="text-button" id="auth-resend" type="button" hidden>Отправить письмо повторно</button>
      <button class="text-button" id="auth-toggle" type="button">Нет аккаунта? Зарегистрироваться</button>
      <button class="text-button" id="auth-signout" type="button" hidden>Выйти из аккаунта</button>
    </aside>
  </div>
  <div class="overlay" id="qr-overlay"
```

## Старая логика регистрации и повторной отправки письма

```javascript
$("#auth-toggle").addEventListener("click",()=>{$("#auth-resend").hidden=true;$("#auth-status").textContent="";authMode=authMode==="login"?"signup":"login";$("#auth-name-wrap").hidden=authMode!=="signup";$("#auth-title").textContent=authMode==="signup"?"Регистрация":"Вход";$("#auth-submit").textContent=authMode==="signup"?"Создать аккаунт":"Войти";$("#auth-toggle").textContent=authMode==="signup"?"Уже есть аккаунт? Войти":"Нет аккаунта? Зарегистрироваться";});
$("#auth-resend").addEventListener("click",async()=>{const email=String($("#auth-form").elements.email.value||"").trim();if(!email){$("#auth-status").textContent="Сначала укажите email.";return;}const b=$("#auth-resend");b.disabled=true;$("#auth-status").textContent="Отправляем новое письмо…";try{const {error}=await db.auth.resend({type:"signup",email,options:{emailRedirectTo:"https://aliiinkfrbvkirsn.github.io/Plumbing-Store/"}});if(error)throw error;$("#auth-status").textContent="Новое письмо отправлено. Используйте только последнее письмо."; }catch(err){$("#auth-status").textContent="Не удалось отправить письмо: "+(err.message||"попробуйте позже");}finally{b.disabled=false;}});
$("#auth-form").addEventListener("submit",async e=>{e.preventDefault();const fd=new FormData(e.currentTarget),email=String(fd.get("email")||"").trim(),password=String(fd.get("password")||""),full_name=String(fd.get("full_name")||"").trim();const btn=$("#auth-submit"),status=$("#auth-status");btn.disabled=true;status.textContent=authMode==="signup"?"Создаём аккаунт…":"Проверяем данные…";btn.textContent=authMode==="signup"?"Создаём…":"Входим…";try{if(!window.supabase){throw new Error("Не загрузилась библиотека авторизации. Обновите страницу.");}if(authMode==="signup"){const {data,error}=await db.auth.signUp({email,password,options:{data:{full_name},emailRedirectTo:"https://aliiinkfrbvkirsn.github.io/Plumbing-Store/"}});if(error)throw error;if(!data.session){status.textContent="Письмо отправлено. Откройте его и нажмите «Подтвердить email». Ссылка вернёт вас в магазин.";$("#auth-resend").hidden=false;toast("Проверьте почту для подтверждения регистрации");}else{await refreshSession();status.textContent="Аккаунт создан успешно.";toast("Аккаунт создан");$("#auth-overlay").hidden=true;}}else{const {error}=await db.auth.signInWithPassword({email,password});if(error){if(error.message==="Email not confirmed")throw new Error("Email ещё не подтверждён. Откройте последнее письмо от Supabase и нажмите ссылку подтверждения.");throw error;}await refreshSession();$("#auth-overlay").hidden=true;toast("Вы вошли");}}catch(err){console.error("Authentication failed:",err);status.textContent="Не удалось выполнить действие: "+(err.message||"Неизвестная ошибка");toast("Ошибка авторизации: "+(err.message||"проверьте данные"));}finally{btn.disabled=false;btn.textContent=authMode==="signup"?"Создать аккаунт":"Войти";}});
$("#contact-form").addEventListener("submit",async e=>{e.preventDefault();if(!currentUser){openAuth();toast("Войдите, чтобы отправить сообщение");return;}const body=String(new FormData(e.target).get("body")).trim();const {error}=await db.from("messages").insert({sender_id:currentUser.id,body});if(error){toast("Не удалось отправить: "+error.message);return;}e.target.reset();await loadMessages();toast("Сообщение отправлено");});

```

## Что отключено сейчас

- Регистрация покупателей и переключение между регистрацией и входом.
- Повторная отправка письма подтверждения регистрации.
- Публичная кнопка аккаунта.
- Онлайн-оформление и отправка заказа из корзины.

Вход продавца оставлен отдельно. Таблицы и данные Supabase не удалялись.

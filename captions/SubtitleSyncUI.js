(function () {
  const ROOT = (window.BTE = window.BTE || {});

  const SYNC_TEXT = {
    en: {
      btnLabel: "Sync",
      btnAria: "Subtitle sync",
      title: "Subtitle sync",
      reset: "Reset",
      synced: "Synced",
      earlier: "Earlier",
      later: "Later",
      descZero: "Original subtitle timing",
      descEarlier: "Subtitles appear {s}s earlier",
      descLater: "Subtitles appear {s}s later",
      sliderLabel: "Timing offset (seconds)",
      exactLabel: "Exact (s)",
      trackReady: "{n} subtitle lines ready",
      trackOff: "Subtitles are turned off in player",
      trackWaiting: "Turn on CC subtitles in player to sync",
      shortcuts: "Alt+, / Alt+. (±0.5s) · +Shift (±0.1s) · Alt+0 (Reset)",
      hudPrefix: "Subtitle sync",
      earlierAria: "Shift subtitles {s} seconds earlier",
      laterAria: "Shift subtitles {s} seconds later",
      resetPos: "Reset pos",
      posResetHud: "Subtitle position reset",
      dragHint: "Drag subtitles to move · Double-click to reset",
    },
    fr: {
      btnLabel: "Sync",
      btnAria: "Synchronisation des sous-titres",
      title: "Synchro sous-titres",
      reset: "Réinitialiser",
      synced: "Synchronisé",
      earlier: "Plus tôt",
      later: "Plus tard",
      descZero: "Timing original des sous-titres",
      descEarlier: "Sous-titres avancés de {s}s",
      descLater: "Sous-titres retardés de {s}s",
      sliderLabel: "Décalage (secondes)",
      exactLabel: "Exact (s)",
      trackReady: "{n} lignes prêtes",
      trackOff: "Sous-titres désactivés dans le lecteur",
      trackWaiting: "Activez les sous-titres CC dans le lecteur",
      shortcuts: "Alt+, / Alt+. (±0.5s) · +Shift (±0.1s) · Alt+0 (Reset)",
      hudPrefix: "Synchro sous-titres",
      earlierAria: "Avancer les sous-titres de {s} secondes",
      laterAria: "Retarder les sous-titres de {s} secondes",
      resetPos: "Réinit. pos.",
      posResetHud: "Position des sous-titres réinitialisée",
      dragHint: "Glissez les sous-titres · Double-clic pour réinitialiser",
    },
    ja: {
      btnLabel: "同期",
      btnAria: "字幕タイミング調整",
      title: "字幕タイミング",
      reset: "リセット",
      synced: "同期済み",
      earlier: "早く",
      later: "遅く",
      descZero: "元の字幕タイミング",
      descEarlier: "字幕を {s} 秒早く表示",
      descLater: "字幕を {s} 秒遅く表示",
      sliderLabel: "タイミング調整 (秒)",
      exactLabel: "数値 (秒)",
      trackReady: "{n} 行の字幕を検出",
      trackOff: "プレーヤーの字幕がオフです",
      trackWaiting: "プレーヤーでCC字幕をオンにしてください",
      shortcuts: "Alt+, / Alt+. (±0.5s) · +Shift (±0.1s) · Alt+0 (リセット)",
      hudPrefix: "字幕同期",
      earlierAria: "字幕を{s}秒早くする",
      laterAria: "字幕を{s}秒遅くする",
      resetPos: "位置リセット",
      posResetHud: "字幕の位置をリセットしました",
      dragHint: "字幕をドラッグで移動 · ダブルクリックで戻す",
    },
    ru: {
      btnLabel: "Синхр.",
      btnAria: "Синхронизация субтитров",
      title: "Синхр. субтитров",
      reset: "Сброс",
      synced: "Синхронно",
      earlier: "Раньше",
      later: "Позже",
      descZero: "Исходный тайминг субтитров",
      descEarlier: "Субтитры раньше на {s}с",
      descLater: "Субтитры позже на {s}с",
      sliderLabel: "Сдвиг (секунды)",
      exactLabel: "Точно (с)",
      trackReady: "Готово строк: {n}",
      trackOff: "Субтитры отключены в плеере",
      trackWaiting: "Включите CC субтитры в плеере",
      shortcuts: "Alt+, / Alt+. (±0.5s) · +Shift (±0.1s) · Alt+0 (Сброс)",
      hudPrefix: "Сдвиг субтитров",
      earlierAria: "Сдвинуть субтитры на {s} сек. раньше",
      laterAria: "Сдвинуть субтитры на {s} сек. позже",
      resetPos: "Сброс поз.",
      posResetHud: "Позиция субтитров сброшена",
      dragHint: "Перетаскивайте субтитры · Двойной клик для сброса",
    },
    vi: {
      btnLabel: "Sync",
      btnAria: "Đồng bộ phụ đề",
      title: "Đồng bộ phụ đề",
      reset: "Đặt lại",
      synced: "Đã khớp",
      earlier: "Sớm hơn",
      later: "Trễ hơn",
      descZero: "Thời gian phụ đề gốc",
      descEarlier: "Phụ đề hiện sớm hơn {s}s",
      descLater: "Phụ đề hiện trễ hơn {s}s",
      sliderLabel: "Độ lệch (giây)",
      exactLabel: "Chính xác (s)",
      trackReady: "Sẵn sàng {n} dòng phụ đề",
      trackOff: "Phụ đề đang tắt trong trình phát",
      trackWaiting: "Bật phụ đề CC trong trình phát để đồng bộ",
      shortcuts: "Alt+, / Alt+. (±0.5s) · +Shift (±0.1s) · Alt+0 (Đặt lại)",
      hudPrefix: "Đồng bộ phụ đề",
      earlierAria: "Đẩy phụ đề sớm hơn {s} giây",
      laterAria: "Lùi phụ đề trễ hơn {s} giây",
      resetPos: "Đặt lại vị trí",
      posResetHud: "Đã đặt lại vị trí phụ đề",
      dragHint: "Kéo phụ đề để di chuyển · Nhấp đúp để đặt lại",
    },
    id: {
      btnLabel: "Sync",
      btnAria: "Sinkronisasi subtitle",
      title: "Sinkronisasi subtitle",
      reset: "Reset",
      synced: "Sinkron",
      earlier: "Lebih cepat",
      later: "Lebih lambat",
      descZero: "Waktu subtitle asli",
      descEarlier: "Subtitle muncul {s}d lebih cepat",
      descLater: "Subtitle muncul {s}d lebih lambat",
      sliderLabel: "Offset waktu (detik)",
      exactLabel: "Tepat (d)",
      trackReady: "{n} baris subtitle siap",
      trackOff: "Subtitle dimatikan di pemutar",
      trackWaiting: "Aktifkan subtitle CC di pemutar",
      shortcuts: "Alt+, / Alt+. (±0.5s) · +Shift (±0.1s) · Alt+0 (Reset)",
      hudPrefix: "Sinkronisasi subtitle",
      earlierAria: "Geser subtitle {s} detik lebih cepat",
      laterAria: "Geser subtitle {s} detik lebih lambat",
      resetPos: "Reset posisi",
      posResetHud: "Posisi subtitle direset",
      dragHint: "Seret subtitle untuk pindah · Klik ganda untuk reset",
    },
    ko: {
      btnLabel: "싱크",
      btnAria: "자막 싱크 조절",
      title: "자막 싱크",
      reset: "초기화",
      synced: "동기화됨",
      earlier: "빠르게",
      later: "느리게",
      descZero: "원본 자막 타이밍",
      descEarlier: "자막이 {s}초 빠르게 표시됨",
      descLater: "자막이 {s}초 느리게 표시됨",
      sliderLabel: "시간 오프셋 (초)",
      exactLabel: "직접 입력 (초)",
      trackReady: "자막 {n}줄 준비됨",
      trackOff: "플레이어에서 자막이 꺼져 있음",
      trackWaiting: "플레이어에서 CC 자막을 켜세요",
      shortcuts: "Alt+, / Alt+. (±0.5s) · +Shift (±0.1s) · Alt+0 (초기화)",
      hudPrefix: "자막 싱크",
      earlierAria: "자막을 {s}초 앞당기기",
      laterAria: "자막을 {s}초 늦추기",
      resetPos: "위치 초기화",
      posResetHud: "자막 위치가 초기화되었습니다",
      dragHint: "자막을 드래그해 이동 · 더블클릭으로 초기화",
    },
    th: {
      btnLabel: "ซิงก์",
      btnAria: "ปรับเวลาซับไตเติล",
      title: "ปรับเวลาซับไตเติล",
      reset: "รีเซ็ต",
      synced: "ตรงเวลา",
      earlier: "เร็วขึ้น",
      later: "ช้าลง",
      descZero: "เวลาซับไตเติลเดิม",
      descEarlier: "ซับแสดงเร็วขึ้น {s} วินาที",
      descLater: "ซับแสดงช้าลง {s} วินาที",
      sliderLabel: "ปรับเวลา (วินาที)",
      exactLabel: "ระบุ (วิ)",
      trackReady: "พร้อมซิงก์ {n} บรรทัด",
      trackOff: "ซับไตเติลถูกปิดในตัวเล่น",
      trackWaiting: "เปิดซับ CC ในตัวเล่นเพื่อซิงก์",
      shortcuts: "Alt+, / Alt+. (±0.5s) · +Shift (±0.1s) · Alt+0 (รีเซ็ต)",
      hudPrefix: "ซิงก์ซับ",
      earlierAria: "เลื่อนซับเร็วขึ้น {s} วินาที",
      laterAria: "เลื่อนซับช้าลง {s} วินาที",
      resetPos: "รีเซ็ตตำแหน่ง",
      posResetHud: "รีเซ็ตตำแหน่งซับไตเติลแล้ว",
      dragHint: "ลากซับเพื่อย้ายตำแหน่ง · ดับเบิลคลิกเพื่อรีเซ็ต",
    },
    pt: {
      btnLabel: "Sync",
      btnAria: "Sincronização de legendas",
      title: "Sincronizar legendas",
      reset: "Redefinir",
      synced: "Sincronizado",
      earlier: "Mais cedo",
      later: "Mais tarde",
      descZero: "Tempo original da legenda",
      descEarlier: "Legendas aparecem {s}s mais cedo",
      descLater: "Legendas aparecem {s}s mais tarde",
      sliderLabel: "Deslocamento (segundos)",
      exactLabel: "Exato (s)",
      trackReady: "{n} linhas prontas",
      trackOff: "Legendas desativadas no player",
      trackWaiting: "Ative as legendas CC no player",
      shortcuts: "Alt+, / Alt+. (±0.5s) · +Shift (±0.1s) · Alt+0 (Reset)",
      hudPrefix: "Sincronização",
      earlierAria: "Adiantar legendas em {s} segundos",
      laterAria: "Atrasar legendas em {s} segundos",
      resetPos: "Redefinir pos.",
      posResetHud: "Posição da legenda redefinida",
      dragHint: "Arraste as legendas · Clique duplo para redefinir",
    },
    es: {
      btnLabel: "Sync",
      btnAria: "Sincronización de subtítulos",
      title: "Sincronizar subtítulos",
      reset: "Restablecer",
      synced: "Sincronizado",
      earlier: "Antes",
      later: "Después",
      descZero: "Tiempo original de subtítulos",
      descEarlier: "Subtítulos aparecen {s}s antes",
      descLater: "Subtítulos aparecen {s}s después",
      sliderLabel: "Desfase (segundos)",
      exactLabel: "Exacto (s)",
      trackReady: "{n} líneas listas",
      trackOff: "Subtítulos desactivados en el reproductor",
      trackWaiting: "Activa los subtítulos CC en el reproductor",
      shortcuts: "Alt+, / Alt+. (±0.5s) · +Shift (±0.1s) · Alt+0 (Reset)",
      hudPrefix: "Sincronización",
      earlierAria: "Adelantar subtítulos {s} segundos",
      laterAria: "Retrasar subtítulos {s} segundos",
      resetPos: "Rest. pos.",
      posResetHud: "Posición de subtítulos restablecida",
      dragHint: "Arrastra los subtítulos · Doble clic para restablecer",
    },
  };

  const SLIDER_MIN_SEC = -15;
  const SLIDER_MAX_SEC = 15;
  const STEP_BUTTONS = [-1000, -500, -100, 100, 500, 1000];

  function formatOffsetSec(offsetMs) {
    const ms = Math.round(Number(offsetMs) || 0);
    if (ms === 0) return "0.0s";
    const sec = ms / 1000;
    const abs = Math.abs(sec);
    const digits = Math.abs(Math.round(abs * 10) - abs * 10) < 0.001 ? 1 : 2;
    return `${sec > 0 ? "+" : "-"}${abs.toFixed(digits)}s`;
  }

  function formatAbsSec(offsetMs) {
    const abs = Math.abs(Math.round(Number(offsetMs) || 0)) / 1000;
    const digits = Math.abs(Math.round(abs * 10) - abs * 10) < 0.001 ? 1 : 2;
    return abs.toFixed(digits);
  }

  function isEditableTarget(target) {
    if (!target || target.nodeType !== Node.ELEMENT_NODE) return false;
    const tag = target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
    if (target.isContentEditable) return true;
    return !!(target.closest && target.closest("[contenteditable='true'], [contenteditable=''], [role='textbox']"));
  }

  function createSvgClockIcon() {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("width", "15");
    svg.setAttribute("height", "15");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("aria-hidden", "true");
    const circle = document.createElementNS(ns, "circle");
    circle.setAttribute("cx", "12");
    circle.setAttribute("cy", "12");
    circle.setAttribute("r", "8.5");
    circle.setAttribute("stroke", "currentColor");
    circle.setAttribute("stroke-width", "2");
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", "M12 7.5V12l3 2");
    path.setAttribute("stroke", "currentColor");
    path.setAttribute("stroke-width", "2");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    svg.appendChild(circle);
    svg.appendChild(path);
    return svg;
  }

  class SubtitleSyncUI {
    constructor(captionManager) {
      this.captionManager = captionManager;
      this.stylesInjected = false;
      this.ctrlWrap = null;
      this.ctrlBtn = null;
      this.ctrlText = null;
      this.popover = null;
      this.hud = null;
      this.hudTimer = null;
      this.mountTimer = null;
      this.popoverOpen = false;
      this.els = {};
      this.handleDocumentClick = this.handleDocumentClick.bind(this);
      this.handleKeydown = this.handleKeydown.bind(this);
      this.handleFullscreenChange = this.handleFullscreenChange.bind(this);
      this.started = false;
    }

    t(key, vars) {
      const lang = (this.captionManager.settings && this.captionManager.settings.targetLanguage) || "en";
      const dict = SYNC_TEXT[lang] || SYNC_TEXT.en;
      let text = dict[key] || SYNC_TEXT.en[key] || "";
      if (vars) {
        Object.keys(vars).forEach((name) => {
          text = text.replace(`{${name}}`, String(vars[name]));
        });
      }
      return text;
    }

    start() {
      if (this.started) {
        this.ensureMounted();
        this.refresh();
        return;
      }
      this.started = true;
      this.injectStyles();
      this.ensureMounted();
      document.addEventListener("click", this.handleDocumentClick, true);
      document.addEventListener("keydown", this.handleKeydown, true);
      document.addEventListener("fullscreenchange", this.handleFullscreenChange, true);
      document.addEventListener("webkitfullscreenchange", this.handleFullscreenChange, true);
      if (!this.mountTimer) {
        this.mountTimer = setInterval(() => {
          if (!this.started) return;
          this.ensureMounted();
          if (this.popoverOpen) this.refresh();
        }, 1000);
      }
      this.refresh();
    }

    stop() {
      this.started = false;
      this.closePopover();
      document.removeEventListener("click", this.handleDocumentClick, true);
      document.removeEventListener("keydown", this.handleKeydown, true);
      document.removeEventListener("fullscreenchange", this.handleFullscreenChange, true);
      document.removeEventListener("webkitfullscreenchange", this.handleFullscreenChange, true);
      if (this.mountTimer) {
        clearInterval(this.mountTimer);
        this.mountTimer = null;
      }
      if (this.hudTimer) {
        clearTimeout(this.hudTimer);
        this.hudTimer = null;
      }
      this.unmountControl();
      if (this.hud && this.hud.parentNode) {
        this.hud.parentNode.removeChild(this.hud);
      }
      this.hud = null;
    }

    unmountControl() {
      this.closePopover();
      if (this.ctrlWrap && this.ctrlWrap.parentNode) {
        this.ctrlWrap.parentNode.removeChild(this.ctrlWrap);
      }
      this.ctrlWrap = null;
      this.ctrlBtn = null;
      this.ctrlText = null;
      this.popover = null;
      this.els = {};
    }

    handleFullscreenChange() {
      if (!this.started) return;
      this.ensureMounted();
      this.refresh();
    }

    findControlBarHost() {
      return (
        document.querySelector(".bpx-player-control-bottom-right") ||
        document.querySelector(".bilibili-player-video-control-bottom-right") ||
        null
      );
    }

    findHudHost() {
      return (
        document.fullscreenElement ||
        document.querySelector(".bpx-player-video-area") ||
        document.querySelector(".bilibili-player-video-wrap") ||
        document.body ||
        document.documentElement
      );
    }

    ensureMounted() {
      if (!this.started) return;
      if (!this.captionManager.hasSubtitlesAvailable()) {
        if (this.ctrlWrap) this.unmountControl();
        return;
      }
      const bar = this.findControlBarHost();
      if (!bar) return;
      const subtitleBtn = bar.querySelector(
        ".bpx-player-ctrl-subtitle, .bilibili-player-video-btn-subtitle, .squirtle-subtitle-wrap"
      );
      if (this.ctrlWrap && this.ctrlWrap.isConnected && this.ctrlWrap.parentNode === bar) {
        if (subtitleBtn && subtitleBtn.parentNode === bar && this.ctrlWrap.previousSibling !== subtitleBtn) {
          bar.insertBefore(this.ctrlWrap, subtitleBtn.nextSibling);
        }
        return;
      }
      if (!subtitleBtn && bar.children.length === 0) return;
      this.buildControl(bar);
      this.refresh();
    }

    buildControl(bar) {
      if (this.ctrlWrap && this.ctrlWrap.parentNode) {
        this.ctrlWrap.parentNode.removeChild(this.ctrlWrap);
      }

      const wrap = document.createElement("div");
      wrap.className = "bpx-player-ctrl-btn bte-sync-ctrl-wrap";
      wrap.setAttribute("data-bte-owned", "1");

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bte-sync-ctrl-btn";
      btn.setAttribute("aria-haspopup", "dialog");
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-label", this.t("btnAria"));
      btn.appendChild(createSvgClockIcon());
      const btnText = document.createElement("span");
      btnText.className = "bte-sync-ctrl-label";
      btnText.textContent = this.t("btnLabel");
      btn.appendChild(btnText);

      btn.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        if (this.popoverOpen) this.closePopover();
        else this.openPopover();
      });

      const popover = document.createElement("div");
      popover.className = "bte-sync-popover";
      popover.setAttribute("role", "dialog");
      popover.setAttribute("aria-modal", "false");
      popover.setAttribute("aria-label", this.t("title"));
      popover.hidden = true;
      // Keep player clicks / wheel / shortcut keys from leaking out of the sync dialog.
      ["click", "mousedown", "pointerdown", "dblclick"].forEach((evt) => {
        popover.addEventListener(evt, (event) => event.stopPropagation());
      });
      popover.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          this.closePopover();
          btn.focus();
          return;
        }
        event.stopPropagation();
      });

      // Header
      const header = document.createElement("div");
      header.className = "bte-sync-head";
      const titleWrap = document.createElement("div");
      titleWrap.className = "bte-sync-title-wrap";
      const titleEl = document.createElement("span");
      titleEl.className = "bte-sync-title";
      const stateBadge = document.createElement("span");
      stateBadge.className = "bte-sync-badge";
      titleWrap.appendChild(titleEl);
      titleWrap.appendChild(stateBadge);
      const resetBtn = document.createElement("button");
      resetBtn.type = "button";
      resetBtn.className = "bte-sync-reset";
      resetBtn.addEventListener("click", () => {
        this.captionManager.resetSubtitleOffset({ showHud: false });
      });
      header.appendChild(titleWrap);
      header.appendChild(resetBtn);
      popover.appendChild(header);

      // Value readout
      const readout = document.createElement("div");
      readout.className = "bte-sync-readout";
      const valueEl = document.createElement("div");
      valueEl.className = "bte-sync-value";
      valueEl.setAttribute("aria-live", "polite");
      const descEl = document.createElement("div");
      descEl.className = "bte-sync-desc";
      readout.appendChild(valueEl);
      readout.appendChild(descEl);
      popover.appendChild(readout);

      // Step buttons
      const stepsGrid = document.createElement("div");
      stepsGrid.className = "bte-sync-steps";
      const stepButtons = [];
      STEP_BUTTONS.forEach((deltaMs) => {
        const sBtn = document.createElement("button");
        sBtn.type = "button";
        sBtn.className = "bte-sync-step-btn";
        const secLabel = formatAbsSec(deltaMs);
        sBtn.textContent = `${deltaMs > 0 ? "+" : "-"}${secLabel}s`;
        sBtn.dataset.deltaMs = String(deltaMs);
        sBtn.addEventListener("click", () => {
          this.captionManager.nudgeSubtitleOffsetMs(deltaMs, { showHud: false });
        });
        stepsGrid.appendChild(sBtn);
        stepButtons.push({ el: sBtn, deltaMs });
      });
      popover.appendChild(stepsGrid);

      // Native range slider (accessible, Modern Web Guidance compliant)
      const sliderWrap = document.createElement("div");
      sliderWrap.className = "bte-sync-slider-wrap";
      const sliderId = "bte-sync-range-input";
      const sliderLabel = document.createElement("label");
      sliderLabel.className = "bte-sync-sr-only";
      sliderLabel.setAttribute("for", sliderId);
      const slider = document.createElement("input");
      slider.type = "range";
      slider.id = sliderId;
      slider.className = "bte-sync-range";
      slider.min = String(SLIDER_MIN_SEC);
      slider.max = String(SLIDER_MAX_SEC);
      slider.step = "0.1";
      slider.value = "0";
      slider.addEventListener("input", () => {
        const ms = Math.round(Number(slider.value) * 1000);
        this.syncSliderCustomProps(slider);
        this.captionManager.setSubtitleOffsetMs(ms, { showHud: false, debouncePersist: true });
      });
      slider.addEventListener("change", () => {
        const ms = Math.round(Number(slider.value) * 1000);
        this.captionManager.setSubtitleOffsetMs(ms, { showHud: false, debouncePersist: false });
      });
      const scale = document.createElement("div");
      scale.className = "bte-sync-scale";
      scale.setAttribute("aria-hidden", "true");
      const leftTick = document.createElement("span");
      leftTick.textContent = "-15s";
      const midTick = document.createElement("span");
      midTick.textContent = "0s";
      const rightTick = document.createElement("span");
      rightTick.textContent = "+15s";
      scale.appendChild(leftTick);
      scale.appendChild(midTick);
      scale.appendChild(rightTick);
      sliderWrap.appendChild(sliderLabel);
      sliderWrap.appendChild(slider);
      sliderWrap.appendChild(scale);
      popover.appendChild(sliderWrap);

      // Exact numeric input (±60s)
      const exactRow = document.createElement("div");
      exactRow.className = "bte-sync-exact";
      const exactId = "bte-sync-exact-input";
      const exactLabel = document.createElement("label");
      exactLabel.className = "bte-sync-exact-label";
      exactLabel.setAttribute("for", exactId);
      const exactInputWrap = document.createElement("div");
      exactInputWrap.className = "bte-sync-exact-box";
      const exactInput = document.createElement("input");
      exactInput.type = "number";
      exactInput.id = exactId;
      exactInput.className = "bte-sync-exact-input";
      exactInput.step = "0.1";
      exactInput.min = "-60";
      exactInput.max = "60";
      exactInput.value = "0.0";
      exactInput.addEventListener("change", () => {
        const parsed = Number(exactInput.value);
        if (!Number.isFinite(parsed)) {
          this.refresh();
          return;
        }
        this.captionManager.setSubtitleOffsetMs(Math.round(parsed * 1000), { showHud: false });
      });
      const unitSpan = document.createElement("span");
      unitSpan.className = "bte-sync-exact-unit";
      unitSpan.textContent = "s";
      exactInputWrap.appendChild(exactInput);
      exactInputWrap.appendChild(unitSpan);
      exactRow.appendChild(exactLabel);
      exactRow.appendChild(exactInputWrap);
      popover.appendChild(exactRow);

      // Footer: status + position hint/reset + shortcuts
      const footer = document.createElement("div");
      footer.className = "bte-sync-foot";
      const trackStatus = document.createElement("div");
      trackStatus.className = "bte-sync-status";
      const posRow = document.createElement("div");
      posRow.className = "bte-sync-pos-row";
      const dragHintEl = document.createElement("span");
      dragHintEl.className = "bte-sync-drag-hint";
      const resetPosBtn = document.createElement("button");
      resetPosBtn.type = "button";
      resetPosBtn.className = "bte-sync-reset-pos";
      resetPosBtn.hidden = true;
      resetPosBtn.addEventListener("click", () => {
        this.captionManager.resetSubtitlePosition({ showHud: true });
      });
      posRow.appendChild(dragHintEl);
      posRow.appendChild(resetPosBtn);
      const shortcutsEl = document.createElement("div");
      shortcutsEl.className = "bte-sync-shortcuts";
      footer.appendChild(trackStatus);
      footer.appendChild(posRow);
      footer.appendChild(shortcutsEl);
      popover.appendChild(footer);

      wrap.appendChild(btn);
      wrap.appendChild(popover);

      const subtitleBtn = bar.querySelector(
        ".bpx-player-ctrl-subtitle, .bilibili-player-video-btn-subtitle, .squirtle-subtitle-wrap"
      );
      if (subtitleBtn && subtitleBtn.parentNode === bar) {
        bar.insertBefore(wrap, subtitleBtn.nextSibling);
      } else {
        bar.insertBefore(wrap, bar.firstChild);
      }

      this.ctrlWrap = wrap;
      this.ctrlBtn = btn;
      this.ctrlText = btnText;
      this.popover = popover;
      this.els = {
        titleEl,
        stateBadge,
        resetBtn,
        valueEl,
        descEl,
        stepButtons,
        sliderLabel,
        slider,
        exactLabel,
        exactInput,
        trackStatus,
        dragHintEl,
        resetPosBtn,
        shortcutsEl,
      };
    }

    syncSliderCustomProps(slider) {
      if (!slider) return;
      slider.style.setProperty("--attr-min", slider.min || String(SLIDER_MIN_SEC));
      slider.style.setProperty("--attr-max", slider.max || String(SLIDER_MAX_SEC));
      slider.style.setProperty("--control-value", slider.value || "0");
    }

    openPopover() {
      if (!this.popover || !this.ctrlBtn) return;
      this.popoverOpen = true;
      this.popover.hidden = false;
      this.ctrlBtn.setAttribute("aria-expanded", "true");
      this.refresh();
    }

    closePopover() {
      this.popoverOpen = false;
      if (this.popover) this.popover.hidden = true;
      if (this.ctrlBtn) this.ctrlBtn.setAttribute("aria-expanded", "false");
    }

    handleDocumentClick(event) {
      if (!this.popoverOpen || !this.ctrlWrap) return;
      const target = event.target;
      if (target && this.ctrlWrap.contains(target)) return;
      this.closePopover();
    }

    handleKeydown(event) {
      if (!this.started || !this.captionManager.canRun() || !this.captionManager.isVideoRoute()) return;
      if (!this.captionManager.hasSubtitlesAvailable()) return;
      if (!event.altKey || event.ctrlKey || event.metaKey) return;
      if (isEditableTarget(event.target)) return;
      const code = event.code;
      if (code === "Comma") {
        event.preventDefault();
        event.stopPropagation();
        const delta = event.shiftKey ? -100 : -500;
        this.captionManager.nudgeSubtitleOffsetMs(delta, { showHud: true });
      } else if (code === "Period") {
        event.preventDefault();
        event.stopPropagation();
        const delta = event.shiftKey ? 100 : 500;
        this.captionManager.nudgeSubtitleOffsetMs(delta, { showHud: true });
      } else if (code === "Digit0" || code === "Numpad0") {
        event.preventDefault();
        event.stopPropagation();
        this.captionManager.resetSubtitleOffset({ showHud: true });
      }
    }

    refresh() {
      const state = this.captionManager.getSubtitleSyncState();
      if (!state.hasSubtitlesAvailable) {
        if (this.ctrlWrap) this.unmountControl();
        return;
      }
      if (!this.ctrlWrap || !this.ctrlBtn || !this.els.valueEl) return;
      const ms = state.offsetMs || 0;
      const sec = ms / 1000;
      const formatted = formatOffsetSec(ms);
      const absFormatted = formatAbsSec(ms);

      this.ctrlBtn.classList.toggle("bte-sync-active", ms !== 0);
      this.ctrlBtn.setAttribute("aria-label", `${this.t("btnAria")}: ${formatted}`);
      this.ctrlText.textContent = ms === 0 ? this.t("btnLabel") : formatted;

      this.popover.setAttribute("aria-label", this.t("title"));
      this.els.titleEl.textContent = this.t("title");
      this.els.resetBtn.textContent = this.t("reset");
      this.els.resetBtn.disabled = ms === 0;

      if (ms === 0) {
        this.els.stateBadge.textContent = this.t("synced");
        this.els.stateBadge.className = "bte-sync-badge";
        this.els.descEl.textContent = this.t("descZero");
      } else if (ms < 0) {
        this.els.stateBadge.textContent = this.t("earlier");
        this.els.stateBadge.className = "bte-sync-badge bte-sync-badge-earlier";
        this.els.descEl.textContent = this.t("descEarlier", { s: absFormatted });
      } else {
        this.els.stateBadge.textContent = this.t("later");
        this.els.stateBadge.className = "bte-sync-badge bte-sync-badge-later";
        this.els.descEl.textContent = this.t("descLater", { s: absFormatted });
      }

      this.els.valueEl.textContent = formatted;
      this.els.valueEl.classList.toggle("bte-sync-value-active", ms !== 0);

      this.els.stepButtons.forEach(({ el, deltaMs }) => {
        const s = formatAbsSec(deltaMs);
        el.setAttribute("aria-label", this.t(deltaMs < 0 ? "earlierAria" : "laterAria", { s }));
      });

      this.els.sliderLabel.textContent = this.t("sliderLabel");
      const clampedSlider = Math.max(SLIDER_MIN_SEC, Math.min(SLIDER_MAX_SEC, sec));
      if (document.activeElement !== this.els.slider) {
        this.els.slider.value = clampedSlider.toFixed(1);
      }
      this.els.slider.setAttribute(
        "aria-valuetext",
        ms === 0
          ? this.t("descZero")
          : this.t(ms < 0 ? "descEarlier" : "descLater", { s: absFormatted })
      );
      this.syncSliderCustomProps(this.els.slider);

      this.els.exactLabel.textContent = this.t("exactLabel");
      if (document.activeElement !== this.els.exactInput) {
        const digits = Math.abs(Math.round(Math.abs(sec) * 10) - Math.abs(sec) * 10) < 0.001 ? 1 : 2;
        this.els.exactInput.value = sec.toFixed(digits);
      }

      if (state.subtitlesClosed) {
        this.els.trackStatus.textContent = this.t("trackOff");
        this.els.trackStatus.className = "bte-sync-status bte-sync-status-warn";
      } else if (state.hasTrack && state.cueCount > 0) {
        this.els.trackStatus.textContent = this.t("trackReady", { n: state.cueCount });
        this.els.trackStatus.className = "bte-sync-status bte-sync-status-ok";
      } else {
        this.els.trackStatus.textContent = this.t("trackWaiting");
        this.els.trackStatus.className = "bte-sync-status";
      }
      if (this.els.dragHintEl) {
        this.els.dragHintEl.textContent = this.t("dragHint");
      }
      if (this.els.resetPosBtn) {
        this.els.resetPosBtn.textContent = this.t("resetPos");
        this.els.resetPosBtn.hidden = ms === 0 || !state.hasCustomPosition;
      }
      this.els.shortcutsEl.textContent = this.t("shortcuts");
    }

    flashMessage(text) {
      if (!this.started || !text) return;
      const host = this.findHudHost();
      if (!host) return;
      if (!this.hud) {
        const hud = document.createElement("div");
        hud.className = "bte-sync-hud";
        hud.setAttribute("data-bte-owned", "1");
        hud.setAttribute("role", "status");
        hud.setAttribute("aria-live", "polite");
        this.hud = hud;
      }
      if (this.hud.parentNode !== host) {
        host.appendChild(this.hud);
      }
      this.hud.textContent = String(text);
      this.hud.classList.add("bte-sync-hud-show");
      if (this.hudTimer) clearTimeout(this.hudTimer);
      this.hudTimer = setTimeout(() => {
        if (this.hud) this.hud.classList.remove("bte-sync-hud-show");
      }, 1600);
    }

    flashHud(offsetMs) {
      const ms = Math.round(Number(offsetMs) || 0);
      const formatted = formatOffsetSec(ms);
      const suffix =
        ms === 0
          ? this.t("synced")
          : ms < 0
          ? this.t("earlier")
          : this.t("later");
      this.flashMessage(`${this.t("hudPrefix")}: ${formatted} (${suffix})`);
    }

    injectStyles() {
      if (this.stylesInjected) return;
      this.stylesInjected = true;
      const style = document.createElement("style");
      style.setAttribute("data-bte-owned", "1");
      style.textContent = `
        .bte-sync-ctrl-wrap {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          height: 22px;
          margin: 0 5px 0 3px;
          vertical-align: middle;
          width: auto !important;
          min-width: 44px;
          box-sizing: border-box;
        }
        .bte-sync-ctrl-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          height: 22px;
          min-height: 22px;
          min-width: 42px;
          padding: 0 7px;
          box-sizing: border-box;
          border: 1px solid transparent;
          border-radius: 6px;
          background: transparent;
          color: rgba(255, 255, 255, 0.9);
          font: 600 12.5px/1 'Segoe UI', system-ui, -apple-system, sans-serif;
          cursor: pointer;
          white-space: nowrap;
          transition: color .15s ease, background .15s ease, border-color .15s ease;
        }
        .bte-sync-ctrl-btn:hover {
          color: #ffffff;
          background: rgba(255, 255, 255, 0.12);
        }
        .bte-sync-ctrl-btn:focus-visible {
          outline: 2px solid #fb7299;
          outline-offset: 2px;
        }
        .bte-sync-ctrl-btn.bte-sync-active {
          color: #fb7299;
          background: rgba(251, 114, 153, 0.16);
          border-color: rgba(251, 114, 153, 0.45);
        }
        /* Match Bilibili fullscreen & web-fullscreen control items (height: 43px, line-height: 32px -> center at 16px from top). */
        .bpx-player-container[data-screen="full"] .bte-sync-ctrl-wrap,
        .bpx-player-container[data-screen="web"] .bte-sync-ctrl-wrap,
        :fullscreen .bte-sync-ctrl-wrap,
        :-webkit-full-screen .bte-sync-ctrl-wrap {
          height: 43px;
          align-items: flex-start !important;
          padding-top: 3px !important;
          margin: 0 8px 0 6px !important;
        }
        .bpx-player-container[data-screen="full"] .bte-sync-ctrl-btn,
        .bpx-player-container[data-screen="web"] .bte-sync-ctrl-btn,
        :fullscreen .bte-sync-ctrl-btn,
        :-webkit-full-screen .bte-sync-ctrl-btn {
          height: 26px;
          min-height: 26px;
          padding: 0 9px;
          font-size: 13.5px;
          border-radius: 7px;
        }
        .bte-sync-popover {
          position: absolute;
          bottom: calc(100% + 14px);
          right: -165px;
          width: 278px;
          padding: 12px 13px;
          border-radius: 10px;
          background: rgba(21, 22, 26, 0.95);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.55);
          color: #f0f1f4;
          font: 400 12px/1.35 'Segoe UI', system-ui, -apple-system, sans-serif;
          text-align: left;
          z-index: 99999;
          cursor: default;
        }
        .bte-sync-popover[hidden] {
          display: none !important;
        }
        .bte-sync-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 8px;
        }
        .bte-sync-title-wrap {
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .bte-sync-title {
          font-size: 13px;
          font-weight: 700;
          color: #ffffff;
        }
        .bte-sync-badge {
          padding: 2px 7px;
          border-radius: 999px;
          font-size: 10px;
          font-weight: 700;
          background: rgba(255, 255, 255, 0.1);
          color: rgba(255, 255, 255, 0.72);
        }
        .bte-sync-badge-earlier {
          background: rgba(88, 179, 255, 0.18);
          color: #7cc4ff;
        }
        .bte-sync-badge-later {
          background: rgba(251, 114, 153, 0.2);
          color: #ff8fb0;
        }
        .bte-sync-reset {
          min-height: 24px;
          padding: 3px 9px;
          border-radius: 6px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          background: rgba(255, 255, 255, 0.08);
          color: #f0f1f4;
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
          transition: background .14s ease, opacity .14s ease;
        }
        .bte-sync-reset:hover:not(:disabled) {
          background: rgba(251, 114, 153, 0.24);
          border-color: rgba(251, 114, 153, 0.5);
        }
        .bte-sync-reset:disabled {
          opacity: 0.38;
          cursor: default;
        }
        .bte-sync-reset:focus-visible,
        .bte-sync-reset-pos:focus-visible,
        .bte-sync-step-btn:focus-visible,
        .bte-sync-exact-input:focus-visible {
          outline: 2px solid #fb7299;
          outline-offset: 2px;
        }
        .bte-sync-readout {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 8px 6px;
          margin-bottom: 9px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.06);
        }
        .bte-sync-value {
          font: 700 20px/1.15 ui-monospace, 'Cascadia Code', Consolas, monospace;
          color: #ffffff;
          letter-spacing: 0.2px;
        }
        .bte-sync-value.bte-sync-value-active {
          color: #fb7299;
        }
        .bte-sync-desc {
          margin-top: 3px;
          font-size: 11px;
          color: rgba(240, 241, 244, 0.72);
        }
        .bte-sync-steps {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 4px;
          margin-bottom: 10px;
        }
        .bte-sync-step-btn {
          min-height: 28px;
          padding: 4px 2px;
          border-radius: 6px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(255, 255, 255, 0.07);
          color: #f0f1f4;
          font: 600 10.5px/1 ui-monospace, Consolas, monospace;
          cursor: pointer;
          transition: background .12s ease, border-color .12s ease;
        }
        .bte-sync-step-btn:hover {
          background: rgba(251, 114, 153, 0.22);
          border-color: rgba(251, 114, 153, 0.55);
          color: #ffffff;
        }
        .bte-sync-sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip-path: inset(50%);
          white-space: nowrap;
        }
        .bte-sync-slider-wrap {
          margin-bottom: 9px;
        }
        .bte-sync-range {
          --slider-track-size: 5px;
          --slider-thumb-size: 14px;
          --slider-track-color: rgba(255, 255, 255, 0.22);
          --slider-fill-color: #fb7299;
          --slider-thumb-color: #ffffff;
          --attr-min: -15;
          --attr-max: 15;
          --control-value: 0;
          --slider-progress: calc((var(--control-value) - var(--attr-min)) / (var(--attr-max) - var(--attr-min)) * 100%);
          appearance: none;
          -webkit-appearance: none;
          display: block;
          width: 100%;
          height: 24px;
          margin: 0;
          padding: 0;
          border: 0;
          background: transparent;
          cursor: pointer;
        }
        .bte-sync-range::-webkit-slider-runnable-track {
          height: var(--slider-track-size);
          border-radius: 999px;
          background: linear-gradient(
            to right,
            var(--slider-fill-color) var(--slider-progress),
            var(--slider-track-color) var(--slider-progress)
          );
        }
        .bte-sync-range::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: var(--slider-thumb-size);
          height: var(--slider-thumb-size);
          margin-top: calc((var(--slider-track-size) - var(--slider-thumb-size)) / 2);
          border-radius: 50%;
          border: 2px solid #fb7299;
          background: var(--slider-thumb-color);
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);
        }
        .bte-sync-range::-moz-range-track {
          height: var(--slider-track-size);
          border-radius: 999px;
          background: var(--slider-track-color);
        }
        .bte-sync-range::-moz-range-progress {
          height: var(--slider-track-size);
          border-radius: 999px;
          background: var(--slider-fill-color);
        }
        .bte-sync-range::-moz-range-thumb {
          width: var(--slider-thumb-size);
          height: var(--slider-thumb-size);
          border-radius: 50%;
          border: 2px solid #fb7299;
          background: var(--slider-thumb-color);
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);
        }
        .bte-sync-range:focus-visible {
          outline: 2px solid #fb7299;
          outline-offset: 2px;
        }
        .bte-sync-scale {
          display: flex;
          justify-content: space-between;
          font-size: 10px;
          color: rgba(240, 241, 244, 0.5);
          margin-top: -2px;
        }
        .bte-sync-exact {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 8px;
        }
        .bte-sync-exact-label {
          font-size: 11.5px;
          color: rgba(240, 241, 244, 0.78);
        }
        .bte-sync-exact-box {
          display: inline-flex;
          align-items: center;
          gap: 4px;
        }
        .bte-sync-exact-input {
          width: 78px;
          min-height: 26px;
          padding: 3px 7px;
          border-radius: 6px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          background: rgba(255, 255, 255, 0.08);
          color: #ffffff;
          font: 600 12px/1.2 ui-monospace, Consolas, monospace;
          text-align: right;
        }
        .bte-sync-exact-unit {
          font-size: 11.5px;
          color: rgba(240, 241, 244, 0.6);
        }
        .bte-sync-foot {
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          padding-top: 7px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .bte-sync-status {
          font-size: 10.5px;
          color: rgba(240, 241, 244, 0.64);
        }
        .bte-sync-status-ok {
          color: #5ee298;
        }
        .bte-sync-status-warn {
          color: #ffb86c;
        }
        .bte-sync-pos-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 6px;
        }
        .bte-sync-drag-hint {
          font-size: 10px;
          color: rgba(240, 241, 244, 0.56);
          line-height: 1.3;
        }
        .bte-sync-reset-pos {
          flex: 0 0 auto;
          padding: 2px 7px;
          border-radius: 5px;
          border: 1px solid rgba(251, 114, 153, 0.45);
          background: rgba(251, 114, 153, 0.16);
          color: #ff9ab8;
          font-size: 10px;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
          transition: background .12s ease, color .12s ease;
        }
        .bte-sync-reset-pos:hover {
          background: rgba(251, 114, 153, 0.28);
          color: #ffffff;
        }
        .bte-sync-reset-pos[hidden] {
          display: none !important;
        }
        .bte-sync-shortcuts {
          font-size: 10px;
          color: rgba(240, 241, 244, 0.48);
        }
        .bte-sync-hud {
          position: absolute;
          top: 18px;
          left: 50%;
          transform: translate(-50%, -6px);
          padding: 6px 13px;
          border-radius: 999px;
          background: rgba(18, 20, 24, 0.88);
          border: 1px solid rgba(251, 114, 153, 0.45);
          color: #ffffff;
          font: 600 13px/1.2 'Segoe UI', system-ui, -apple-system, sans-serif;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.45);
          pointer-events: none;
          opacity: 0;
          transition: opacity .16s ease, transform .16s ease;
          z-index: 99998;
          white-space: nowrap;
        }
        .bte-sync-hud.bte-sync-hud-show {
          opacity: 1;
          transform: translate(-50%, 0);
        }
      `;
      (document.head || document.documentElement).appendChild(style);
    }
  }

  ROOT.SubtitleSyncUI = SubtitleSyncUI;
  ROOT.formatSubtitleOffset = formatOffsetSec;
})();

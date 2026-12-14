// =========================================================================
// RALLY 80s — Platform & Monetization Adapter (CrazyGames SDK v3 + Web/PWA)
// =========================================================================
(function (global) {
  const MIN_MIDGAME_INTERVAL_MS = 150000; // 2.5 min minimum between midgame ads (CrazyGames QA rule)
  const RACES_PER_MIDGAME = 2;

  const state = {
    sdkReady: false,
    isCrazyGames: false,
    adInProgress: false,
    sdkMuted: false,
    racesCompleted: 0,
    lastMidgameAt: 0,
    audioHook: null,
    pendingGameplay: null, // 'start' | 'stop' | null
    gameplayActive: false,
    commercialSafe: true, // PEGI 7 / Teen-safe build for CrazyGames, Poki & Google Play
  };

  function getSdk() {
    return (global.CrazyGames && global.CrazyGames.SDK) ? global.CrazyGames.SDK : null;
  }

  function applyMuteState() {
    const shouldMute = state.adInProgress || state.sdkMuted || document.hidden;
    if (state.audioHook && typeof state.audioHook.setAdMuted === 'function') {
      state.audioHook.setAdMuted(shouldMute);
    }
  }

  function sendGameplayState(next) {
    const sdk = getSdk();
    if (!sdk || !state.sdkReady || !sdk.game) {
      state.pendingGameplay = next;
      return;
    }
    if (next === 'start' && !state.gameplayActive) {
      state.gameplayActive = true;
      try { if (typeof sdk.game.gameplayStart === 'function') sdk.game.gameplayStart(); } catch (_) {}
    } else if (next === 'stop' && state.gameplayActive) {
      state.gameplayActive = false;
      try { if (typeof sdk.game.gameplayStop === 'function') sdk.game.gameplayStop(); } catch (_) {}
    }
  }

  function showSimulatedAdOverlay(label, onComplete) {
    const existing = document.getElementById('cg-sim-ad-overlay');
    if (existing) existing.remove();
    const overlay = document.createElement('div');
    overlay.id = 'cg-sim-ad-overlay';
    overlay.style.cssText = [
      'position:fixed;inset:0;z-index:9999;background:rgba(5,7,11,0.94);',
      'display:flex;align-items:center;justify-content:center;padding:16px;',
      'font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:#eef2f6;'
    ].join('');
    overlay.innerHTML = `
      <div style="max-width:360px;width:100%;background:linear-gradient(165deg,#252c38,#11151c);border:2px solid #f59e0b;border-radius:14px;padding:20px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,0.85);">
        <div style="font-size:11px;letter-spacing:0.14em;color:#f59e0b;font-weight:900;margin-bottom:8px;">CRAZYGAMES SDK · TEST REWARDED AD</div>
        <div style="font-size:14px;font-weight:800;margin-bottom:10px;">${label}</div>
        <div id="cg-sim-timer" style="font-size:28px;font-weight:900;color:#fde047;">2s</div>
        <div style="font-size:11px;color:#94a3b8;margin-top:8px;">Rewarded video preview</div>
      </div>
    `;
    document.body.appendChild(overlay);
    let secs = 2;
    const timer = setInterval(() => {
      secs--;
      const tEl = document.getElementById('cg-sim-timer');
      if (tEl) tEl.textContent = `${Math.max(0, secs)}s`;
      if (secs <= 0) {
        clearInterval(timer);
        overlay.remove();
        onComplete();
      }
    }, 650);
  }

  const Platform = {
    get COMMERCIAL_SAFE() { return state.commercialSafe; },
    get isCrazyGames() { return state.isCrazyGames; },
    get isAdPlaying() { return state.adInProgress; },

    async init(audioHook) {
      state.audioHook = audioHook || null;

      document.addEventListener('visibilitychange', () => {
        applyMuteState();
      });

      const sdk = getSdk();
      if (!sdk || typeof sdk.init !== 'function') {
        return;
      }
      try {
        await sdk.init();
        state.sdkReady = true;
        const env = sdk.environment || '';
        state.isCrazyGames = (env === 'crazygames' || env === 'local');

        // Listen to CrazyGames frame muteAudio setting
        if (sdk.game && sdk.game.settings) {
          state.sdkMuted = !!sdk.game.settings.muteAudio;
          applyMuteState();
        }
        if (sdk.game && typeof sdk.game.addSettingsChangeListener === 'function') {
          sdk.game.addSettingsChangeListener((settings) => {
            if (settings && typeof settings.muteAudio === 'boolean') {
              state.sdkMuted = settings.muteAudio;
              applyMuteState();
            }
          });
        }

        // Flush any gameplay state queued while SDK was initializing
        if (state.pendingGameplay === 'start') {
          sendGameplayState('start');
        }
        state.pendingGameplay = null;
      } catch (_) {
        state.sdkReady = false;
        state.isCrazyGames = false;
      }
    },

    gameplayStart() {
      sendGameplayState('start');
    },

    gameplayStop() {
      sendGameplayState('stop');
    },

    happytime() {
      const sdk = getSdk();
      if (sdk && state.sdkReady && sdk.game && typeof sdk.game.happytime === 'function') {
        try { sdk.game.happytime(); } catch (_) {}
      }
    },

    loadData(key) {
      // Only read SDK.data AFTER sdk.init() completes; always safe with localStorage!
      const sdk = getSdk();
      if (sdk && state.sdkReady && sdk.data && typeof sdk.data.getItem === 'function') {
        try {
          const v = sdk.data.getItem(key);
          if (v !== null && v !== undefined) return v;
        } catch (_) {}
      }
      try { return global.localStorage.getItem(key); } catch (_) { return null; }
    },

    saveData(key, value) {
      const sdk = getSdk();
      if (sdk && state.sdkReady && sdk.data && typeof sdk.data.setItem === 'function') {
        try { sdk.data.setItem(key, value); } catch (_) {}
      }
      try { global.localStorage.setItem(key, value); } catch (_) {}
    },

    showRewardedAd({ label = 'Rewarded Ad', onReward, onError } = {}) {
      if (state.adInProgress) return;
      const sdk = getSdk();

      if (sdk && state.sdkReady && sdk.ad && typeof sdk.ad.requestAd === 'function' && state.isCrazyGames) {
        state.adInProgress = true;
        applyMuteState();
        try {
          sdk.ad.requestAd('rewarded', {
            adStarted: () => { applyMuteState(); },
            adFinished: () => {
              state.adInProgress = false;
              applyMuteState();
              if (onReward) onReward();
            },
            adError: () => {
              state.adInProgress = false;
              applyMuteState();
              if (onError) onError();
            },
          });
        } catch (_) {
          state.adInProgress = false;
          applyMuteState();
          if (onError) onError();
        }
        return;
      }

      // Preview / offline / GitHub Pages simulation so player can test the rewarded loop end-to-end
      state.adInProgress = true;
      applyMuteState();
      showSimulatedAdOverlay(label, () => {
        state.adInProgress = false;
        applyMuteState();
        if (onReward) onReward();
      });
    },

    recordRaceFinished() {
      state.racesCompleted++;
    },

    maybeShowMidgameAd(onDone) {
      const finish = () => { if (onDone) onDone(); };
      const sdk = getSdk();
      const now = Date.now();
      const due = state.racesCompleted > 0
        && (state.racesCompleted % RACES_PER_MIDGAME === 0)
        && (now - state.lastMidgameAt >= MIN_MIDGAME_INTERVAL_MS);

      if (!due || state.adInProgress || !sdk || !state.sdkReady || !sdk.ad || !state.isCrazyGames) {
        finish();
        return;
      }

      state.adInProgress = true;
      state.lastMidgameAt = now;
      applyMuteState();
      try {
        sdk.ad.requestAd('midgame', {
          adStarted: () => { applyMuteState(); },
          adFinished: () => {
            state.adInProgress = false;
            applyMuteState();
            finish();
          },
          adError: () => {
            state.adInProgress = false;
            applyMuteState();
            finish();
          },
        });
      } catch (_) {
        state.adInProgress = false;
        applyMuteState();
        finish();
      }
    },
  };

  global.Platform = Platform;
})(window);

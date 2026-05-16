// Generic simulator page. Renders any simulator config from data/simulators.js
// via the six-section pattern: concept / scenarios / inputs / result / table / insight.
//
// Route: /pages/simulator/simulator?key=<simKey>&scenario=<optionalScenarioName>
//
// If `key` is omitted, falls back to the first simulator in SIMULATORS.

const { SIMULATORS } = require('../../data/simulators.js');
const math = require('../../utils/math.js');
const proxy = require('../../utils/proxy.js');

Page({
  data: {
    sim: null,
    available: [],
    paramValues: {},          // current input values, keyed by input.key
    currentScenario: '',
    scenarioDesc: '',
    result: null,             // { primary, table[], insight }
    proxyEnabled: false,
    liveStatus: ''
  },

  onLoad(opts) {
    const keys = Object.keys(SIMULATORS);
    const key = opts.key || keys[0];
    const sim = SIMULATORS[key];
    if (!sim) {
      this.setData({ available: keys });
      return;
    }

    const paramValues = {};
    sim.inputs.forEach(i => { paramValues[i.key] = i.default; });

    this.setData({
      sim,
      paramValues,
      proxyEnabled: proxy.proxyConfigured(),
      available: keys
    });

    if (opts.scenario) {
      this.applyScenarioByName(decodeURIComponent(opts.scenario));
    } else if (sim.scenarios && sim.scenarios.length) {
      this.applyScenarioByName(sim.scenarios[0].name);
    } else {
      this.compute();
    }

    wx.setNavigationBarTitle({ title: sim.title || '模拟器' });
  },

  applyScenarioByName(name) {
    const sim = this.data.sim;
    if (!sim || !sim.scenarios) return;
    const s = sim.scenarios.find(x => x.name === name);
    if (!s) return;
    const paramValues = Object.assign({}, this.data.paramValues, s.params || {});
    // If the scenario suggests a base rate, push it through to a slider input
    // named 'baseRate' if one exists. Most cycle-aware simulators have one.
    if (s.params && typeof s.params.suggestedRate === 'number') {
      const slider = sim.inputs.find(i => i.key === 'baseRate' && i.type === 'slider');
      if (slider) paramValues.baseRate = s.params.suggestedRate * 100;
    }
    this.setData({
      currentScenario: name,
      scenarioDesc: s.desc || '',
      paramValues
    });
    this.compute();
  },

  onScenarioTap(e) {
    this.applyScenarioByName(e.currentTarget.dataset.name);
  },

  onSliderChange(e) {
    const key = e.currentTarget.dataset.key;
    const v = e.detail.value;
    const paramValues = Object.assign({}, this.data.paramValues, { [key]: v });
    this.setData({ paramValues });
    this.compute();
  },

  onCfChange(e) {
    const idx = +e.currentTarget.dataset.idx;
    const key = e.currentTarget.dataset.key;
    const raw = e.detail.value;
    const v = raw === '' || raw === '-' ? 0 : Number(raw);
    if (!isFinite(v)) return;
    const arr = (this.data.paramValues[key] || []).slice();
    arr[idx] = v;
    const paramValues = Object.assign({}, this.data.paramValues, { [key]: arr });
    this.setData({ paramValues });
    this.compute();
  },

  syncLive() {
    const sim = this.data.sim;
    if (!sim || !sim.liveData) return;
    if (!proxy.proxyConfigured()) {
      this.setData({ liveStatus: '⚠️ 尚未配置代理 — 看 proxy-templates/' });
      return;
    }
    this.setData({ liveStatus: '同步中…' });
    proxy.fetchSeries(sim.liveData.series).then(r => {
      if (r.value == null) throw new Error('no data');
      let v = r.value;
      if (sim.liveData.transform && typeof math[sim.liveData.transform] === 'function') {
        v = math[sim.liveData.transform](v);
      }
      const paramValues = Object.assign({}, this.data.paramValues, { [sim.liveData.applyTo]: v });
      this.setData({
        paramValues,
        liveStatus: '✓ ' + (r.date || '') + ' · ' + (r.display || v)
      });
      this.compute();
    }).catch(err => {
      this.setData({ liveStatus: '⚠️ 拉取失败 · 检查域名白名单' });
    });
  },

  compute() {
    const sim = this.data.sim;
    if (!sim) return;
    const fn = math[sim.compute];
    if (typeof fn !== 'function') {
      this.setData({ result: { primary: '—', error: 'compute function "' + sim.compute + '" not found in utils/math.js' } });
      return;
    }
    const scenarioObj = sim.scenarios && sim.scenarios.find(s => s.name === this.data.currentScenario);
    const result = fn({ params: this.data.paramValues, scenario: scenarioObj || null });

    let insight = '';
    if (sim.insightLogic && typeof math[sim.insightLogic] === 'function') {
      try { insight = math[sim.insightLogic](result, this.data.paramValues) || ''; } catch (e) {}
    }
    this.setData({ result: Object.assign({ insight }, result) });
  }
});

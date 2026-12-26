import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const page = readFileSync(new URL('../../web/index.html', import.meta.url), 'utf8');
const source = (name) => {
  const start = page.indexOf(`    function ${name}(`);
  const end = page.indexOf('\n    }', start) + '\n    }'.length;
  assert(start >= 0 && end > start);
  return page.slice(start, end);
};

function setup({ unsaved = false, answer = false, fail = null } = {}) {
  const calls = [];
  const asked = [];
  const context = vm.createContext({
    cad: {
      has_unsaved_edits: () => unsaved,
      open_auto: () => calls.push('open'),
      command: (input) => { calls.push(input); if (input === fail) throw new Error('refused'); },
      cancel: () => calls.push('cancel'),
      get_state_json: () => JSON.stringify({ command_idle: true, input: '', report_visible: false }),
    },
    window: { confirm: (text) => { asked.push(text); return answer; } },
    drawingName: 'mine', message() {}, redraw() {},
  });
  for (const name of ['mayReplaceDrawing', 'openBytes', 'fitToScreen', 'zoom']) {
    vm.runInContext(source(name), context);
  }
  return { context, calls, asked };
}

test('opening over unsaved edits asks first, and declining keeps the drawing', () => {
  const s = setup({ unsaved: true, answer: false });
  vm.runInContext("openBytes(null, 'A.DWG')", s.context);
  assert.equal(s.asked.length, 1);
  assert.deepEqual(s.calls, []);
  assert.equal(s.context.drawingName, 'mine');
});

test('a confirmed or unedited drawing is replaced', () => {
  for (const options of [{ unsaved: true, answer: true }, { unsaved: false }]) {
    const s = setup(options);
    vm.runInContext("openBytes(null, 'A.DWG')", s.context);
    assert.equal(s.asked.length, options.unsaved ? 1 : 0);
    assert.equal(s.calls[0], 'open');
    assert.equal(s.context.drawingName, 'A');
  }
});

test('a refused fit or zoom leaves the ZOOM prompt', () => {
  let s = setup({ fail: 'E' });
  vm.runInContext('fitToScreen()', s.context);
  assert.deepEqual(s.calls, ['ZOOM', 'E', 'cancel']);
  s = setup({ fail: '2X' });
  vm.runInContext('zoom(2)', s.context);
  assert.deepEqual(s.calls, ['ZOOM', '2X', 'cancel']);
});

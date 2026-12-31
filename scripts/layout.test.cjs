const assert = require("node:assert/strict");
const { readFile } = require("node:fs/promises");
const { test } = require("node:test");
const { runInNewContext } = require("node:vm");

async function setup(t) {
  const handlers = new Map();
  const calls = [];
  const commands = {
    registerCommand(id, handler) {
      handlers.set(id, handler);
      return { dispose: () => handlers.delete(id) };
    },
    async executeCommand(...args) {
      calls.push(args);
    },
  };
  const module = { exports: {} };
  runInNewContext(await readFile("out/extension.js", "utf8"), {
    module,
    require(id) {
      assert.equal(id, "vscode");
      return { commands };
    },
  });
  const subscriptions = [];
  await module.exports.activate({ subscriptions });
  t.after(() => {
    module.exports.deactivate();
    subscriptions.forEach(item => item.dispose());
    assert.equal(handlers.size, 0);
  });
  calls.length = 0;
  return { calls, commands, run: id => handlers.get("editorMaximizer." + id)() };
}

const close = ["closeSidebar", "closeAuxiliaryBar", "closePanel"];
const focus = ["focusSideBar", "focusAuxiliaryBar", "terminal.focus"];
const actions = names => names.map(name => ["workbench.action." + name]);
const hidden = value => ["setContext", "editorMaximizer.isHidden", value];

test("restore only previously visible panels in order", async t => {
  const { calls, run } = await setup(t);
  const modes = ["none", "left", "right", "leftRight", "bottom", "leftBottom", "rightBottom", "all"];
  for (const [mask, mode] of modes.entries()) {
    await run("hide." + mode);
    await run("restore");
    await run("restore");
    const visible = focus.filter((_, index) => mask & (1 << index));
    assert.deepEqual(calls.splice(0), [
      ...actions(close), hidden(true), ...actions(visible), hidden(false),
    ]);
  }
});

test("ignore overlapping requests during both transitions", async t => {
  const { calls, run } = await setup(t);
  await Promise.all([run("hide.all"), run("restore"), run("hide.none")]);
  assert.deepEqual(calls.splice(0), [...actions(close), hidden(true)]);
  await Promise.all([run("hide.none"), run("restore"), run("hide.left")]);
  assert.deepEqual(calls, [...actions(focus), hidden(false)]);
});

test("retain the snapshot and release the guard after failures", async t => {
  const { calls, commands, run } = await setup(t);
  const execute = commands.executeCommand;
  commands.executeCommand = async () => { throw new Error("failed"); };
  await assert.rejects(run("hide.right"), /failed/);
  await assert.rejects(run("restore"), /failed/);
  commands.executeCommand = execute;
  await run("restore");
  assert.deepEqual(calls, [...actions([focus[1]]), hidden(false)]);
});

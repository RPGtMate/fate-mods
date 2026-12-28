//#region node_modules/.pnpm/@fate-app+mod-types@3.0.0_vue@3.5.40/node_modules/@fate-app/mod-types/dist/bundle.js
function e(e) {
	return e;
}
//#endregion
//#region src/stress.ts
function t(e, t, { open: n, locked: r }) {
	let i = (e) => (t) => ({
		count: t,
		checked: !1,
		disabled: e
	});
	for (let a of e.stress ?? []) a.rules !== t && (a.boxes = [...n.map(i(!1)), ...r.map(i(!0))], a.rules = t);
}
function n(e) {
	delete e.stress;
}
//#endregion
//#region bundle.ts
var r = "custom-academics", i = e({
	onInstall(e, n) {
		t(n, "rpgtmate@condensed", {
			open: [
				1,
				1,
				1
			],
			locked: [
				1,
				1,
				1
			]
		});
		let i = e.shared["sonder@core-skills"]?.skills;
		i && !i.has(r) && i.set(r, {
			id: r,
			name: "rpgtmate@condensed.academics",
			description: "",
			usage: {
				overcome: !0,
				advantage: !0,
				attack: !1,
				defend: !1
			}
		});
	},
	onUninstall(e, t) {
		n(t), delete t.skills?.[r];
		for (let e of t.stunts ?? []) e.skillId === r && delete e.skillId;
	}
});
//#endregion
export { i as default };

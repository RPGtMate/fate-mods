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
var r = e({
	onInstall(e, n) {
		t(n, "rpgtmate@accelerated", {
			open: [
				1,
				2,
				3
			],
			locked: []
		}), n.stress &&= n.stress.slice(0, 1).map((e) => ({
			...e,
			name: "sonder@core-stress.label"
		}));
	},
	onUninstall: (e, t) => n(t)
});
//#endregion
export { r as default };

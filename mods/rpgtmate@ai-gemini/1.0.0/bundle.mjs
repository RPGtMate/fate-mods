//#region ../../../ax/packages/mod-types/src/bundle.ts
function e(e) {
	return e;
}
//#endregion
//#region \0fate-sdk-shim:vue
var t = globalThis.FateSDK.vue;
t.BaseTransition, t.BaseTransitionPropsValidators, t.Comment, t.DeprecationTypes, t.EffectScope, t.ErrorCodes, t.ErrorTypeStrings;
var n = t.Fragment;
t.KeepAlive, t.ReactiveEffect, t.Static, t.Suspense, t.Teleport, t.Text, t.TrackOpTypes, t.Transition, t.TransitionGroup, t.TriggerOpTypes, t.VueElement, t.assertNumber, t.callWithAsyncErrorHandling, t.callWithErrorHandling, t.camelize, t.capitalize, t.cloneVNode, t.compatUtils, t.compile, t.computed, t.createApp;
var r = t.createBlock;
t.createCommentVNode;
var i = t.createElementBlock, a = t.createElementVNode;
t.createHydrationRenderer, t.createPropsRestProxy, t.createRenderer, t.createSSRApp, t.createSlots, t.createStaticVNode;
var o = t.createTextVNode, s = t.createVNode;
t.customRef, t.defineAsyncComponent;
var c = t.defineComponent;
t.defineCustomElement, t.defineEmits, t.defineExpose, t.defineModel, t.defineOptions, t.defineProps, t.defineSSRCustomElement, t.defineSlots, t.devtools, t.effect, t.effectScope, t.getCurrentInstance, t.getCurrentScope, t.getCurrentWatcher, t.getTransitionRawChildren, t.guardReactiveProps, t.h, t.handleError, t.hasInjectionContext, t.hydrate, t.hydrateOnIdle, t.hydrateOnInteraction, t.hydrateOnMediaQuery, t.hydrateOnVisible, t.initCustomFormatter, t.initDirectivesForSSR, t.inject, t.isMemoSame, t.isProxy, t.isReactive, t.isReadonly, t.isRef, t.isRuntimeOnly, t.isShallow, t.isVNode, t.markRaw, t.mergeDefaults, t.mergeModels, t.mergeProps, t.nextTick, t.nodeOps, t.normalizeClass, t.normalizeProps, t.normalizeStyle, t.onActivated, t.onBeforeMount, t.onBeforeUnmount, t.onBeforeUpdate, t.onDeactivated, t.onErrorCaptured, t.onMounted, t.onRenderTracked, t.onRenderTriggered, t.onScopeDispose, t.onServerPrefetch, t.onUnmounted, t.onUpdated, t.onWatcherCleanup;
var l = t.openBlock;
t.patchProp, t.popScopeId, t.provide, t.proxyRefs, t.pushScopeId, t.queuePostFlushCb, t.reactive, t.readonly;
var u = t.ref;
t.registerRuntimeCompiler, t.render;
var d = t.renderList;
t.renderSlot, t.resolveComponent, t.resolveDirective, t.resolveDynamicComponent, t.resolveFilter, t.resolveTransitionHooks, t.setBlockTracking, t.setDevtoolsHook, t.setTransitionHooks, t.shallowReactive, t.shallowReadonly, t.shallowRef, t.ssrContextKey, t.ssrUtils, t.stop;
var f = t.toDisplayString;
t.toHandlerKey, t.toHandlers, t.toRaw, t.toRef, t.toRefs, t.toValue, t.transformVNodeArgs, t.triggerRef;
var p = t.unref;
t.useAttrs, t.useCssModule, t.useCssVars, t.useHost, t.useId, t.useModel, t.useSSRContext, t.useShadowRoot, t.useSlots, t.useTemplateRef, t.useTransitionState, t.vModelCheckbox, t.vModelDynamic, t.vModelRadio, t.vModelSelect, t.vModelText, t.vShow, t.version, t.warn, t.watch, t.watchEffect, t.watchPostEffect, t.watchSyncEffect, t.withAsyncContext;
var m = t.withCtx;
t.withDefaults, t.withDirectives, t.withKeys, t.withMemo;
var h = t.withModifiers;
t.withScopeId;
var g = {
	appVersion: ">=2.0.0",
	author: {
		github: "RPGtMate",
		name: "RPGtMate"
	},
	capabilities: ["extension"],
	dependencies: { "rpgtmate@ai": "^1.0.0" },
	description: {
		full: "t.description.full",
		short: "t.description.short"
	},
	entry: "bundle.mjs",
	id: "rpgtmate@ai-gemini",
	languages: ["en", "ru"],
	loadPriority: 150,
	name: "t.name",
	sdk: "^3.1.0",
	tags: ["ai"],
	version: "1.0.0"
}, _ = globalThis.FateSDK.ionicVue;
_.IonAccordion, _.IonAccordionGroup, _.IonActionSheet, _.IonAlert, _.IonApp, _.IonAvatar, _.IonBackButton, _.IonBackdrop, _.IonBadge, _.IonBreadcrumb, _.IonBreadcrumbs;
var v = _.IonButton;
_.IonButtons, _.IonCard, _.IonCardContent, _.IonCardHeader, _.IonCardSubtitle, _.IonCardTitle, _.IonCheckbox, _.IonChip, _.IonCol, _.IonContent, _.IonDatetime, _.IonDatetimeButton, _.IonFab, _.IonFabButton, _.IonFabList, _.IonFooter, _.IonGrid, _.IonHeader, _.IonIcon, _.IonImg, _.IonInfiniteScroll, _.IonInfiniteScrollContent;
var y = _.IonInput;
_.IonInputOtp, _.IonInputPasswordToggle, _.IonItem, _.IonItemDivider, _.IonItemGroup, _.IonItemOption, _.IonItemOptions, _.IonItemSliding, _.IonLabel, _.IonList, _.IonListHeader, _.IonLoading, _.IonMenu, _.IonMenuButton, _.IonMenuToggle, _.IonModal, _.IonNav, _.IonNavLink, _.IonNote, _.IonPage, _.IonPicker, _.IonPickerColumn, _.IonPickerColumnOption, _.IonPickerLegacy, _.IonPopover, _.IonProgressBar, _.IonRadio, _.IonRadioGroup, _.IonRange, _.IonRefresher, _.IonRefresherContent, _.IonReorder, _.IonReorderGroup, _.IonRippleEffect, _.IonRouterOutlet, _.IonRow, _.IonSearchbar, _.IonSegment, _.IonSegmentButton, _.IonSegmentContent, _.IonSegmentView;
var b = _.IonSelect;
_.IonSelectModal;
var x = _.IonSelectOption;
_.IonSkeletonText, _.IonSpinner, _.IonSplitPane, _.IonTab, _.IonTabBar, _.IonTabButton, _.IonTabs, _.IonText, _.IonTextarea, _.IonThumbnail, _.IonTitle, _.IonToast, _.IonToggle, _.IonToolbar, _.IonicSafeString, _.IonicSlides, _.IonicVue, _.actionSheetController, _.alertController, _.createAnimation, _.createGesture, _.getIonPageElement, _.getPlatforms, _.getTimeGivenProgression, _.iosTransitionAnimation, _.isPlatform, _.loadingController, _.mdTransitionAnimation, _.menuController, _.modalController, _.onIonViewDidEnter, _.onIonViewDidLeave, _.onIonViewWillEnter, _.onIonViewWillLeave, _.openURL, _.pickerController, _.popoverController, _.toastController, _.useBackButton, _.useIonRouter, _.useKeyboard;
//#endregion
//#region src/Settings.vue?vue&type=script&setup=true&lang.ts
var S = { "data-testid": "gemini-has-key" }, C = /* @__PURE__ */ c({
	__name: "Settings",
	setup(e) {
		let t = u("");
		async function c() {
			await k({ key: t.value.trim() }), t.value = "";
		}
		return (e, u) => (l(), i(n, null, [
			a("p", null, f(e.$t(p(w)("privacy"))), 1),
			p(E).key ? (l(), i(n, { key: 0 }, [a("p", S, "✓ " + f(e.$t(p(w)("hasKey"))), 1), s(p(v), {
				fill: "outline",
				"data-testid": "gemini-forget",
				onClick: u[0] ||= (e) => p(k)({ key: "" })
			}, {
				default: m(() => [o(f(e.$t(p(w)("forget"))), 1)]),
				_: 1
			})], 64)) : (l(), i("form", {
				key: 1,
				onSubmit: h(c, ["prevent"])
			}, [
				a("p", null, [o(f(e.$t(p(w)("howTo"))) + " ", 1), u[3] ||= a("span", { dir: "ltr" }, "aistudio.google.com/apikey", -1)]),
				s(p(y), {
					modelValue: t.value,
					"onUpdate:modelValue": u[1] ||= (e) => t.value = e,
					type: "password",
					autocomplete: "off",
					"label-placement": "stacked",
					label: e.$t(p(w)("key")),
					"data-testid": "gemini-key"
				}, null, 8, ["modelValue", "label"]),
				s(p(v), {
					type: "submit",
					expand: "block",
					disabled: !t.value.trim(),
					"data-testid": "gemini-save"
				}, {
					default: m(() => [o(f(e.$t(p(w)("save"))), 1)]),
					_: 1
				}, 8, ["disabled"])
			], 32)),
			s(p(b), {
				value: p(E).model,
				interface: "popover",
				label: e.$t(p(w)("model")),
				onIonChange: u[2] ||= (e) => p(k)({ model: e.detail.value })
			}, {
				default: m(() => [(l(!0), i(n, null, d(p(T), (e) => (l(), r(p(x), {
					key: e,
					value: e
				}, {
					default: m(() => [o(f(e), 1)]),
					_: 2
				}, 1032, ["value"]))), 128))]),
				_: 1
			}, 8, ["value", "label"])
		], 64));
	}
}), w = (e) => `${g.id}.${e}`, T = ["gemini-3.5-flash-lite", "gemini-3.8-flash"], E = u({
	key: "",
	model: T[0]
}), D, O;
async function k(e) {
	let t = {
		...E.value,
		...e
	};
	await D.store.set({ saved: t }), E.value = t;
}
async function A({ system: e, prompt: t, schema: n, maxTokens: r, temperature: i, signal: a }) {
	let o;
	try {
		o = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(E.value.model)}:generateContent`, {
			method: "POST",
			signal: a,
			headers: {
				"content-type": "application/json",
				"x-goog-api-key": E.value.key
			},
			body: JSON.stringify({
				systemInstruction: { parts: [{ text: e }] },
				contents: [{
					role: "user",
					parts: [{ text: t }]
				}],
				generationConfig: {
					responseMimeType: "application/json",
					responseJsonSchema: n,
					maxOutputTokens: r + 1e3,
					temperature: i,
					thinkingConfig: { thinkingLevel: "MINIMAL" }
				}
			})
		});
	} catch (e) {
		throw a.throwIfAborted(), e instanceof TypeError ? O.error("offline") : e;
	}
	let s = await o.json().catch(() => ({}));
	if (!o.ok) throw (s.error?.details?.find((e) => e.reason)?.reason)?.startsWith("API_KEY") || o.status === 401 || o.status === 403 ? O.error("key") : o.status === 429 ? O.error("limit") : o.status === 404 ? O.error("model") : o.status >= 500 ? O.error("busy") : Error(s.error?.message ?? String(o.status));
	return (s.candidates?.[0]?.content?.parts ?? []).filter((e) => !e.thought).map((e) => e.text ?? "").join("");
}
async function j(e) {
	D = e, O = D.use("rpgtmate@ai"), E.value = {
		...E.value,
		...await D.store.get("saved")
	}, O.addProvider({
		id: g.id,
		name: w("name"),
		about: w("about"),
		ready: () => !!E.value.key,
		settings: C,
		ask: A
	});
}
//#endregion
//#region bundle.ts
var M = e({ extension: { setup: j } });
//#endregion
export { M as default };

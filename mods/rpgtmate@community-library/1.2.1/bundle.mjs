(function(){try{if(typeof document<`u`){var e=document.createElement(`style`);e.appendChild(document.createTextNode(`.search[data-v-66f588b0]{padding:0}.ideas[data-v-66f588b0]{gap:.75rem;margin:.5rem 0 0;padding:0;list-style:none;display:grid}.idea[data-v-66f588b0]{text-align:start;width:100%;color:inherit;border:1px solid var(--ion-color-medium);cursor:pointer;background:0 0;border-radius:4px;gap:.25rem;padding:1rem;font-size:1rem;display:grid}.idea.taken[data-v-66f588b0]{border-color:var(--ion-color-primary);background:color-mix(in srgb, var(--ion-color-primary) 15%, transparent)}.name[data-v-66f588b0]{font-size:1.125rem}.idea em[data-v-66f588b0],.authors[data-v-66f588b0]{font-size:.875rem}.idea small[data-v-66f588b0]{opacity:.7}.empty[data-v-66f588b0]{text-align:center;opacity:.7}.authors[data-v-66f588b0]{overflow-wrap:anywhere;margin-top:1.5rem}.kinds[data-v-fc27702d]{flex-wrap:wrap;gap:.5rem;display:flex}.kinds ion-button[data-v-fc27702d]{flex:1}.note[data-v-ffb5e189]{text-align:center;padding:.5rem;display:block}.plus[data-v-ccd9c6c4]{color:inherit;background:0 0;padding:0;font-size:1.5rem;display:flex}.stunt[data-v-ccd9c6c4]{border:1px solid color-mix(in srgb, currentColor 25%, transparent);background:var(--color-background-2,transparent);border-radius:8px;margin-bottom:.6rem}.body[data-v-ccd9c6c4]{text-align:start;width:100%;color:inherit;overflow-wrap:anywhere;background:0 0;flex-direction:column;gap:.25rem;padding:.75rem;display:flex}.body small[data-v-ccd9c6c4]{opacity:.7;font-style:italic}.used[data-v-ccd9c6c4]{padding:0 .75rem .75rem}.empty[data-v-ccd9c6c4],.count[data-v-ccd9c6c4]{text-align:center;opacity:.7;margin:.5rem 0}h2[data-v-ccd9c6c4]{margin:1.25rem 0 .75rem;font-size:1.1rem;font-weight:700}
/*$vite$:1*/`)),document.head.appendChild(e)}}catch(e){console.error(`vite-plugin-css-injected-by-js`,e)}})();//#region node_modules/.pnpm/@fate-app+mod-types@3.0.0_vue@3.5.40/node_modules/@fate-app/mod-types/dist/bundle.js
function e(e) {
	return e;
}
var t = /^[a-z0-9-]+@[a-z0-9-]+$/;
function n(e, n) {
	if (!t.test(e)) throw Error(`"${String(e)}" is not a valid mod id — expected "author@name"`);
	if (typeof n != "string" || n.length === 0) throw Error("mod data key must be a non-empty string");
	return `${e}.${n}`;
}
function r(e, t, r) {
	return e[n(t, r)];
}
function i(e, t, r, i) {
	e[n(t, r)] = i;
}
function a(e, t, r) {
	let i = e;
	if (r !== void 0) {
		delete i[n(t, r)];
		return;
	}
	let a = n(t, "_").slice(0, -1);
	for (let e of Object.keys(i)) e.startsWith(a) && delete i[e];
}
//#endregion
//#region node_modules/.pnpm/@fate-app+mod-types@3.0.0_vue@3.5.40/node_modules/@fate-app/mod-types/dist/components.js
function o(e) {
	let t = globalThis.FateSDK?.components?.[e];
	if (!t) throw Error(`@fate-app/mod-types: FateSDK.components.${e} is unavailable - this mod needs host SDK ^3.0.0 or newer, and "sheetComponents" in its own manifest.json "capabilities" (that's what triggers the host to load it).`);
	return t;
}
function s(e) {
	return new Proxy({}, { get(t, n, r) {
		return Reflect.get(o(e), n, r);
	} });
}
var c = /* @__PURE__ */ s("SheetSection"), l = globalThis.FateSDK.vue;
l.BaseTransition, l.BaseTransitionPropsValidators, l.Comment, l.DeprecationTypes, l.EffectScope, l.ErrorCodes, l.ErrorTypeStrings;
var u = l.Fragment;
l.KeepAlive, l.ReactiveEffect, l.Static, l.Suspense, l.Teleport, l.Text, l.TrackOpTypes, l.Transition, l.TransitionGroup, l.TriggerOpTypes, l.VueElement, l.assertNumber, l.callWithAsyncErrorHandling, l.callWithErrorHandling, l.camelize, l.capitalize, l.cloneVNode, l.compatUtils, l.compile;
var d = l.computed;
l.createApp;
var f = l.createBlock, p = l.createCommentVNode, m = l.createElementBlock, h = l.createElementVNode;
l.createHydrationRenderer, l.createPropsRestProxy, l.createRenderer, l.createSSRApp, l.createSlots, l.createStaticVNode;
var g = l.createTextVNode, _ = l.createVNode;
l.customRef, l.defineAsyncComponent;
var v = l.defineComponent;
l.defineCustomElement, l.defineEmits, l.defineExpose, l.defineModel, l.defineOptions, l.defineProps, l.defineSSRCustomElement, l.defineSlots, l.devtools, l.effect, l.effectScope, l.getCurrentInstance, l.getCurrentScope, l.getCurrentWatcher, l.getTransitionRawChildren, l.guardReactiveProps, l.h, l.handleError, l.hasInjectionContext, l.hydrate, l.hydrateOnIdle, l.hydrateOnInteraction, l.hydrateOnMediaQuery, l.hydrateOnVisible, l.initCustomFormatter, l.initDirectivesForSSR;
var y = l.inject;
l.isMemoSame, l.isProxy, l.isReactive, l.isReadonly, l.isRef, l.isRuntimeOnly, l.isShallow, l.isVNode, l.markRaw, l.mergeDefaults;
var b = l.mergeModels;
l.mergeProps;
var x = l.nextTick;
l.nodeOps;
var ee = l.normalizeClass;
l.normalizeProps, l.normalizeStyle, l.onActivated, l.onBeforeMount, l.onBeforeUnmount, l.onBeforeUpdate, l.onDeactivated, l.onErrorCaptured, l.onMounted, l.onRenderTracked, l.onRenderTriggered, l.onScopeDispose, l.onServerPrefetch, l.onUnmounted, l.onUpdated, l.onWatcherCleanup;
var S = l.openBlock;
l.patchProp, l.popScopeId, l.provide, l.proxyRefs, l.pushScopeId, l.queuePostFlushCb, l.reactive, l.readonly;
var C = l.ref;
l.registerRuntimeCompiler, l.render;
var w = l.renderList, T = l.renderSlot;
l.resolveComponent, l.resolveDirective, l.resolveDynamicComponent, l.resolveFilter, l.resolveTransitionHooks, l.setBlockTracking, l.setDevtoolsHook, l.setTransitionHooks, l.shallowReactive, l.shallowReadonly, l.shallowRef, l.ssrContextKey, l.ssrUtils, l.stop;
var E = l.toDisplayString;
l.toHandlerKey, l.toHandlers, l.toRaw, l.toRef, l.toRefs, l.toValue, l.transformVNodeArgs, l.triggerRef;
var D = l.unref;
l.useAttrs, l.useCssModule, l.useCssVars, l.useHost, l.useId;
var O = l.useModel;
l.useSSRContext, l.useShadowRoot, l.useSlots, l.useTemplateRef, l.useTransitionState, l.vModelCheckbox, l.vModelDynamic, l.vModelRadio, l.vModelSelect, l.vModelText, l.vShow, l.version, l.warn, l.watch, l.watchEffect, l.watchPostEffect, l.watchSyncEffect, l.withAsyncContext;
var k = l.withCtx;
l.withDefaults, l.withDirectives, l.withKeys, l.withMemo, l.withModifiers, l.withScopeId;
//#endregion
//#region \0fate-sdk-shim:@ionic/vue
var A = globalThis.FateSDK.ionicVue;
A.IonAccordion, A.IonAccordionGroup, A.IonActionSheet, A.IonAlert, A.IonApp, A.IonAvatar, A.IonBackButton, A.IonBackdrop, A.IonBadge, A.IonBreadcrumb, A.IonBreadcrumbs;
var j = A.IonButton, M = A.IonButtons;
A.IonCard, A.IonCardContent, A.IonCardHeader, A.IonCardSubtitle, A.IonCardTitle;
var N = A.IonCheckbox;
A.IonChip, A.IonCol;
var te = A.IonContent;
A.IonDatetime, A.IonDatetimeButton, A.IonFab, A.IonFabButton, A.IonFabList, A.IonFooter, A.IonGrid;
var ne = A.IonHeader, P = A.IonIcon;
A.IonImg, A.IonInfiniteScroll, A.IonInfiniteScrollContent;
var re = A.IonInput;
A.IonInputOtp, A.IonInputPasswordToggle;
var F = A.IonItem;
A.IonItemDivider, A.IonItemGroup, A.IonItemOption, A.IonItemOptions, A.IonItemSliding, A.IonLabel;
var ie = A.IonList;
A.IonListHeader, A.IonLoading, A.IonMenu, A.IonMenuButton, A.IonMenuToggle;
var ae = A.IonModal;
A.IonNav, A.IonNavLink;
var oe = A.IonNote;
A.IonPage, A.IonPicker, A.IonPickerColumn, A.IonPickerColumnOption, A.IonPickerLegacy, A.IonPopover, A.IonProgressBar, A.IonRadio, A.IonRadioGroup, A.IonRange, A.IonRefresher, A.IonRefresherContent, A.IonReorder, A.IonReorderGroup, A.IonRippleEffect, A.IonRouterOutlet, A.IonRow;
var se = A.IonSearchbar;
A.IonSegment, A.IonSegmentButton, A.IonSegmentContent, A.IonSegmentView;
var I = A.IonSelect;
A.IonSelectModal;
var L = A.IonSelectOption;
A.IonSkeletonText, A.IonSpinner, A.IonSplitPane, A.IonTab, A.IonTabBar, A.IonTabButton, A.IonTabs, A.IonText;
var ce = A.IonTextarea;
A.IonThumbnail;
var le = A.IonTitle;
A.IonToast, A.IonToggle;
var ue = A.IonToolbar;
A.IonicSafeString, A.IonicSlides, A.IonicVue, A.actionSheetController, A.alertController, A.createAnimation, A.createGesture, A.getIonPageElement, A.getPlatforms, A.getTimeGivenProgression, A.iosTransitionAnimation, A.isPlatform, A.loadingController, A.mdTransitionAnimation, A.menuController, A.modalController, A.onIonViewDidEnter, A.onIonViewDidLeave, A.onIonViewWillEnter, A.onIonViewWillLeave, A.openURL, A.pickerController, A.popoverController, A.toastController, A.useBackButton, A.useIonRouter, A.useKeyboard;
//#endregion
//#region \0fate-sdk-shim:ionicons/icons
var R = globalThis.FateSDK.ionicons;
R.accessibility, R.accessibilityOutline, R.accessibilitySharp;
var de = R.add;
R.addCircle, R.addCircleOutline, R.addCircleSharp, R.addOutline, R.addSharp, R.airplane, R.airplaneOutline, R.airplaneSharp, R.alarm, R.alarmOutline, R.alarmSharp, R.albums, R.albumsOutline, R.albumsSharp, R.alert, R.alertCircle, R.alertCircleOutline, R.alertCircleSharp, R.alertOutline, R.alertSharp, R.americanFootball, R.americanFootballOutline, R.americanFootballSharp, R.analytics, R.analyticsOutline, R.analyticsSharp, R.aperture, R.apertureOutline, R.apertureSharp, R.apps, R.appsOutline, R.appsSharp, R.archive, R.archiveOutline, R.archiveSharp, R.arrowBack, R.arrowBackCircle, R.arrowBackCircleOutline, R.arrowBackCircleSharp, R.arrowBackOutline, R.arrowBackSharp, R.arrowDown, R.arrowDownCircle, R.arrowDownCircleOutline, R.arrowDownCircleSharp, R.arrowDownLeftBox, R.arrowDownLeftBoxOutline, R.arrowDownLeftBoxSharp, R.arrowDownOutline, R.arrowDownRightBox, R.arrowDownRightBoxOutline, R.arrowDownRightBoxSharp, R.arrowDownSharp, R.arrowForward, R.arrowForwardCircle, R.arrowForwardCircleOutline, R.arrowForwardCircleSharp, R.arrowForwardOutline, R.arrowForwardSharp, R.arrowRedo, R.arrowRedoCircle, R.arrowRedoCircleOutline, R.arrowRedoCircleSharp, R.arrowRedoOutline, R.arrowRedoSharp, R.arrowUndo, R.arrowUndoCircle, R.arrowUndoCircleOutline, R.arrowUndoCircleSharp, R.arrowUndoOutline, R.arrowUndoSharp, R.arrowUp, R.arrowUpCircle, R.arrowUpCircleOutline, R.arrowUpCircleSharp, R.arrowUpLeftBox, R.arrowUpLeftBoxOutline, R.arrowUpLeftBoxSharp, R.arrowUpOutline, R.arrowUpRightBox, R.arrowUpRightBoxOutline, R.arrowUpRightBoxSharp, R.arrowUpSharp, R.at, R.atCircle, R.atCircleOutline, R.atCircleSharp, R.atOutline, R.atSharp, R.attach, R.attachOutline, R.attachSharp, R.backspace, R.backspaceOutline, R.backspaceSharp, R.bag, R.bagAdd, R.bagAddOutline, R.bagAddSharp, R.bagCheck, R.bagCheckOutline, R.bagCheckSharp, R.bagHandle, R.bagHandleOutline, R.bagHandleSharp, R.bagOutline, R.bagRemove, R.bagRemoveOutline, R.bagRemoveSharp, R.bagSharp, R.balloon, R.balloonOutline, R.balloonSharp, R.ban, R.banOutline, R.banSharp, R.bandage, R.bandageOutline, R.bandageSharp, R.barChart, R.barChartOutline, R.barChartSharp, R.barbell, R.barbellOutline, R.barbellSharp, R.barcode, R.barcodeOutline, R.barcodeSharp, R.baseball, R.baseballOutline, R.baseballSharp, R.basket, R.basketOutline, R.basketSharp, R.basketball, R.basketballOutline, R.basketballSharp, R.batteryCharging, R.batteryChargingOutline, R.batteryChargingSharp, R.batteryDead, R.batteryDeadOutline, R.batteryDeadSharp, R.batteryFull, R.batteryFullOutline, R.batteryFullSharp, R.batteryHalf, R.batteryHalfOutline, R.batteryHalfSharp, R.beaker, R.beakerOutline, R.beakerSharp, R.bed, R.bedOutline, R.bedSharp, R.beer, R.beerOutline, R.beerSharp, R.bicycle, R.bicycleOutline, R.bicycleSharp, R.binoculars, R.binocularsOutline, R.binocularsSharp, R.bluetooth, R.bluetoothOutline, R.bluetoothSharp, R.boat, R.boatOutline, R.boatSharp, R.body, R.bodyOutline, R.bodySharp, R.bonfire, R.bonfireOutline, R.bonfireSharp, R.book, R.bookOutline, R.bookSharp, R.bookmark, R.bookmarkOutline, R.bookmarkSharp, R.bookmarks, R.bookmarksOutline, R.bookmarksSharp, R.bowlingBall, R.bowlingBallOutline, R.bowlingBallSharp, R.briefcase, R.briefcaseOutline, R.briefcaseSharp, R.browsers, R.browsersOutline, R.browsersSharp, R.brush, R.brushOutline, R.brushSharp, R.bug, R.bugOutline, R.bugSharp, R.build, R.buildOutline, R.buildSharp, R.bulb;
var z = R.bulbOutline;
R.bulbSharp, R.bus, R.busOutline, R.busSharp, R.business, R.businessOutline, R.businessSharp, R.cafe, R.cafeOutline, R.cafeSharp, R.calculator, R.calculatorOutline, R.calculatorSharp, R.calendar, R.calendarClear, R.calendarClearOutline, R.calendarClearSharp, R.calendarNumber, R.calendarNumberOutline, R.calendarNumberSharp, R.calendarOutline, R.calendarSharp, R.call, R.callOutline, R.callSharp, R.camera, R.cameraOutline, R.cameraReverse, R.cameraReverseOutline, R.cameraReverseSharp, R.cameraSharp, R.car, R.carOutline, R.carSharp, R.carSport, R.carSportOutline, R.carSportSharp, R.card, R.cardOutline, R.cardSharp, R.caretBack, R.caretBackCircle, R.caretBackCircleOutline, R.caretBackCircleSharp, R.caretBackOutline, R.caretBackSharp, R.caretDown, R.caretDownCircle, R.caretDownCircleOutline, R.caretDownCircleSharp, R.caretDownOutline, R.caretDownSharp, R.caretForward, R.caretForwardCircle, R.caretForwardCircleOutline, R.caretForwardCircleSharp, R.caretForwardOutline, R.caretForwardSharp, R.caretUp, R.caretUpCircle, R.caretUpCircleOutline, R.caretUpCircleSharp, R.caretUpOutline, R.caretUpSharp, R.cart, R.cartOutline, R.cartSharp, R.cash, R.cashOutline, R.cashSharp, R.cellular, R.cellularOutline, R.cellularSharp, R.chatbox, R.chatboxEllipses, R.chatboxEllipsesOutline, R.chatboxEllipsesSharp, R.chatboxOutline, R.chatboxSharp, R.chatbubble, R.chatbubbleEllipses, R.chatbubbleEllipsesOutline, R.chatbubbleEllipsesSharp, R.chatbubbleOutline, R.chatbubbleSharp, R.chatbubbles, R.chatbubblesOutline, R.chatbubblesSharp, R.checkbox, R.checkboxOutline, R.checkboxSharp, R.checkmark, R.checkmarkCircle, R.checkmarkCircleOutline, R.checkmarkCircleSharp, R.checkmarkDone, R.checkmarkDoneCircle, R.checkmarkDoneCircleOutline, R.checkmarkDoneCircleSharp, R.checkmarkDoneOutline, R.checkmarkDoneSharp, R.checkmarkOutline, R.checkmarkSharp, R.chevronBack, R.chevronBackCircle, R.chevronBackCircleOutline, R.chevronBackCircleSharp, R.chevronBackOutline, R.chevronBackSharp, R.chevronCollapse, R.chevronCollapseOutline, R.chevronCollapseSharp, R.chevronDown, R.chevronDownCircle, R.chevronDownCircleOutline, R.chevronDownCircleSharp, R.chevronDownOutline, R.chevronDownSharp, R.chevronExpand, R.chevronExpandOutline, R.chevronExpandSharp, R.chevronForward, R.chevronForwardCircle, R.chevronForwardCircleOutline, R.chevronForwardCircleSharp, R.chevronForwardOutline, R.chevronForwardSharp, R.chevronUp, R.chevronUpCircle, R.chevronUpCircleOutline, R.chevronUpCircleSharp, R.chevronUpOutline, R.chevronUpSharp, R.clipboard, R.clipboardOutline, R.clipboardSharp;
var fe = R.close;
R.closeCircle, R.closeCircleOutline, R.closeCircleSharp, R.closeOutline, R.closeSharp, R.cloud, R.cloudCircle, R.cloudCircleOutline, R.cloudCircleSharp, R.cloudDone, R.cloudDoneOutline, R.cloudDoneSharp, R.cloudDownload, R.cloudDownloadOutline, R.cloudDownloadSharp, R.cloudOffline, R.cloudOfflineOutline, R.cloudOfflineSharp, R.cloudOutline, R.cloudSharp, R.cloudUpload, R.cloudUploadOutline, R.cloudUploadSharp, R.cloudy, R.cloudyNight, R.cloudyNightOutline, R.cloudyNightSharp, R.cloudyOutline, R.cloudySharp, R.code, R.codeDownload, R.codeDownloadOutline, R.codeDownloadSharp, R.codeOutline, R.codeSharp, R.codeSlash, R.codeSlashOutline, R.codeSlashSharp, R.codeWorking, R.codeWorkingOutline, R.codeWorkingSharp, R.cog, R.cogOutline, R.cogSharp, R.colorFill, R.colorFillOutline, R.colorFillSharp, R.colorFilter, R.colorFilterOutline, R.colorFilterSharp, R.colorPalette, R.colorPaletteOutline, R.colorPaletteSharp, R.colorWand, R.colorWandOutline, R.colorWandSharp, R.compass, R.compassOutline, R.compassSharp, R.construct, R.constructOutline, R.constructSharp, R.contract, R.contractOutline, R.contractSharp, R.contrast, R.contrastOutline, R.contrastSharp, R.copy, R.copyOutline, R.copySharp, R.create, R.createOutline, R.createSharp, R.crop, R.cropOutline, R.cropSharp, R.cube, R.cubeOutline, R.cubeSharp, R.cut, R.cutOutline, R.cutSharp, R.desktop, R.desktopOutline, R.desktopSharp, R.diamond, R.diamondOutline, R.diamondSharp, R.dice, R.diceOutline, R.diceSharp, R.disc, R.discOutline, R.discSharp, R.document, R.documentAttach, R.documentAttachOutline, R.documentAttachSharp, R.documentLock, R.documentLockOutline, R.documentLockSharp, R.documentOutline, R.documentSharp, R.documentText, R.documentTextOutline, R.documentTextSharp, R.documents, R.documentsOutline, R.documentsSharp, R.download, R.downloadOutline, R.downloadSharp, R.duplicate, R.duplicateOutline, R.duplicateSharp, R.ear, R.earOutline, R.earSharp, R.earth, R.earthOutline, R.earthSharp, R.easel, R.easelOutline, R.easelSharp, R.egg, R.eggOutline, R.eggSharp, R.ellipse, R.ellipseOutline, R.ellipseSharp, R.ellipsisHorizontal, R.ellipsisHorizontalCircle, R.ellipsisHorizontalCircleOutline, R.ellipsisHorizontalCircleSharp, R.ellipsisHorizontalOutline, R.ellipsisHorizontalSharp, R.ellipsisVertical, R.ellipsisVerticalCircle, R.ellipsisVerticalCircleOutline, R.ellipsisVerticalCircleSharp, R.ellipsisVerticalOutline, R.ellipsisVerticalSharp, R.enter, R.enterOutline, R.enterSharp, R.exit, R.exitOutline, R.exitSharp, R.expand, R.expandOutline, R.expandSharp, R.extensionPuzzle, R.extensionPuzzleOutline, R.extensionPuzzleSharp, R.eye, R.eyeOff, R.eyeOffOutline, R.eyeOffSharp, R.eyeOutline, R.eyeSharp, R.eyedrop, R.eyedropOutline, R.eyedropSharp, R.fastFood, R.fastFoodOutline, R.fastFoodSharp, R.female, R.femaleOutline, R.femaleSharp, R.fileTray, R.fileTrayFull, R.fileTrayFullOutline, R.fileTrayFullSharp, R.fileTrayOutline, R.fileTraySharp, R.fileTrayStacked, R.fileTrayStackedOutline, R.fileTrayStackedSharp, R.film, R.filmOutline, R.filmSharp, R.filter, R.filterCircle, R.filterCircleOutline, R.filterCircleSharp, R.filterOutline, R.filterSharp, R.fingerPrint, R.fingerPrintOutline, R.fingerPrintSharp, R.fish, R.fishOutline, R.fishSharp, R.fitness, R.fitnessOutline, R.fitnessSharp, R.flag, R.flagOutline, R.flagSharp, R.flame, R.flameOutline, R.flameSharp, R.flash, R.flashOff, R.flashOffOutline, R.flashOffSharp, R.flashOutline, R.flashSharp, R.flashlight, R.flashlightOutline, R.flashlightSharp, R.flask, R.flaskOutline, R.flaskSharp, R.flower, R.flowerOutline, R.flowerSharp, R.folder, R.folderOpen, R.folderOpenOutline, R.folderOpenSharp, R.folderOutline, R.folderSharp, R.football, R.footballOutline, R.footballSharp, R.footsteps, R.footstepsOutline, R.footstepsSharp, R.funnel, R.funnelOutline, R.funnelSharp, R.gameController, R.gameControllerOutline, R.gameControllerSharp, R.gift, R.giftOutline, R.giftSharp, R.gitBranch, R.gitBranchOutline, R.gitBranchSharp, R.gitCommit, R.gitCommitOutline, R.gitCommitSharp, R.gitCompare, R.gitCompareOutline, R.gitCompareSharp, R.gitMerge, R.gitMergeOutline, R.gitMergeSharp, R.gitNetwork, R.gitNetworkOutline, R.gitNetworkSharp, R.gitPullRequest, R.gitPullRequestOutline, R.gitPullRequestSharp, R.glasses, R.glassesOutline, R.glassesSharp, R.globe, R.globeOutline, R.globeSharp, R.golf, R.golfOutline, R.golfSharp, R.grid, R.gridOutline, R.gridSharp, R.hammer, R.hammerOutline, R.hammerSharp, R.handLeft, R.handLeftOutline, R.handLeftSharp, R.handRight, R.handRightOutline, R.handRightSharp, R.happy, R.happyOutline, R.happySharp, R.hardwareChip, R.hardwareChipOutline, R.hardwareChipSharp, R.headset, R.headsetOutline, R.headsetSharp, R.heart, R.heartCircle, R.heartCircleOutline, R.heartCircleSharp, R.heartDislike, R.heartDislikeCircle, R.heartDislikeCircleOutline, R.heartDislikeCircleSharp, R.heartDislikeOutline, R.heartDislikeSharp, R.heartHalf, R.heartHalfOutline, R.heartHalfSharp, R.heartOutline, R.heartSharp, R.help, R.helpBuoy, R.helpBuoyOutline, R.helpBuoySharp, R.helpCircle, R.helpCircleOutline, R.helpCircleSharp, R.helpOutline, R.helpSharp, R.home, R.homeOutline, R.homeSharp, R.hourglass, R.hourglassOutline, R.hourglassSharp, R.iceCream, R.iceCreamOutline, R.iceCreamSharp, R.idCard, R.idCardOutline, R.idCardSharp, R.image, R.imageOutline, R.imageSharp, R.images, R.imagesOutline, R.imagesSharp, R.infinite, R.infiniteOutline, R.infiniteSharp, R.information, R.informationCircle, R.informationCircleOutline, R.informationCircleSharp, R.informationOutline, R.informationSharp, R.invertMode, R.invertModeOutline, R.invertModeSharp, R.journal, R.journalOutline, R.journalSharp, R.key, R.keyOutline, R.keySharp, R.keypad, R.keypadOutline, R.keypadSharp, R.language, R.languageOutline, R.languageSharp, R.laptop, R.laptopOutline, R.laptopSharp, R.layers, R.layersOutline, R.layersSharp, R.leaf, R.leafOutline, R.leafSharp, R.library, R.libraryOutline, R.librarySharp, R.link, R.linkOutline, R.linkSharp, R.list, R.listCircle, R.listCircleOutline, R.listCircleSharp, R.listOutline, R.listSharp, R.locate, R.locateOutline, R.locateSharp, R.location, R.locationOutline, R.locationSharp, R.lockClosed, R.lockClosedOutline, R.lockClosedSharp, R.lockOpen, R.lockOpenOutline, R.lockOpenSharp, R.logIn, R.logInOutline, R.logInSharp, R.logOut, R.logOutOutline, R.logOutSharp, R.logoAlipay, R.logoAmazon, R.logoAmplify, R.logoAndroid, R.logoAngular, R.logoAppflow, R.logoApple, R.logoAppleAppstore, R.logoAppleAr, R.logoBehance, R.logoBitbucket, R.logoBitcoin, R.logoBuffer, R.logoCapacitor, R.logoChrome, R.logoClosedCaptioning, R.logoCodepen, R.logoCss3, R.logoDesignernews, R.logoDeviantart, R.logoDiscord, R.logoDocker, R.logoDribbble, R.logoDropbox, R.logoEdge, R.logoElectron, R.logoEuro, R.logoFacebook, R.logoFigma, R.logoFirebase, R.logoFirefox, R.logoFlickr, R.logoFoursquare, R.logoGithub, R.logoGitlab, R.logoGoogle, R.logoGooglePlaystore, R.logoHackernews, R.logoHtml5, R.logoInstagram, R.logoIonic, R.logoIonitron, R.logoJavascript, R.logoLaravel, R.logoLinkedin, R.logoMarkdown, R.logoMastodon, R.logoMedium, R.logoMicrosoft, R.logoNoSmoking, R.logoNodejs, R.logoNpm, R.logoOctocat, R.logoPaypal, R.logoPinterest, R.logoPlaystation, R.logoPwa, R.logoPython, R.logoReact, R.logoReddit, R.logoRss, R.logoSass, R.logoSkype, R.logoSlack, R.logoSnapchat, R.logoSoundcloud, R.logoStackoverflow, R.logoSteam, R.logoStencil, R.logoTableau, R.logoThreads, R.logoTiktok, R.logoTrapeze, R.logoTumblr, R.logoTux, R.logoTwitch, R.logoTwitter, R.logoUsd, R.logoVenmo, R.logoVercel, R.logoVimeo, R.logoVk, R.logoVue, R.logoWebComponent, R.logoWechat, R.logoWhatsapp, R.logoWindows, R.logoWordpress, R.logoX, R.logoXbox, R.logoXing, R.logoYahoo, R.logoYen, R.logoYoutube, R.magnet, R.magnetOutline, R.magnetSharp, R.mail, R.mailOpen, R.mailOpenOutline, R.mailOpenSharp, R.mailOutline, R.mailSharp, R.mailUnread, R.mailUnreadOutline, R.mailUnreadSharp, R.male, R.maleFemale, R.maleFemaleOutline, R.maleFemaleSharp, R.maleOutline, R.maleSharp, R.man, R.manOutline, R.manSharp, R.map, R.mapOutline, R.mapSharp, R.medal, R.medalOutline, R.medalSharp, R.medical, R.medicalOutline, R.medicalSharp, R.medkit, R.medkitOutline, R.medkitSharp, R.megaphone, R.megaphoneOutline, R.megaphoneSharp, R.menu, R.menuOutline, R.menuSharp, R.mic, R.micCircle, R.micCircleOutline, R.micCircleSharp, R.micOff, R.micOffCircle, R.micOffCircleOutline, R.micOffCircleSharp, R.micOffOutline, R.micOffSharp, R.micOutline, R.micSharp, R.moon, R.moonOutline, R.moonSharp, R.move, R.moveOutline, R.moveSharp, R.musicalNote, R.musicalNoteOutline, R.musicalNoteSharp, R.musicalNotes, R.musicalNotesOutline, R.musicalNotesSharp, R.navigate, R.navigateCircle, R.navigateCircleOutline, R.navigateCircleSharp, R.navigateOutline, R.navigateSharp, R.newspaper, R.newspaperOutline, R.newspaperSharp, R.notifications, R.notificationsCircle, R.notificationsCircleOutline, R.notificationsCircleSharp, R.notificationsOff, R.notificationsOffCircle, R.notificationsOffCircleOutline, R.notificationsOffCircleSharp, R.notificationsOffOutline, R.notificationsOffSharp, R.notificationsOutline, R.notificationsSharp, R.nuclear, R.nuclearOutline, R.nuclearSharp, R.nutrition, R.nutritionOutline, R.nutritionSharp, R.open, R.openOutline, R.openSharp, R.options, R.optionsOutline, R.optionsSharp, R.paperPlane, R.paperPlaneOutline, R.paperPlaneSharp, R.partlySunny, R.partlySunnyOutline, R.partlySunnySharp, R.pause, R.pauseCircle, R.pauseCircleOutline, R.pauseCircleSharp, R.pauseOutline, R.pauseSharp, R.paw, R.pawOutline, R.pawSharp, R.pencil, R.pencilOutline, R.pencilSharp, R.people, R.peopleCircle, R.peopleCircleOutline, R.peopleCircleSharp, R.peopleOutline, R.peopleSharp, R.person, R.personAdd, R.personAddOutline, R.personAddSharp, R.personCircle, R.personCircleOutline, R.personCircleSharp, R.personOutline, R.personRemove, R.personRemoveOutline, R.personRemoveSharp, R.personSharp, R.phoneLandscape, R.phoneLandscapeOutline, R.phoneLandscapeSharp, R.phonePortrait, R.phonePortraitOutline, R.phonePortraitSharp, R.pieChart, R.pieChartOutline, R.pieChartSharp, R.pin, R.pinOutline, R.pinSharp, R.pint, R.pintOutline, R.pintSharp, R.pizza, R.pizzaOutline, R.pizzaSharp, R.planet, R.planetOutline, R.planetSharp, R.play, R.playBack, R.playBackCircle, R.playBackCircleOutline, R.playBackCircleSharp, R.playBackOutline, R.playBackSharp, R.playCircle, R.playCircleOutline, R.playCircleSharp, R.playForward, R.playForwardCircle, R.playForwardCircleOutline, R.playForwardCircleSharp, R.playForwardOutline, R.playForwardSharp, R.playOutline, R.playSharp, R.playSkipBack, R.playSkipBackCircle, R.playSkipBackCircleOutline, R.playSkipBackCircleSharp, R.playSkipBackOutline, R.playSkipBackSharp, R.playSkipForward, R.playSkipForwardCircle, R.playSkipForwardCircleOutline, R.playSkipForwardCircleSharp, R.playSkipForwardOutline, R.playSkipForwardSharp, R.podium, R.podiumOutline, R.podiumSharp, R.power, R.powerOutline, R.powerSharp, R.pricetag, R.pricetagOutline, R.pricetagSharp, R.pricetags, R.pricetagsOutline, R.pricetagsSharp, R.print, R.printOutline, R.printSharp, R.prism, R.prismOutline, R.prismSharp, R.pulse, R.pulseOutline, R.pulseSharp, R.push, R.pushOutline, R.pushSharp, R.qrCode, R.qrCodeOutline, R.qrCodeSharp, R.radio, R.radioButtonOff, R.radioButtonOffOutline, R.radioButtonOffSharp, R.radioButtonOn, R.radioButtonOnOutline, R.radioButtonOnSharp, R.radioOutline, R.radioSharp, R.rainy, R.rainyOutline, R.rainySharp, R.reader, R.readerOutline, R.readerSharp, R.receipt, R.receiptOutline, R.receiptSharp, R.recording, R.recordingOutline, R.recordingSharp, R.refresh, R.refreshCircle, R.refreshCircleOutline, R.refreshCircleSharp, R.refreshOutline, R.refreshSharp, R.reload, R.reloadCircle, R.reloadCircleOutline, R.reloadCircleSharp, R.reloadOutline, R.reloadSharp, R.remove, R.removeCircle, R.removeCircleOutline, R.removeCircleSharp, R.removeOutline, R.removeSharp, R.reorderFour, R.reorderFourOutline, R.reorderFourSharp, R.reorderThree, R.reorderThreeOutline, R.reorderThreeSharp, R.reorderTwo, R.reorderTwoOutline, R.reorderTwoSharp, R.repeat, R.repeatOutline, R.repeatSharp, R.resize, R.resizeOutline, R.resizeSharp, R.restaurant, R.restaurantOutline, R.restaurantSharp, R.returnDownBack, R.returnDownBackOutline, R.returnDownBackSharp, R.returnDownForward, R.returnDownForwardOutline, R.returnDownForwardSharp, R.returnUpBack, R.returnUpBackOutline, R.returnUpBackSharp, R.returnUpForward, R.returnUpForwardOutline, R.returnUpForwardSharp, R.ribbon, R.ribbonOutline, R.ribbonSharp, R.rocket, R.rocketOutline, R.rocketSharp, R.rose, R.roseOutline, R.roseSharp, R.sad, R.sadOutline, R.sadSharp, R.save, R.saveOutline, R.saveSharp, R.scale, R.scaleOutline, R.scaleSharp, R.scan, R.scanCircle, R.scanCircleOutline, R.scanCircleSharp, R.scanOutline, R.scanSharp, R.school, R.schoolOutline, R.schoolSharp, R.search, R.searchCircle, R.searchCircleOutline, R.searchCircleSharp, R.searchOutline, R.searchSharp, R.send, R.sendOutline, R.sendSharp, R.server, R.serverOutline, R.serverSharp, R.settings, R.settingsOutline, R.settingsSharp, R.shapes, R.shapesOutline, R.shapesSharp, R.share, R.shareOutline, R.shareSharp, R.shareSocial, R.shareSocialOutline, R.shareSocialSharp, R.shield, R.shieldCheckmark, R.shieldCheckmarkOutline, R.shieldCheckmarkSharp, R.shieldHalf, R.shieldHalfOutline, R.shieldHalfSharp, R.shieldOutline, R.shieldSharp, R.shirt, R.shirtOutline, R.shirtSharp, R.shuffle, R.shuffleOutline, R.shuffleSharp, R.skull, R.skullOutline, R.skullSharp, R.snow, R.snowOutline, R.snowSharp, R.sparkles, R.sparklesOutline, R.sparklesSharp, R.speedometer, R.speedometerOutline, R.speedometerSharp, R.square, R.squareOutline, R.squareSharp, R.star, R.starHalf, R.starHalfOutline, R.starHalfSharp, R.starOutline, R.starSharp, R.statsChart, R.statsChartOutline, R.statsChartSharp, R.stop, R.stopCircle, R.stopCircleOutline, R.stopCircleSharp, R.stopOutline, R.stopSharp, R.stopwatch, R.stopwatchOutline, R.stopwatchSharp, R.storefront, R.storefrontOutline, R.storefrontSharp, R.subway, R.subwayOutline, R.subwaySharp, R.sunny, R.sunnyOutline, R.sunnySharp, R.swapHorizontal, R.swapHorizontalOutline, R.swapHorizontalSharp, R.swapVertical, R.swapVerticalOutline, R.swapVerticalSharp, R.sync, R.syncCircle, R.syncCircleOutline, R.syncCircleSharp, R.syncOutline, R.syncSharp, R.tabletLandscape, R.tabletLandscapeOutline, R.tabletLandscapeSharp, R.tabletPortrait, R.tabletPortraitOutline, R.tabletPortraitSharp, R.telescope, R.telescopeOutline, R.telescopeSharp, R.tennisball, R.tennisballOutline, R.tennisballSharp, R.terminal, R.terminalOutline, R.terminalSharp, R.text, R.textOutline, R.textSharp, R.thermometer, R.thermometerOutline, R.thermometerSharp, R.thumbsDown, R.thumbsDownOutline, R.thumbsDownSharp, R.thumbsUp, R.thumbsUpOutline, R.thumbsUpSharp, R.thunderstorm, R.thunderstormOutline, R.thunderstormSharp, R.ticket, R.ticketOutline, R.ticketSharp, R.time, R.timeOutline, R.timeSharp, R.timer, R.timerOutline, R.timerSharp, R.today, R.todayOutline, R.todaySharp, R.toggle, R.toggleOutline, R.toggleSharp, R.trailSign, R.trailSignOutline, R.trailSignSharp, R.train, R.trainOutline, R.trainSharp, R.transgender, R.transgenderOutline, R.transgenderSharp, R.trash, R.trashBin, R.trashBinOutline, R.trashBinSharp, R.trashOutline, R.trashSharp, R.trendingDown, R.trendingDownOutline, R.trendingDownSharp, R.trendingUp, R.trendingUpOutline, R.trendingUpSharp, R.triangle, R.triangleOutline, R.triangleSharp, R.trophy, R.trophyOutline, R.trophySharp, R.tv, R.tvOutline, R.tvSharp, R.umbrella, R.umbrellaOutline, R.umbrellaSharp, R.unlink, R.unlinkOutline, R.unlinkSharp, R.videocam, R.videocamOff, R.videocamOffOutline, R.videocamOffSharp, R.videocamOutline, R.videocamSharp, R.volumeHigh, R.volumeHighOutline, R.volumeHighSharp, R.volumeLow, R.volumeLowOutline, R.volumeLowSharp, R.volumeMedium, R.volumeMediumOutline, R.volumeMediumSharp, R.volumeMute, R.volumeMuteOutline, R.volumeMuteSharp, R.volumeOff, R.volumeOffOutline, R.volumeOffSharp, R.walk, R.walkOutline, R.walkSharp, R.wallet, R.walletOutline, R.walletSharp, R.warning, R.warningOutline, R.warningSharp, R.watch, R.watchOutline, R.watchSharp, R.water, R.waterOutline, R.waterSharp, R.wifi, R.wifiOutline, R.wifiSharp, R.wine, R.wineOutline, R.wineSharp, R.woman, R.womanOutline, R.womanSharp;
//#endregion
//#region src/data.ts
var B = {
	appVersion: ">=2.0.0",
	author: {
		github: "RPGtMate",
		name: "RPGtMate"
	},
	capabilities: ["sheetComponents"],
	config: {
		groups: [],
		options: [{
			default: 3,
			id: "free-stunts",
			limits: {
				min: 0,
				max: 10,
				step: 1
			},
			name: "t.config.free-stunts.name",
			tooltip: "t.config.free-stunts.tooltip",
			type: "number"
		}]
	},
	description: {
		full: "t.description.full",
		short: "t.description.short"
	},
	entry: "bundle.mjs",
	id: "rpgtmate@community-library",
	image: "cover.png",
	languages: ["en", "ru"],
	loadPriority: 100,
	name: "t.name",
	sdk: "^3.0.0",
	tags: [
		"character-sheet",
		"aspects",
		"stunts"
	],
	version: "1.2.1"
}.id, V = (e) => `${B}.${e}`, pe = [
	"bonus",
	"session",
	"other"
], H = (e) => r(e, B, "stunts") ?? [], U = (e, t) => i(e, B, "stunts", t), me = (e) => a(e, B);
function he(e) {
	let t = Number(e._modules[B]?.config?.["free-stunts"] ?? 3);
	return Number.isFinite(t) ? t : 3;
}
var W = (e) => (t) => t.name === e.name || t.name === e.original;
function ge(e, t, n) {
	return [...(t === "aspect" ? e.aspects ?? [] : e.stunts ?? []).filter(W(n)).map((e) => e.description), ...t === "stunt" ? H(e).filter(W(n)).map((e) => e.text) : []].some((e) => e !== n.description);
}
function _e(e, t, n) {
	let r = (e) => !W(n)(e);
	if (t === "aspect") {
		e.aspects &&= e.aspects.filter(r);
		return;
	}
	e.stunts &&= e.stunts.filter(r);
	let i = H(e);
	i.some(W(n)) && U(e, i.filter(r));
}
var ve = (e, t) => new Set((t === "aspect" ? e.aspects ?? [] : [...e.stunts ?? [], ...H(e)]).map((e) => e.name));
function G(e, t, { name: n, description: r, type: i = "other", skillId: a, approach: o, oncePerSession: s }, c) {
	t === "aspect" ? e.aspects?.push({
		name: n,
		description: r,
		type: i
	}) : e.stunts ? e.stunts.push({
		name: n,
		description: r,
		skillId: a && c(a) ? a : void 0,
		priceInTokens: 0
	}) : U(e, [...H(e), {
		id: crypto.randomUUID(),
		name: n,
		text: r,
		approach: o ?? "",
		kind: s ? "session" : "bonus",
		used: !1
	}]);
}
//#endregion
//#region \0fate-sdk-shim:vue-i18n
var K = globalThis.FateSDK.vueI18n;
K.DatetimeFormat, K.I18nD, K.I18nInjectionKey, K.I18nN, K.I18nT, K.NumberFormat, K.Translation, K.VERSION, K.createI18n;
var q = K.useI18n;
K.vTDirective;
//#endregion
//#region src/aspects.json
var ye = /*#__PURE__*/ JSON.parse("[{\"name\":\"Sucker for a Pretty Face\",\"type\":\"other\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Never Leave a Man Behind\",\"type\":\"other\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Dressed to the Nines\",\"type\":\"other\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Sharp Eyed Veteran\",\"type\":\"other\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"A Price on My Head\",\"type\":\"other\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Fear of Heights\",\"type\":\"other\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Silver-Tongued Scoundrel\",\"type\":\"other\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Honour-Bound to Avenge My Brother\",\"type\":\"other\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Too Old For This\",\"type\":\"other\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"I Just Can’t Help Myself\",\"type\":\"other\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Haughty Demeanor\",\"type\":\"other\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Educated at the Academy of Blades\",\"type\":\"other\",\"theme\":\"fantasy\",\"source\":\"core\"},{\"name\":\"My Father’s Bloodstained Sword\",\"type\":\"other\",\"theme\":\"fantasy\",\"source\":\"core\"},{\"name\":\"The King’s Favor\",\"type\":\"other\",\"theme\":\"fantasy\",\"source\":\"core\"},{\"name\":\"Proud Member of the Company of Lords\",\"type\":\"other\",\"theme\":\"fantasy\",\"source\":\"core\"},{\"name\":\"The King Must Die\",\"type\":\"other\",\"theme\":\"fantasy\",\"source\":\"core\"},{\"name\":\"Devoted to the Arcane Arts\",\"type\":\"other\",\"theme\":\"fantasy\",\"source\":\"core\"},{\"name\":\"Self-Important Merchant Guildmaster\",\"type\":\"high-concept\",\"theme\":\"fantasy\",\"source\":\"core\"},{\"name\":\"Cutpurse and Scoundrel\",\"type\":\"high-concept\",\"theme\":\"fantasy\",\"source\":\"core\"},{\"name\":\"Retired Militia Captain\",\"type\":\"high-concept\",\"theme\":\"fantasy\",\"source\":\"own\"},{\"name\":\"Cybernetic Street Thief\",\"type\":\"high-concept\",\"theme\":\"space\",\"source\":\"core\"},{\"name\":\"Born a Spacer\",\"type\":\"other\",\"theme\":\"space\",\"source\":\"core\"},{\"name\":\"Chief Field Agent of a Secret Agency\",\"type\":\"high-concept\",\"theme\":\"modern\",\"source\":\"own\"},{\"name\":\"Cast Now, Ask Questions Later\",\"type\":\"trouble\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"My Kung Fu Is the Strongest\",\"type\":\"other\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"My Inventions Almost Always Work. Almost.\",\"type\":\"other\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Blind Mystery-Solving Literature Professor\",\"type\":\"high-concept\",\"theme\":\"modern\",\"source\":\"accessibility\"},{\"name\":\"I Can Do It!\",\"type\":\"trouble\",\"theme\":\"any\",\"source\":\"accessibility\"},{\"name\":\"The Dean Has It In For Me\",\"type\":\"trouble\",\"theme\":\"modern\",\"source\":\"accessibility\"},{\"name\":\"Pockets Full of Gadgets\",\"type\":\"other\",\"theme\":\"any\",\"source\":\"accessibility\"},{\"name\":\"Hears in Patterns\",\"type\":\"other\",\"theme\":\"any\",\"source\":\"accessibility\"},{\"name\":\"Friends in Geeky Circles\",\"type\":\"other\",\"theme\":\"any\",\"source\":\"accessibility\"},{\"name\":\"Glasses Like Soda Bottles\",\"type\":\"other\",\"theme\":\"any\",\"source\":\"accessibility\"},{\"name\":\"Medium Hawking His Talents\",\"type\":\"high-concept\",\"theme\":\"horror\",\"source\":\"horror\"},{\"name\":\"Widow Seeking Answers\",\"type\":\"high-concept\",\"theme\":\"horror\",\"source\":\"horror\"},{\"name\":\"Headmistress of the Order\",\"type\":\"high-concept\",\"theme\":\"horror\",\"source\":\"horror\"},{\"name\":\"Power Hungry Sleuth\",\"type\":\"high-concept\",\"theme\":\"horror\",\"source\":\"horror\"},{\"name\":\"Head Medical Officer\",\"type\":\"high-concept\",\"theme\":\"horror\",\"source\":\"horror\"},{\"name\":\"Naive Engineer\",\"type\":\"high-concept\",\"theme\":\"horror\",\"source\":\"horror\"},{\"name\":\"Crushing Debt\",\"type\":\"trouble\",\"theme\":\"horror\",\"source\":\"horror\"},{\"name\":\"Denying the Truth\",\"type\":\"trouble\",\"theme\":\"horror\",\"source\":\"horror\"},{\"name\":\"Fell for the Wrong Girl\",\"type\":\"trouble\",\"theme\":\"horror\",\"source\":\"horror\"},{\"name\":\"Bit off More than She Can Chew\",\"type\":\"trouble\",\"theme\":\"horror\",\"source\":\"horror\"},{\"name\":\"The Bottle Rules Me\",\"type\":\"trouble\",\"theme\":\"horror\",\"source\":\"horror\"},{\"name\":\"Far Too Trusting\",\"type\":\"trouble\",\"theme\":\"horror\",\"source\":\"horror\"},{\"name\":\"Last Knight of a Fallen House\",\"type\":\"high-concept\",\"theme\":\"fantasy\",\"source\":\"own\"},{\"name\":\"Hedge Witch with City Manners\",\"type\":\"high-concept\",\"theme\":\"fantasy\",\"source\":\"own\"},{\"name\":\"Royal Courier Who Reads the Letters\",\"type\":\"high-concept\",\"theme\":\"fantasy\",\"source\":\"own\"},{\"name\":\"Exiled Heir of the River Clans\",\"type\":\"high-concept\",\"theme\":\"fantasy\",\"source\":\"own\"},{\"name\":\"Temple Guard Who Lost the Faith\",\"type\":\"high-concept\",\"theme\":\"fantasy\",\"source\":\"own\"},{\"name\":\"Dragon Scholar Afraid of Fire\",\"type\":\"high-concept\",\"theme\":\"fantasy\",\"source\":\"own\"},{\"name\":\"Honest Thief of the Lower Town\",\"type\":\"high-concept\",\"theme\":\"fantasy\",\"source\":\"own\"},{\"name\":\"Troll-Blooded Bridge Keeper\",\"type\":\"high-concept\",\"theme\":\"fantasy\",\"source\":\"own\"},{\"name\":\"Smuggler with a Diplomatic Passport\",\"type\":\"high-concept\",\"theme\":\"space\",\"source\":\"own\"},{\"name\":\"Ship’s Doctor on the Run\",\"type\":\"high-concept\",\"theme\":\"space\",\"source\":\"own\"},{\"name\":\"Android Learning to Lie\",\"type\":\"high-concept\",\"theme\":\"space\",\"source\":\"own\"},{\"name\":\"Veteran Pilot of a Lost War\",\"type\":\"high-concept\",\"theme\":\"space\",\"source\":\"own\"},{\"name\":\"Asteroid Miner Turned Detective\",\"type\":\"high-concept\",\"theme\":\"space\",\"source\":\"own\"},{\"name\":\"First Contact Specialist\",\"type\":\"high-concept\",\"theme\":\"space\",\"source\":\"own\"},{\"name\":\"Station Mechanic Who Knows Every Duct\",\"type\":\"high-concept\",\"theme\":\"space\",\"source\":\"own\"},{\"name\":\"Colony Sheriff Without a Colony\",\"type\":\"high-concept\",\"theme\":\"space\",\"source\":\"own\"},{\"name\":\"Burned-Out Homicide Detective\",\"type\":\"high-concept\",\"theme\":\"modern\",\"source\":\"own\"},{\"name\":\"Night-Shift Paramedic\",\"type\":\"high-concept\",\"theme\":\"modern\",\"source\":\"own\"},{\"name\":\"Investigative Reporter with No Editor\",\"type\":\"high-concept\",\"theme\":\"modern\",\"source\":\"own\"},{\"name\":\"Ex-Spy Running a Bakery\",\"type\":\"high-concept\",\"theme\":\"modern\",\"source\":\"own\"},{\"name\":\"Street Racer with a Law Degree\",\"type\":\"high-concept\",\"theme\":\"modern\",\"source\":\"own\"},{\"name\":\"Hacker Who Hates Computers\",\"type\":\"high-concept\",\"theme\":\"modern\",\"source\":\"own\"},{\"name\":\"Museum Curator of Stolen Things\",\"type\":\"high-concept\",\"theme\":\"modern\",\"source\":\"own\"},{\"name\":\"Small-Town Lawyer in a Big Case\",\"type\":\"high-concept\",\"theme\":\"modern\",\"source\":\"own\"},{\"name\":\"Sceptical Ghost Hunter\",\"type\":\"high-concept\",\"theme\":\"horror\",\"source\":\"own\"},{\"name\":\"Keeper of the Drowned Lighthouse\",\"type\":\"high-concept\",\"theme\":\"horror\",\"source\":\"own\"},{\"name\":\"Priest Who Heard an Answer\",\"type\":\"high-concept\",\"theme\":\"horror\",\"source\":\"own\"},{\"name\":\"Sole Survivor of the Expedition\",\"type\":\"high-concept\",\"theme\":\"horror\",\"source\":\"own\"},{\"name\":\"Captain Without a Ship\",\"type\":\"high-concept\",\"theme\":\"pirates\",\"source\":\"own\"},{\"name\":\"Navigator of Forbidden Waters\",\"type\":\"high-concept\",\"theme\":\"pirates\",\"source\":\"own\"},{\"name\":\"Duellist in the Queen’s Pay\",\"type\":\"high-concept\",\"theme\":\"pirates\",\"source\":\"own\"},{\"name\":\"Treasure Hunter with Half a Map\",\"type\":\"high-concept\",\"theme\":\"pirates\",\"source\":\"own\"},{\"name\":\"I Never Back Down from a Bet\",\"type\":\"trouble\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Everyone Knows My Face\",\"type\":\"trouble\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"My Sister Is on the Other Side\",\"type\":\"trouble\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"I Promised I Would Never Kill Again\",\"type\":\"trouble\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Debts Always Find Me\",\"type\":\"trouble\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Curiosity Before Caution\",\"type\":\"trouble\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"I Cannot Say No to Family\",\"type\":\"trouble\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"My Past Has a Long Memory\",\"type\":\"trouble\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Trust Is Expensive\",\"type\":\"trouble\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Wanted for Something I Did\",\"type\":\"trouble\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Pride Goes First\",\"type\":\"trouble\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"The Truth Slips Out\",\"type\":\"trouble\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Somebody Has to Fix This, So It Is Always Me\",\"type\":\"trouble\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"I Owe My Life to the Wrong Person\",\"type\":\"trouble\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Always One Step from the Bottle\",\"type\":\"trouble\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Orders Are Orders\",\"type\":\"trouble\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"The Curse Wakes at Full Moon\",\"type\":\"trouble\",\"theme\":\"fantasy\",\"source\":\"own\"},{\"name\":\"My Magic Has a Price\",\"type\":\"trouble\",\"theme\":\"fantasy\",\"source\":\"own\"},{\"name\":\"The Old Gods Want Me Back\",\"type\":\"trouble\",\"theme\":\"fantasy\",\"source\":\"own\"},{\"name\":\"The Company Owns My Ship\",\"type\":\"trouble\",\"theme\":\"space\",\"source\":\"own\"},{\"name\":\"Outdated Firmware in My Head\",\"type\":\"trouble\",\"theme\":\"space\",\"source\":\"own\"},{\"name\":\"Wanted in Three Systems\",\"type\":\"trouble\",\"theme\":\"space\",\"source\":\"own\"},{\"name\":\"It Knows My Name\",\"type\":\"trouble\",\"theme\":\"horror\",\"source\":\"own\"},{\"name\":\"I Still Hear Them at Night\",\"type\":\"trouble\",\"theme\":\"horror\",\"source\":\"own\"},{\"name\":\"The Admiral Wants My Head\",\"type\":\"trouble\",\"theme\":\"pirates\",\"source\":\"own\"},{\"name\":\"Gold Burns a Hole in My Pocket\",\"type\":\"trouble\",\"theme\":\"pirates\",\"source\":\"own\"},{\"name\":\"Calm in the Middle of a Storm\",\"type\":\"other\",\"trait\":true,\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"I Read People like Books\",\"type\":\"other\",\"trait\":true,\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Slow to Trust, Slower to Leave\",\"type\":\"other\",\"trait\":true,\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"A Joke for Every Funeral\",\"type\":\"other\",\"trait\":true,\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"I Always Have a Plan B\",\"type\":\"other\",\"trait\":true,\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Too Polite to Be Harmless\",\"type\":\"other\",\"trait\":true,\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Hands That Remember Every Tool\",\"type\":\"other\",\"trait\":true,\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Never Forgets a Debt\",\"type\":\"other\",\"trait\":true,\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Laughs at the Wrong Moment\",\"type\":\"other\",\"trait\":true,\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Stubborn as Old Iron\",\"type\":\"other\",\"trait\":true,\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"First In, Last Out\",\"type\":\"other\",\"trait\":true,\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Quiet People Hear More\",\"type\":\"other\",\"trait\":true,\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Kind to Animals, Hard on Fools\",\"type\":\"other\",\"trait\":true,\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Everything Has a Pattern\",\"type\":\"other\",\"trait\":true,\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Rules Are for Those Who Get Caught\",\"type\":\"other\",\"trait\":true,\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"I Keep My Word\",\"type\":\"other\",\"trait\":true,\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"I Know a Guy in Every Town\",\"type\":\"other\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"My Mentor’s Unfinished Work\",\"type\":\"other\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"A Letter I Have Never Opened\",\"type\":\"other\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"The Scar with a Story\",\"type\":\"other\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Old Rival, New Friend\",\"type\":\"other\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Grandmother’s Lucky Coin\",\"type\":\"other\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"The Crew Is My Family\",\"type\":\"other\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"I Know the Back Door\",\"type\":\"other\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"The Forest Remembers Me\",\"type\":\"other\",\"theme\":\"fantasy\",\"source\":\"own\"},{\"name\":\"A Blade That Hums near Lies\",\"type\":\"other\",\"theme\":\"fantasy\",\"source\":\"own\"},{\"name\":\"She May Be Old, but She Flies\",\"type\":\"other\",\"theme\":\"space\",\"source\":\"own\"},{\"name\":\"Zero Gravity Is Home\",\"type\":\"other\",\"theme\":\"space\",\"source\":\"own\"},{\"name\":\"Coffee, Contacts and a Fake Badge\",\"type\":\"other\",\"theme\":\"modern\",\"source\":\"own\"},{\"name\":\"The Precinct Still Owes Me\",\"type\":\"other\",\"theme\":\"modern\",\"source\":\"own\"},{\"name\":\"Salt in Every Pocket\",\"type\":\"other\",\"theme\":\"horror\",\"source\":\"own\"},{\"name\":\"I Read the Book to the End\",\"type\":\"other\",\"theme\":\"horror\",\"source\":\"own\"},{\"name\":\"The Sea Gives Me One More Chance\",\"type\":\"other\",\"theme\":\"pirates\",\"source\":\"own\"},{\"name\":\"Every Harbour Has My Song\",\"type\":\"other\",\"theme\":\"pirates\",\"source\":\"own\"}]"), be = {
	Sprinter: ["Спринтер", "В конфликте вы можете бесплатно перемещаться на две зоны вместо одной без броска, если никакие ситуационные аспекты не ограничивают движение."],
	"Hardcore Parkour": ["Экстремальный паркур", "+2 к преодолению с помощью Атлетики, если вы участвуете в погоне по крышам или в столь же опасной обстановке."],
	"Dazing Counter": ["Ошеломляющая контратака", "При стильном успехе в защите от броска Боя противника вы автоматически отвечаете ударом по нервному узлу или другим оглушающим приёмом. Вместо простого импульса вы создаёте на противнике ситуационный аспект «Оглушение» с бесплатным призывом."],
	"Always a Way Out": ["Выход есть всегда", "+2 к броскам Взлома для создания преимущества, когда вы пытаетесь откуда-либо выбраться."],
	"Talk the Talk": ["На одном языке", "Вы можете использовать Взлом вместо Связей, когда имеете дело именно с другими ворами и взломщиками."],
	"Ear to the Ground": ["Ухо востро", "Когда кто-то начинает конфликт с вами там, где у вас есть сеть знакомых, для определения очерёдности ходов вы используете Связи вместо Внимания: вас успели предупредить."],
	Rumormonger: ["Злые языки", "+2 к созданию преимущества, когда вы распускаете о ком-то злобные слухи."],
	"Always Making Useful Things": ["Вечно что-нибудь мастерю", "Вам никогда не нужно тратить жетон судьбы, чтобы заявить, что у вас есть подходящие инструменты для работы с Ремеслом, даже в крайних обстоятельствах — например, если вас заточили в тюрьму и отобрали все вещи. Отсутствие инструментов просто не может стать для вас препятствием."],
	"Better than New!": ["Лучше нового!", "При стильном успехе в преодолении, когда вы чините какой-либо механизм, вы можете сразу дать ему новый ситуационный аспект с бесплатным призывом, отражающий ваши усовершенствования, вместо простого импульса."],
	"Surgical Strikes": ["Точечные удары", "Когда вы используете Ремесло в конфликте, где задействованы механизмы, вы можете исключать нежелательные цели из атак по всей зоне, не распределяя сдвиги между целями (обычно вам пришлось бы разделить результат броска между целями)."],
	"Lies upon Lies": ["Ложь на лжи", "+2 к созданию преимущества с помощью Обмана против того, кто уже поверил вашей лжи во время этой встречи."],
	"Mind Games": ["Игры разума", "Вы можете использовать Обман вместо Провокации для ментальных атак, если способны придумать хитроумную ложь как часть атаки."],
	"One Person, Many Faces": ["Множество лиц", "Знакомясь с новым человеком, вы можете потратить жетон судьбы и заявить, что вы уже встречались, но тогда вы пользовались другим именем и выдавали себя за другого человека. Создайте ситуационный аспект, отражающий вашу легенду. При взаимодействии с этим человеком вы можете использовать Обман вместо Общения."],
	"Hard to Shake": ["От вас не уйти", "+2 к Вождению, когда вы преследуете другое транспортное средство в сцене погони."],
	"Pedal to the Metal": ["Педаль в пол", "Вы умеете выжать из своего транспорта, казалось бы, невозможную скорость. В любом состязании, где скорость играет решающую роль, например в погоне или гонке, ничья на вашем броске Вождения считается успехом."],
	"Lie Whisperer": ["Чутьё на ложь", "+2 ко всем броскам Эмпатии, чтобы распознать или выявить ложь, независимо от того, лгут вам или кому-то другому."],
	"Nose for Trouble": ["Чутьё на неприятности", "Для определения очерёдности вашего хода в конфликте вы можете использовать Эмпатию вместо Внимания, если ранее в этой сцене у вас было хотя бы несколько минут, чтобы понаблюдать за участниками конфликта или поговорить с ними."],
	Psychologist: ["Психолог", "Раз за встречу вы можете снизить тяжесть чужого последствия на одну ступень: тяжёлое сделать средним, среднее — лёгким, а лёгкое убрать совсем. Для этого нужно успешно пройти проверку Эмпатии со сложностью Неплохо (+2) для лёгкого последствия, Хорошо (+3) для среднего или Отлично (+4) для тяжёлого. Чтобы трюк подействовал, вам нужно поговорить с человеком, которому вы помогаете, не меньше получаса. Применять этот трюк к себе нельзя. (Обычно такой бросок лишь запускает восстановление, а не меняет тяжесть последствия.)"],
	"Backup Weapon": ["Запасное оружие", "Когда вам грозит ситуационный аспект «Без оружия» или что-то подобное, потратьте жетон судьбы и заявите, что у вас есть запасное оружие. Вместо ситуационного аспекта противник получает импульс: необходимость сменить оружие на миг отвлекает вас."],
	"Killing Stroke": ["Смертельный удар", "Раз за сцену, когда вы вынуждаете противника принять последствие, вы можете потратить жетон судьбы и повысить его тяжесть: лёгкое становится средним, среднее — тяжёлым. Если противник и так собирался принять тяжёлое последствие, ему придётся либо принять тяжёлое последствие и ещё одно последствие, либо выбыть из конфликта."],
	"Attention to Detail": ["Внимание к деталям", "Вы можете использовать Расследование вместо Эмпатии для защиты от попыток Обмана. То, что другие понимают благодаря чутью и интуиции, вы узнаёте, внимательно наблюдая за микровыражениями лица."],
	Eavesdropper: ["У стен есть уши", "При успешном броске Расследования для создания преимущества путём подслушивания разговора вы можете обнаружить или создать ещё один аспект, но дополнительного бесплатного призыва это не даёт."],
	"The Power of Deduction": ["Сила дедукции", "Раз за сцену вы можете потратить жетон судьбы и несколько минут на наблюдение, чтобы сделать особый бросок Расследования, отражающий вашу выдающуюся способность к дедукции. За каждый сдвиг на этом броске вы обнаруживаете или создаёте один аспект сцены либо объекта ваших наблюдений, но бесплатно можете призвать только один из этих аспектов."],
	"I’ve Read about That!": ["Об этом я знаю из книг!", "За вашими плечами сотни, если не тысячи прочитанных книг на самые разные темы. Вы можете потратить жетон судьбы, чтобы на один бросок или раунд использовать Знания вместо любого другого навыка, если сможете объяснить, откуда вы читали о действии, которое пытаетесь совершить."],
	"Shield of Reason": ["Щит разума", "Вы можете использовать Знания для защиты от попыток Провокации, если сможете объяснить, как логика и здравый смысл помогают вам преодолеть страх."],
	Specialist: ["Узкая специализация", "Выберите область специализации, например травоведение, криминологию или зоологию. Вы получаете +2 ко всем броскам Знаний, связанным с этой областью."],
	Defend: ["Защита", "Вы можете использовать Внимание для защиты от любых попыток с помощью Скрытности застать вас врасплох или устроить вам засаду, а также чтобы обнаружить, что за вами наблюдают."],
	"Body Language Reader": ["Язык тела", "Вы можете использовать Внимание вместо Эмпатии, чтобы узнавать аспекты цели, наблюдая за ней."],
	"Reactive Shot": ["Выстрел навскидку", "Вы можете использовать Внимание вместо Стрельбы для быстрых выстрелов в ответ на происходящее, без долгого прицеливания. Но поскольку вы действуете рефлекторно, перед применением трюка нельзя точно выяснить, в кого вы стреляете. Например, вы можете выстрелить в кого-то, заметив движение в кустах, но до нажатия на спуск не узнаете, друг это или враг. Решайте с умом!"],
	Grappler: ["Мёртвая хватка", "+2 к броскам Телосложения для создания преимущества против врага с помощью борьбы или захватов."],
	"Take the Blow": ["Держать удар", "Вы можете использовать Телосложение для защиты от атак Боем, нанесённых кулаками или тупыми предметами, но при ничьей всегда получаете 1 сдвиг стресса."],
	"Tough as Nails": ["Крепкий орешек", "Раз за встречу, потратив жетон судьбы, вы можете снизить тяжесть среднего последствия физического характера до лёгкого, если ячейка лёгкого последствия свободна, или совсем убрать лёгкое последствие."],
	"Armor of Fear": ["Броня страха", "Вы можете использовать Провокацию для защиты от атак Боем, но лишь до первого полученного стресса в этом конфликте. Вы заставляете противников колебаться перед атакой, но стоит кому-то показать, что вы тоже человек, и преимущество исчезает."],
	"Provoke Violence": ["Вызываю огонь на себя", "Когда вы создаёте преимущество против противника с помощью Провокации, вы можете использовать свой бесплатный призыв, чтобы стать целью следующего подходящего по смыслу действия этого персонажа, отвлекая его внимание от другой цели."],
	"Okay, Fine!": ["Ладно, ладно!", "Вы можете использовать Провокацию вместо Эмпатии, чтобы узнавать аспекты цели: давите на неё, пока она не выдаст вам один из них. Цель защищается Волей. (Если ведущий считает, что аспект особенно уязвим к вашему агрессивному подходу, вы получаете бонус +2.)"],
	"Best Foot Forward": ["С лучшей стороны", "Дважды за встречу вы можете превратить импульс, полученный с помощью Общения, в полноценный ситуационный аспект с бесплатным призывом."],
	Demagogue: ["Власть над толпой", "+2 к Общению, когда вы произносите вдохновляющую речь перед толпой. (Если в сцене есть именные неигровые персонажи или персонажи игроков, вы можете воздействовать на всех них одновременно одним броском, не распределяя сдвиги.)"],
	Popular: ["Всеобщая любовь", "Там, где вас знают и любят, вы можете использовать Общение вместо Связей. Ваша популярность может быть обоснована уже известными обстоятельствами или деталью истории, которую вы добавите, потратив жетон судьбы."],
	"Money Talks": ["Деньги решают", "Вы можете использовать Ресурсы вместо Общения в любой ситуации, где показная роскошь способна помочь вашему делу."],
	"Savvy Investor": ["Выгодные вложения", "Вы получаете дополнительный бесплатный призыв при создании преимуществ с помощью Ресурсов, если эти преимущества отражают денежную отдачу от вложений, сделанных на одной из прошлых встреч. (Нельзя задним числом заявить, что вы вложили деньги, но если это произошло в ходе игры, ваши вложения принесут больше.)"],
	"Trust Fund Baby": ["Семейный капитал", "Дважды за встречу вы можете получить импульс, отражающий неожиданную прибыль или поступление денег."],
	"Called Shot": ["Прицельный выстрел", "Во время атаки Стрельбой потратьте жетон судьбы и объявите, какое конкретное состояние хотите вызвать у цели, например «Простреленная рука». При успехе вы не только наносите цели стресс, но и создаёте на ней соответствующий ситуационный аспект."],
	"Quick on the Draw": ["Первый выстрел", "Вы можете использовать Стрельбу вместо Внимания для определения очерёдности ходов в любом физическом конфликте, где пригодится умение быстро выстрелить."],
	"Uncanny Accuracy": ["Невероятная меткость", "Раз за конфликт добавьте ещё один бесплатный призыв к созданному вами преимуществу, которое отражает время, потраченное на прицеливание или наведение оружия на цель, например «На мушке»."],
	"Face in the Crowd": ["Затеряться в толпе", "+2 к любому броску Скрытности, чтобы смешаться с толпой. Что считать толпой, зависит от обстановки: на станции метро для этого нужно больше людей, чем в маленьком баре."],
	"Ninja Vanish": ["Исчезновение ниндзя", "Раз за сцену вы можете исчезнуть у всех на виду, потратив жетон судьбы и воспользовавшись дымовой шашкой или другим загадочным приёмом. Вы получаете импульс «Исчезновение». Пока вы скрыты, никто не может атаковать вас или создавать преимущества против вас, пока не преуспеет в броске преодоления с помощью Внимания, чтобы выяснить, куда вы делись (по сути, на такую попытку придётся потратить раунд). Этот аспект исчезает, как только вы его призываете или кто-то успешно проходит этот бросок преодоления."],
	"Slippery Target": ["Неуловимая цель", "Находясь в темноте или тени, вы можете использовать Скрытность для защиты от атак Стрельбой со стороны врагов, которые находятся хотя бы в одной зоне от вас."],
	"Strength From Determination": ["Сила решимости", "Используйте Волю вместо Телосложения для любых бросков преодоления, связанных с проявлением физической силы."],
	"Hard Boiled": ["Стальная выдержка", "Вы можете игнорировать лёгкое или среднее последствие до конца сцены. Его нельзя использовать для навязывания против вас, а враги не могут его призывать. Однако в конце сцены последствие возвращается и становится тяжелее: лёгкое превращается в среднее, а среднее — в тяжёлое."],
	Indomitable: ["Несгибаемая воля", "+2 к защите от атак Провокацией, связанных именно с запугиванием и страхом."],
	"Friends in High Places": ["Связи наверху", "+2 к преодолению с помощью Общения, когда вы общаетесь на светском мероприятии, например на роскошном корпоративном или государственном приёме."],
	"Pain Tolerance": ["Стойкость к боли", "За долгие годы жизни с хронической болью вы научились стойко переносить физические страдания. Раз за встречу, потратив жетон судьбы, вы можете снизить тяжесть среднего последствия физического характера до лёгкого, если ячейка лёгкого последствия свободна, или совсем убрать лёгкое последствие."],
	"Lip Reader": ["Чтение по губам", "Вы превосходно читаете по губам. Вы получаете +2 к преодолению с помощью Внимания, когда «подслушиваете» кого-то на расстоянии, при условии, что видите рот этого человека."],
	"Stun Stick": ["Трость-шокер", "В рукояти вашей трости скрыт мощный электрошокер, который через наконечник трости бьёт током, причиняя жестокую боль. Раз за сцену при успешной атаке Боем с помощью трости вы можете наложить на цель «Электрошок и оглушение»."],
	Trapfinder: ["Поиск ловушек", "Ваша трость специально приспособлена для поиска ловушек, силков, ложных полов и прочих опасностей, которые могут встретиться при исследовании древних храмов и руин. Вы получаете +2 к преодолению с помощью Внимания при поиске ловушек."],
	"Pillar of the Deaf Community": ["Опора сообщества глухих", "Благодаря многочисленным друзьям и знакомым в сообществе глухих раз за игровую встречу вы можете найти готового помочь неигрового персонажа, который поделится полезной информацией, одолжит снаряжение или позволит вам на несколько часов затаиться в своей квартире. Вместе с ведущим решите, кто это будет."],
	"Blade Runner": ["Бег на лезвиях", "Благодаря беговым протезам-лезвиям вы можете носиться как ветер и прыгать как заяц. Вы получаете +2 к преодолению с помощью Атлетики, когда важны скорость бега, высота или дальность прыжка."],
	"Powered Wheelchair": ["Коляска с электроприводом", "Благодаря коляске с электроприводом вы получаете +2 к преодолению или созданию преимущества с помощью Вождения против пеших противников на подходящей местности."],
	"Hard to Spot": ["Трудно заметить", "Благодаря небольшому росту вы получаете +2 к Скрытности, когда прячетесь в тесных местах."],
	"Fly on the Wall": ["Незаметное присутствие", "Люди часто не обращают на вас внимания, поэтому вы получаете +2 к преодолению или созданию преимущества с помощью Эмпатии, когда наблюдаете за людьми в группе, если при этом ничем не привлекаете к себе внимание."],
	"Lay Medic": ["Больничный опыт", "Вы провели столько времени в больницах, что знаете о медицине больше многих ординаторов. Вы получаете +2 к преодолению и созданию преимущества с помощью Знаний, когда дело касается больничных процедур, медицинских знаний и бюрократии медицинского страхования."],
	"Ask Me About Folktales!": ["Спрашивайте о сказках!", "Вы получаете +2 к преодолению и созданию преимущества с помощью Знаний, когда речь идёт о народных преданиях, фольклоре, сказках и смежных темах."],
	"Self-Deprecating Joker": ["Смеяться над собой", "Возможно, это ваша защита: вы успеваете пошутить над собой раньше других. Как бы то ни было, вы освоили тонкое искусство самоиронии. Вы получаете +2 к созданию преимущества и преодолению с помощью Общения, когда шутите над собой."],
	"I’ve Heard It Before": ["Не впервой такое слышать", "Что бы ни сказали о вас другие, ваш внутренний голос уже повторил это вам тысячу раз. Вы получаете +2 к защите с помощью Эмпатии от ментальных атак или действий создания преимущества, направленных на то, чтобы унизить, оскорбить или разозлить вас."],
	"Overstocked Emergency Kit": ["Набор на все случаи жизни", "Иногда привычка готовиться к худшему себя оправдывает. Вы получаете +2 к преодолению с помощью Знаний или Ремесла, когда пригодится ваш аварийный набор: средства первой помощи, сигнальные устройства, зарядки для аккумуляторов, протеиновые батончики, инструменты и тому подобное."],
	"I Run Therefore I Am": ["Бегаю — значит, существую", "Вы увлечённо занимаетесь бегом, а выработанные им сила и выносливость помогают укрепить вашу порой шаткую душевную стойкость. Чтобы определить размер шкалы ментального стресса, используйте Атлетику вместо Воли."],
	"Crutch Shield": ["Костыль-щит", "В ваш костыль встроен стальной щит, сделанный из кирасы поверженного врага. Он даёт +2 к защите с помощью Боя от атак другим оружием ближнего боя."],
	"Hearing Aid Eavesdroppers": ["Слуховые аппараты для подслушивания", "Ваши слуховые аппараты настроены так, чтобы переносить человеческую речь в диапазон частот, к которому ваш слух наиболее чувствителен. Вы получаете +2 к преодолению с помощью Обмана, когда подслушиваете людей, которые думают, что вы не обращаете на них внимания или не можете их слышать."],
	"Weighted Blanket": ["Утяжелённое одеяло", "Ваше утяжелённое одеяло очень помогает вам успокоиться. Вы получаете +2 к преодолению с помощью Воли, чтобы избавиться от состояния «Истощение», и +2 к созданию преимущества с помощью Телосложения, чтобы создавать аспекты, отражающие полноценный ночной отдых."],
	"Tremor Sense": ["Чувство вибраций", "Ваше осязание и чувствительность к вибрациям усилены магией и сосредоточены в ступнях. Босиком вы легко можете определить планировку помещений и заметить твёрдые препятствия, постукивая по земле. Кроме того, вы получаете +2 к преодолению с помощью Внимания, чтобы обнаруживать засады и чувствовать присутствие тех, кто пытается спрятаться, независимо от освещения, если под ногами твёрдая поверхность. Песок, толстый ковёр и обувь плотнее тонких носков мешают действию этой способности. (Да, это магическое вспомогательное средство. Но иногда условности фэнтези позволяют рассказывать истории, не привязанные к реальному миру, и это открывает новые возможности.)"],
	"Fidget Box": ["Кубик-антистресс", "Кубик-антистресс — небольшой пластиковый кубик со множеством кнопок, крутилок и переключателей. Если вы можете теребить его в руках, например в кармане куртки, состояние «Срыв» не может на вас повлиять, пока не будут заполнены две ячейки с наибольшими значениями на шкале ментального стресса вместо одной ячейки с наибольшим значением."],
	"Arm Like a Prybar": ["Рука как лом", "Ваш жёсткий протез предплечья невероятно прочен и даёт вам +2 ко всем действиям преодоления с помощью Телосложения, направленным на перемещение тяжёлых предметов."],
	"The Need For Speed": ["Жажда скорости", "Когда речь идёт о передвижении за счёт собственных сил, быстрее вас никого нет. На своей коляске вы получаете +2 ко всем действиям преодоления с помощью Атлетики в погонях или гонках, если ваши соперники передвигаются пешком."],
	"Crowd Control": ["Сквозь толпу", "Вы умеете лавировать между машинами, пешеходами и велосипедистами. Когда вы пытаетесь быстро передвигаться на коляске, аспекты физических препятствий — толпы, поддоны с грузом, опрокинутые мусорные баки и тому подобное — нельзя призывать против вас, если только они не делают движение невозможным: запертые двери, стены, крутые лестницы, закрытые ворота."],
	"Offroad Chair": ["Коляска-вездеход", "Ваша коляска оснащена большими колёсами для бездорожья. Вы получаете +2 ко всем действиям преодоления и создания преимущества с помощью Атлетики, связанным с перемещением и выбором позиции на траве, гравии, песке, снегу и тому подобной поверхности."],
	"Bottomless Saddlebags": ["Бездонные сумки", "В сумке за спинкой вашей коляски будто всегда находится именно то, что нужно. Вы получаете +2 к созданию преимущества с помощью Ресурсов, чтобы создавать ситуационные аспекты, отражающие наличие нужного инструмента, приспособления, предмета или припасов."],
	"Solar Charger": ["Солнечная зарядка", "У вас есть высокоэффективная солнечная зарядная станция для коляски. Если вы проводите сцену на улице под ярким солнцем, шкала состояния «Низкий заряд» очищается. От этой станции можно заряжать и другие устройства."],
	"My Trusted Cane": ["Моя верная трость", "Поскольку ваша тяжёлая трость всегда при вас, вы получаете +2 к защите с помощью Боя от атак в ближнем бою."],
	"“Upgraded” White Cane": ["«Доработанная» белая трость", "Вы «доработали» свою телескопическую белую трость, снабдив её острым наконечником, поэтому получаете +2 к атакам с помощью Боя, когда противник не ожидает вашего нападения."],
	"Effortless Parry": ["Лёгкое парирование", "Вы точно знаете, как простым движением трости вывести нападающего из равновесия. Вы получаете +2 к защите с помощью Боя, когда противник атакует вас ножом, мечом, дубинкой, кулаком или чем-то подобным."],
	"Step Lightly": ["Тихая поступь", "Лёгкими прикосновениями трости вы определяете, куда поставить ногу, чтобы двигаться как можно тише. Вы получаете +2 к преодолению с помощью Скрытности, когда вам противостоит Внимание противника."],
	"Smuggler’s Compartment": ["Тайник контрабандиста", "В вашем протезе есть скрытый отсек, достаточно вместительный для инструмента, небольшого оружия или другой контрабанды. Сканирование не обнаруживает его содержимое. Потратьте жетон судьбы, чтобы при вас оказалось устройство там, где его быть не должно."],
	Autoinjector: ["Автоинъектор", "В ваш протез встроена система, которая автоматически вводит биоинженерный стероид, ускоряющий заживление. Раз за встречу вы можете потратить жетон судьбы, чтобы снизить тяжесть умеренного физического последствия до лёгкого, если ячейка лёгкого последствия свободна, или полностью снять лёгкое последствие."],
	"A Single Bound": ["Одним прыжком", "Ваша нога невероятно сильна и позволяет совершать нечеловеческие прыжки. Вы получаете +2 к преодолению с помощью Атлетики, когда дело касается лазания и прыжков."],
	"Audio Out": ["Аудиовыход", "Ваша речевая система способна издавать любые звуки, причём очень громко. Вы получаете +2 к созданию преимущества, когда вам могут помочь звуки: пронзительная сирена, тревожащий инфразвуковой гул и тому подобное."],
	Mimic: ["Имитатор", "Речевой синтезатор может воспроизвести голос и интонации любого, чью речь он слышал хотя бы минуту. Вы получаете +2 к преодолению или созданию преимущества с помощью Обмана, когда пытаетесь подражать голосу того, кого система уже слышала."],
	"Etiquette & Protocol": ["Этикет и протокол", "Система, преобразующая вводимые вами данные в текст, достаточно совершенна, чтобы подсказывать формулировки и давать основные сведения о культурных нормах. Вы получаете +2 к преодолению и созданию преимущества с помощью Общения, когда убеждаете незнакомцев оказать вам услугу или добиваетесь их дружеского расположения."],
	"All For One": ["Все за одного", "Вы умеете пользоваться возможностями, которые создают для вас друзья. Раз за конфликт вы получаете +2 к своей следующей атаке после того, как союзник выводит врага из конфликта."],
	"Former Gendarme": ["Жандармское прошлое", "За вашими плечами служба в жандармерии. Вы получаете +1 к созданию преимущества или преодолению, когда вам помогают бывшие коллеги."],
	Genius: ["Гениальность", "В этой компании вашему уму нет равных. Вы получаете +2 к преодолению головоломок и ловушек."],
	Giant: ["Исполинская стать", "У вас исполинское телосложение. Вы получаете +2 к преодолению, когда что-нибудь ломаете."],
	Idealistic: ["Идеализм", "Вы верны своим идеалам и получаете +2 к защите от запугивания и угроз."],
	"Master of Disguise": ["Искусство перевоплощения", "Вы искусно меняете облик и умеете оказаться в нужном месте в нужное время. Раз за встречу вы можете присоединиться к уже идущей сцене, раскрыв, что один из второстепенных персонажей — это вы под прикрытием."],
	"One For All!": ["Один за всех!", "Вы сражаетесь за друзей. Когда вы создаёте преимущество воодушевляющим боевым кличем и добиваетесь стильного успеха, ваши товарищи-герои получают +3 при призыве полученного аспекта."],
	"Pub Legend": ["Легенда баров", "Вы — легенда баров по всему миру. Вы получаете +2 к созданию преимущества, когда собираете сведения в баре."],
	"Racing Sloop": ["Гоночный шлюп", "У вас быстрый гоночный корабль с изящными обводами. Вы получаете +2 к преодолению, когда выжимаете из него всё в гонке."],
	"Rocket Racer": ["Ракетный гонщик", "Вы виртуозно пилотируете и получаете +2 к преодолению в погонях, когда летите через узкие или извилистые участки."],
	"Up, Up, and Away": ["Выше, выше — и вперёд!", "Вам не занимать лихости, особенно на высоте. Вы получаете +2 к преодолению, когда совершаете лихой манёвр, в котором нужно раскачиваться, карабкаться или лететь."],
	"Glandular Implant": ["Железистый имплантат", "Вам вживлена искусственная адреналиновая железа. Раз за встречу, когда вы используете Атлетику для преодоления или защиты, вы можете потратить жетон судьбы и считать, что на костях выпало ++++. Это можно сделать до броска или после него."],
	Tentacles: ["Щупальца", "У вас мощные щупальца-манипуляторы. Вы получаете +2 к созданию преимущества с помощью Атлетики, если нужно что-нибудь схватить, за что-нибудь ухватиться или удержаться."],
	"Mask-Like Countenance": ["Лицо-маска", "Ваше лицо почти ничего не выражает либо по иной причине его трудно прочесть. Вы получаете +2 к защите с помощью Обмана от попыток раскрыть ваши истинные мотивы, намерения или природу с помощью Эмпатии или Расследования."],
	"Personality Graft": ["Прививка личности", "Вы способны запечатлевать в своём мозге модели чужих личностей. Потратив жетон судьбы, вы можете запечатлеть личность того, за кем наблюдали, и получать +2 к созданию преимущества и преодолению препятствий с помощью Обмана, когда подражаете этому существу или выдаёте себя за него."],
	"Projective Telempath": ["Проективная телемпатия", "Ваши псионические способности позволяют вам атаковать Эмпатией против Воли, посылая волну эмоций за волной и вызывая катарсис, разрушающий разум цели."],
	"Telempathic Healing": ["Телемпатическое исцеление", "Благодаря псионическим способностям раз за встречу вы можете снизить тяжесть чужого последствия на одну ступень, успешно пройдя проверку Эмпатии против посредственной (+0) сложности для лёгкого последствия, неплохой (+2) для умеренного и отличной (+4) для тяжёлого. При успехе вы затем получаете лёгкое последствие. При провале вы можете добиться успеха с ценой, получив последствие той же тяжести, что и последствие, которое вы исцеляли."],
	"Energy-Staff Feint": ["Финт с энергопосохом", "Подготовка воина-перегринато даёт вам +2 к созданию преимущества с помощью Боя, когда вы используете энергопосох, чтобы ослепить, дезориентировать или иным образом сбить противника с толку."],
	"Zero-Gee Brawling": ["Драка в невесомости", "Вы прошли подготовку космодесанта и получаете +2 к атаке с помощью Боя, когда сражаетесь врукопашную в условиях микрогравитации."],
	"Encyclopedia Pangalactica": ["Пангалактическая энциклопедия", "У вас есть доступ к «Пангалактической энциклопедии». Вы получаете +2 к созданию преимущества с помощью Расследования, если предмет вашего расследования достаточно важен, чтобы удостоиться статьи в энциклопедии."],
	"Full-Spectrum Signal Analyzer": ["Анализатор сигналов полного спектра", "Специальное оборудование даёт вам +2 к Расследованию при преодолении трудностей, связанных с расшифровкой или толкованием сигналов, которые могут оказаться сообщениями."],
	"Handheld Scanner": ["Портативный сканер", "Специальное оборудование даёт вам +2 к созданию преимущества с помощью Внимания при первичном осмотре какой-либо территории или сцены."],
	"Radio Sense": ["Радиочувство", "Мутация позволяет вам чувствовать радиоволны. Вы получаете +2 к созданию преимущества с помощью Внимания, если оно связано с электромагнитным излучением точечного источника."],
	Heavyworlder: ["Дитя тяжёлого мира", "Вы родом с планеты с высокой гравитацией и получаете +2 к Телосложению для преодоления воздействия высокой гравитации, ускорения и других перегрузок или защиты от них."],
	"Rapid Regeneration": ["Быстрая регенерация", "Благодаря уникальной физиологии раз за сцену вы можете потратить жетон судьбы, чтобы немедленно снять лёгкое последствие или снизить тяжесть умеренного либо тяжёлого последствия на одну ступень. Если уместно, можете дать последствию новое название."],
	"Bug-Eyed Monster": ["Пучеглазое чудовище", "Ваш инопланетный облик пугает и отталкивает. Вы получаете +2 к созданию преимущества с помощью Провокации, когда пугаете или вызываете отвращение у обычных людей и других существ с похожей психикой."],
	"Psychic Blast": ["Психический удар", "Ваши псионические способности позволяют вам использовать Провокацию для атаки по любой разумной цели, даже если вы не можете общаться с ней или как-либо иначе взаимодействовать. Цель защищается Волей."],
	"The Death Sentence in Twelve Systems": ["Смертный приговор в двенадцати системах", "Дурная слава в сомнительных кругах даёт вам +2 к созданию преимущества с помощью Провокации среди преступников, людей вне закона и других обитателей криминального подполья."],
	"Imperial Facilitator": ["Имперский уполномоченный", "Император Галактики оказывает вам особое доверие. Вы получаете +2 к Общению при преодолении нежелания гражданина Империи помогать вам исполнять ваши обязанности."],
	"Pheromonal Mimic": ["Феромонная мимикрия", "Вы умеете вырабатывать феромонные смеси с нужным составом. Вы можете потратить жетон судьбы, чтобы получить +2 к Общению против одной цели, находящейся с вами в общей среде жизнеобеспечения. Бонус действует до конца встречи. Вы можете потратить ещё один жетон судьбы, чтобы сменить цель, но тогда бонус против прежней цели перестанет действовать."],
	"Galactic Line of Credit": ["Галактическая кредитная линия", "Каждый раз, когда вы принимаете навязывание из-за денежных нужд или экономических обстоятельств, вы получаете дополнительный жетон судьбы."],
	"Cash Reserves": ["Денежный резерв", "Раз за встречу вы можете отказаться от навязывания, вызванного вашими денежными нуждами или экономическими обстоятельствами, не тратя жетон судьбы."],
	"Trader to the Stars": ["Межзвёздный торговец", "Создав с помощью Ресурсов преимущества, которые отражают приобретение товаров для торговли или ценных ресурсов, вы можете обменять любые неиспользованные бесплатные призывы этих преимуществ на жетоны судьбы, один к одному. Для этого нужно находиться на рынке, где торгуют такими товарами. Однако в конце встречи вы теряете все жетоны судьбы сверх вашего обновления. Обратите внимание: остальные сохраняют накопленные сверх обновления жетоны. Это ограничение отражает изменчивость рынка."],
	"All the Way to the Bank": ["Деньги к деньгам", "В конце встречи, если у вас есть три или больше жетонов судьбы сверх обновления, вы можете потратить три жетона судьбы, чтобы увеличить обновление на один. (Ведущим: в таком виде это довольно сильный эффект. Чтобы замедлить развитие, можно повысить порог до четырёх, пяти, шести или даже большего числа жетонов судьбы сверх обновления — в зависимости от обстоятельств кампании.)"],
	"L-5 Colony Windage": ["Поправка на вращение колонии L-5", "Вы привыкли учитывать эффекты, возникающие внутри вращающихся цилиндрических поселений и подобных сооружений. При атаке с помощью Стрельбы вы игнорируете повышение сложности из-за силы Кориолиса, описанное в разделе «Микрогравитация»."],
	"Camouflage Circuit": ["Маскировочный контур", "Ваш костюм оснащён оптоволоконной сетью, искривляющей свет. Вы можете потратить жетон судьбы, чтобы исчезнуть из сцены. Позже вы можете вновь появиться в любом месте сцены, до которого могли добраться, пока оставались вне поля зрения, даже прервав для этого чужое действие. Если в раунде, когда вы исчезли, вы ещё не действовали, то можете действовать сразу после появления. В противном случае вы просто появляетесь и действуете в следующем раунде."],
	"Prana Bindu Training": ["Подготовка прана-бинду", "Вы владеете изящным и тонким боевым искусством. Вы можете защищаться Скрытностью от атак с помощью Боя, пока в текущем конфликте вы не получили ни стресса, ни последствий."],
	"Alien Mindset": ["Чуждый разум", "Инопланетная физиология обеспечивает вам завидное эмоциональное равновесие. Вы получаете +2 к защите с помощью Воли от попыток растрогать или убедить вас, взывая к чувствам, особенно если вас пытаются вывести из себя или задеть за живое."],
	"Total Recall": ["Вспомнить всё", "В ваш череп имплантирована библиотека данных. Вы получаете +2 к Воле при преодолении препятствий, связанных с памятью."],
	"No Gravity? No Problem": ["Нет гравитации? Не проблема", "В невесомости вы получаете +2 к любому броску на перемещение между зонами или на перемещение через дополнительные зоны за одно действие."],
	"Freefall Wrestling": ["Борьба в свободном падении", "В невесомости вы можете использовать Атлетику вместо Боя для рукопашных атак без оружия."],
	"Miracle Worker": ["Чудеса ремонта", "Раз за встречу, после успешного броска Ремесла, с которого начинается устранение последствия корабля вне боя, вы можете потратить жетон судьбы и немедленно снять это последствие."],
	"The Finest Snake Oil": ["Чудо-снадобье высшей пробы", "Вы нахватались достаточно научных словечек, чтобы выдавать продаваемые вами склянки подкрашенного уксуса за эликсиры молодости или чудодейственные средства от всех болезней. Вы получаете +2 к Обману, когда пытаетесь убедить кого-то, что вам удалось сотворить алхимическое чудо."],
	"Empty Fort Strategy": ["Стратегия пустой крепости", "Знание армий и военного дела позволяет вам убедительно вводить врага в заблуждение на поле боя. Вы можете использовать Знания вместо Обмана, чтобы создать в зоне правдоподобный, но ложный аспект ситуации. Для этого у вас должно быть достаточно времени до прибытия врага, чтобы подготовить место: оставить ложные следы, выставить винтовки в окнах и так далее."],
	"We Have Already Won": ["Мы уже победили", "До начала физического конфликта, если вы заранее располагаете сведениями о месте предстоящего боя и у вас есть возможность обсудить тактику с союзниками, вы можете использовать Внимание, чтобы создать аспект в одной зоне, не находясь там лично. Этот аспект отражает пользу планирования и разведки, например «Чётко согласованная засада» или «Дальше этого перевала они не пройдут». Этот трюк можно использовать как в сражениях экипажей, так и в конфликтах между отдельными персонажами."],
	"It’s A Trap!": ["Это ловушка!", "+2 к Вниманию для обнаружения скрытых аспектов, таких как «Замаскированные окопы» или «Под наблюдением снайперов», в любой видимой вам зоне."],
	"Iron Grip": ["Железная хватка", "Экипаж слишком вас боится, чтобы что-то от вас утаить. Вы можете использовать Провокацию вместо Эмпатии, чтобы заметить перемены в настроении экипажа или раскрыть любые тайны и заговоры, которые от вас скрывают."],
	"Good Show!": ["Так держать!", "Похвала за хорошо сделанную работу вдохновляет ваших союзников на новые успехи. Раз за сцену, если союзник успешно создаёт преимущество, вы можете дать ещё один бесплатный призыв того же аспекта, если находитесь достаточно близко, чтобы подбодрить союзника или поздравить с успехом. Это не требует действия."],
	"Warning Shots": ["Предупредительный залп", "Вовремя данный пушечный залп способен остудить пыл вражеских кораблей. Раз за раунд вы можете использовать Стрельбу, чтобы противостоять попытке вражеского корабля создать аспект позиции против любого корабля."],
	"Master and Commander": ["Хозяин морей", "Раз за сцену вы можете заменить любой навык вашего экипажа или боевого отряда своей Волей для одного действия, выполняемого под вашим командованием. Этот бросок Воли нельзя улучшить бонусами за командную работу."],
	Stiletto: ["Стилет", "За голенищем вашего сапога спрятан смертоносный стилет. Вы получаете +2 к атакам с помощью Боя, когда противник стоит к вам спиной."],
	"Knight's Shield": ["Рыцарский щит", "Ваш рыцарский щит даёт вам +2 к защите с помощью Боя от противников, нападающих слева."],
	"Sword of Theseus": ["Меч Тесея", "В ваших руках древний меч героя Тесея. Вы можете использовать Бой вместо Провокации для создания преимущества, запугивая противников, если они хорошо видят меч, которым вы им угрожаете."],
	"Two-Handed Battle Axe": ["Двуручная секира", "Благодаря мощному замаху вашей верной двуручной секиры вы получаете +2, когда быстро атакуете сверху (например, спрыгнув со здания)."],
	"My Father's Helmet": ["Отцовский шлем", "Отцовский шлем даёт вам бонус +2, когда вы эффектно создаёте преимущество, коротким возгласом воодушевляя свои войска на поле боя."],
	"Round Buckler": ["Круглый баклер", "Ваш круглый баклер даёт вам +2, когда вы аккуратно защищаетесь, сражаясь лишь с одним противником."],
	"Florentine Style": ["Флорентийский стиль", "Вы сражаетесь мечом и кинжалом и получаете +2 при успешной атаке с помощью Боя в поединке один на один."],
	"Sword and Shield": ["Меч и щит", "Вы вооружены мечом и щитом. Вы получаете +2, когда аккуратно защищаетесь от урона, приходящегося на сторону неведущей руки."],
	"Alchemical Bombs": ["Алхимические бомбы", "Вы создаёте взрывоопасные алхимические смеси, поэтому раз за встречу можете атаковать всех противников в своей зоне."],
	"Heavy Shield": ["Тяжёлый щит", "На вашей правой руке тяжёлый щит. Вы получаете +2, когда используете Сильный подход, чтобы вытолкнуть противника в соседнюю зону."],
	"Security Specialist": ["Специалист по безопасности", "Вы можете оказывать активное сопротивление попыткам преодолеть меры защиты, которые вы ввели или над которыми работали, даже не присутствуя на месте. (Обычно в такой ситуации персонаж делает бросок против пассивного сопротивления.)"],
	"Ramming Speed!": ["На таран!", "Когда вы тараните другое транспортное средство, вы игнорируете два сдвига урона. Так, если ваш таран наносит четыре сдвига урона, вы сами получаете только два."],
	"Heavy Hitter": ["Тяжёлая рука", "Если при атаке с помощью Боя вы добиваетесь стильного успеха и решаете снизить результат на один, чтобы получить импульс, вместо импульса вы получаете полноценный аспект ситуации с бесплатным призывом."],
	"Danger Sense": ["Чувство опасности", "У вас почти сверхъестественное чутьё на опасность. Если кто-то или что-то намеревается причинить вам вред, ваше Внимание действует без помех, даже когда угроза полностью скрыта, вокруг темно или восприятие затруднено иным образом."],
	"Smooth Talker": ["Хорошо подвешенный язык", "У вас хорошо подвешен язык, поэтому вы получаете +2, когда хитро создаёте преимущество в разговоре с кем-либо."],
	"Lover of Puzzles": ["Любовь к головоломкам", "Вы обожаете головоломки и получаете +2, когда умно преодолеваете препятствия, столкнувшись с головоломкой, загадкой или подобной задачей."],
	"World-Class Duelist": ["Дуэлянт мирового класса", "В искусстве дуэли вы среди лучших в мире. Вы получаете +2, когда эффектно атакуете в поединке на мечах один на один."],
	"Big Kite Shield": ["Большой каплевидный щит", "Ваш большой каплевидный щит даёт вам +2 к защите Сильным подходом, когда вы используете его в ближнем бою."],
	"Well Connected": ["Обширные связи", "Благодаря своим обширным связям раз за игровую встречу вы можете найти готового помочь союзника в самом нужном месте."],
	"Run Circles Around a Leopard": ["Леопарду за вами не угнаться", "Леопарду за вами не угнаться. Раз за игровую встречу вы можете появиться где пожелаете, если вы можете туда добежать, откуда бы вы ни начинали путь."],
	"Stance of the Defiant Sun": ["Стойка Непокорного Солнца", "Вы в совершенстве освоили Стойку Непокорного Солнца и получаете +2 к защите Сильным подходом в рукопашном бою."],
	"Swashbuckling Swordswoman": ["Лихое фехтование", "Лихое фехтование — ваша стихия. Вы получаете +2, когда эффектно атакуете, скрещивая клинки с единственным противником."],
	"Teacher’s Favorite": ["В любимчиках у учителя", "Вы в любимчиках у учителя. Раз за встречу вы можете объявить, что в сцене появляется учитель, готовый помочь."],
	Gadgeteer: ["Изобретательность", "Вы умеете мастерить хитроумные устройства. Раз за встречу вы можете объявить, что у вас есть особенно полезное приспособление, которое позволяет устранить один аспект ситуации."],
	"Sucker for a Pretty Face": ["Красивое лицо — моя слабость"],
	"Never Leave a Man Behind": ["Своих не бросаю"],
	"Dressed to the Nines": ["С иголочки"],
	"Sharp Eyed Veteran": ["Ветеран с намётанным глазом"],
	"A Price on My Head": ["За мою голову назначена награда"],
	"Fear of Heights": ["Боюсь высоты"],
	"Silver-Tongued Scoundrel": ["Сладкоречивый проходимец"],
	"Honour-Bound to Avenge My Brother": ["Честь велит отомстить за брата"],
	"Too Old For This": ["Возраст уже не тот"],
	"I Just Can’t Help Myself": ["Ничего не могу с собой поделать"],
	"Haughty Demeanor": ["Смотрю на всех свысока"],
	"Educated at the Academy of Blades": ["За плечами Академия клинков"],
	"My Father’s Bloodstained Sword": ["Окровавленный отцовский меч"],
	"The King’s Favor": ["В милости у короля"],
	"Proud Member of the Company of Lords": ["Из Компании лордов — и горжусь этим"],
	"The King Must Die": ["Король должен умереть"],
	"Devoted to the Arcane Arts": ["Вся жизнь посвящена тайным искусствам"],
	"Self-Important Merchant Guildmaster": ["Спесивый глава купеческой гильдии"],
	"Cutpurse and Scoundrel": ["Карманник и проходимец"],
	"Retired Militia Captain": ["Капитан ополчения в отставке"],
	"Cybernetic Street Thief": ["Уличный вор с киберимплантами"],
	"Born a Spacer": ["Космос — моя колыбель"],
	"Chief Field Agent of a Secret Agency": ["Главный оперативник секретного бюро"],
	"Cast Now, Ask Questions Later": ["Сперва колдую, потом спрашиваю"],
	"My Kung Fu Is the Strongest": ["Моему кунг-фу нет равных"],
	"My Inventions Almost Always Work. Almost.": ["Мои изобретения почти всегда работают. Почти."],
	"Blind Mystery-Solving Literature Professor": ["Слепой профессор литературы, раскрывающий тайны"],
	"I Can Do It!": ["Я справлюсь!"],
	"The Dean Has It In For Me": ["Декан на меня зуб точит"],
	"Pockets Full of Gadgets": ["Полные карманы хитрых штуковин"],
	"Hears in Patterns": ["Ловлю закономерности на слух"],
	"Friends in Geeky Circles": ["Свои люди среди гиков"],
	"Glasses Like Soda Bottles": ["Очки с линзами как бутылочные донышки"],
	"Medium Hawking His Talents": ["Медиум, торгующий своим даром"],
	"Widow Seeking Answers": ["Вдова в поисках ответов"],
	"Headmistress of the Order": ["Глава ордена"],
	"Power Hungry Sleuth": ["Властолюбивый сыщик"],
	"Head Medical Officer": ["Главврач"],
	"Naive Engineer": ["Наивный инженер"],
	"Crushing Debt": ["По уши в долгах"],
	"Denying the Truth": ["Не желаю признавать правду"],
	"Fell for the Wrong Girl": ["Угораздило влюбиться не в ту"],
	"Bit off More than She Can Chew": ["Кусок не по зубам"],
	"The Bottle Rules Me": ["Во власти бутылки"],
	"Far Too Trusting": ["Слишком легко верю людям"],
	"Last Knight of a Fallen House": ["Последний рыцарь павшего дома"],
	"Hedge Witch with City Manners": ["Деревенская ведьма с городскими манерами"],
	"Royal Courier Who Reads the Letters": ["Королевский курьер, читающий чужие письма"],
	"Exiled Heir of the River Clans": ["Наследник речных кланов в изгнании"],
	"Temple Guard Who Lost the Faith": ["Храмовый страж, утративший веру"],
	"Dragon Scholar Afraid of Fire": ["Драконовед с боязнью огня"],
	"Honest Thief of the Lower Town": ["Честный вор из Нижнего города"],
	"Troll-Blooded Bridge Keeper": ["Хранитель моста с тролльей кровью"],
	"Smuggler with a Diplomatic Passport": ["Контрабандист с дипломатическими документами"],
	"Ship’s Doctor on the Run": ["Корабельный врач в бегах"],
	"Android Learning to Lie": ["Андроид, который учится лгать"],
	"Veteran Pilot of a Lost War": ["Пилот-ветеран проигранной войны"],
	"Asteroid Miner Turned Detective": ["Шахтёр с астероидов, ставший сыщиком"],
	"First Contact Specialist": ["Специалист по первому контакту"],
	"Station Mechanic Who Knows Every Duct": ["Механик станции, знающий каждый воздуховод"],
	"Colony Sheriff Without a Colony": ["Шериф без колонии"],
	"Burned-Out Homicide Detective": ["Выгоревший сыщик из убойного отдела"],
	"Night-Shift Paramedic": ["Фельдшер ночной смены"],
	"Investigative Reporter with No Editor": ["Журналист-расследователь без редактора"],
	"Ex-Spy Running a Bakery": ["Бывший шпион, заправляющий пекарней"],
	"Street Racer with a Law Degree": ["Уличный гонщик с дипломом юриста"],
	"Hacker Who Hates Computers": ["Хакер, ненавидящий компьютеры"],
	"Museum Curator of Stolen Things": ["Хранитель музея краденых вещей"],
	"Small-Town Lawyer in a Big Case": ["Провинциальный адвокат, ведущий крупное дело"],
	"Sceptical Ghost Hunter": ["Скептик на охоте за привидениями"],
	"Keeper of the Drowned Lighthouse": ["Смотритель затонувшего маяка"],
	"Priest Who Heard an Answer": ["Священник, услышавший ответ"],
	"Sole Survivor of the Expedition": ["Единственный выживший из экспедиции"],
	"Captain Without a Ship": ["Капитан без корабля"],
	"Navigator of Forbidden Waters": ["Штурман запретных вод"],
	"Duellist in the Queen’s Pay": ["Дуэлянт на жалованье у королевы"],
	"Treasure Hunter with Half a Map": ["Искатель сокровищ с половиной карты"],
	"I Never Back Down from a Bet": ["Никогда не отказываюсь от пари"],
	"Everyone Knows My Face": ["Моё лицо знакомо всем"],
	"My Sister Is on the Other Side": ["Моя сестра — по ту сторону баррикад"],
	"I Promised I Would Never Kill Again": ["Слово дано: больше никогда не убивать"],
	"Debts Always Find Me": ["Долги всегда меня находят"],
	"Curiosity Before Caution": ["Сначала любопытство, потом осторожность"],
	"I Cannot Say No to Family": ["Родным отказать не могу"],
	"My Past Has a Long Memory": ["Моё прошлое ничего не забывает"],
	"Trust Is Expensive": ["Доверие дорого обходится"],
	"Wanted for Something I Did": ["В розыске — и есть за что"],
	"Pride Goes First": ["Гордость прежде всего"],
	"The Truth Slips Out": ["Правда сама срывается с языка"],
	"Somebody Has to Fix This, So It Is Always Me": ["Кому-то надо всё исправить. И опять мне."],
	"I Owe My Life to the Wrong Person": ["За жизнь я в долгу не перед тем человеком"],
	"Always One Step from the Bottle": ["До бутылки всегда один шаг"],
	"Orders Are Orders": ["Приказ есть приказ"],
	"The Curse Wakes at Full Moon": ["В полнолуние проклятие просыпается"],
	"My Magic Has a Price": ["У моей магии есть цена"],
	"The Old Gods Want Me Back": ["Древние боги хотят меня вернуть"],
	"The Company Owns My Ship": ["Мой корабль принадлежит компании"],
	"Outdated Firmware in My Head": ["В голове — устаревшая прошивка"],
	"Wanted in Three Systems": ["В розыске в трёх системах"],
	"It Knows My Name": ["Оно знает моё имя"],
	"I Still Hear Them at Night": ["По ночам я всё ещё их слышу"],
	"The Admiral Wants My Head": ["Адмирал требует моей головы"],
	"Gold Burns a Hole in My Pocket": ["Золото в кармане не держится"],
	"Calm in the Middle of a Storm": ["Спокойствие посреди бури"],
	"I Read People like Books": ["Читаю людей как открытую книгу"],
	"Slow to Trust, Slower to Leave": ["Трудно завоевать моё доверие, ещё труднее меня потерять"],
	"A Joke for Every Funeral": ["На каждые похороны — своя шутка"],
	"I Always Have a Plan B": ["У меня всегда есть план Б"],
	"Too Polite to Be Harmless": ["Такая учтивость не сулит добра"],
	"Hands That Remember Every Tool": ["Руки помнят каждый инструмент"],
	"Never Forgets a Debt": ["Долгов не забываю"],
	"Laughs at the Wrong Moment": ["Смеюсь невпопад"],
	"Stubborn as Old Iron": ["Хоть кол на голове теши"],
	"First In, Last Out": ["Раньше всех вхожу, позже всех ухожу"],
	"Quiet People Hear More": ["Кто молчит, тот больше слышит"],
	"Kind to Animals, Hard on Fools": ["Зверям — ласка, дуракам — спуску нет"],
	"Everything Has a Pattern": ["Во всём есть закономерность"],
	"Rules Are for Those Who Get Caught": ["Правила — для тех, кто попался"],
	"I Keep My Word": ["Держу слово"],
	"I Know a Guy in Every Town": ["В каждом городе есть свой человек"],
	"My Mentor’s Unfinished Work": ["Незавершённое дело наставника"],
	"A Letter I Have Never Opened": ["Письмо, которое так и осталось нераспечатанным"],
	"The Scar with a Story": ["Шрам со своей историей"],
	"Old Rival, New Friend": ["Старый соперник — новый друг"],
	"Grandmother’s Lucky Coin": ["Бабушкина счастливая монетка"],
	"The Crew Is My Family": ["Команда — моя семья"],
	"I Know the Back Door": ["Я знаю, где чёрный ход"],
	"The Forest Remembers Me": ["Лес меня помнит"],
	"A Blade That Hums near Lies": ["Клинок гудит, когда рядом лгут"],
	"She May Be Old, but She Flies": ["Старушка, а всё ещё летает"],
	"Zero Gravity Is Home": ["Невесомость — мой дом"],
	"Coffee, Contacts and a Fake Badge": ["Кофе, связи и липовый значок"],
	"The Precinct Still Owes Me": ["Участок передо мной ещё в долгу"],
	"Salt in Every Pocket": ["В каждом кармане — соль"],
	"I Read the Book to the End": ["Книга прочитана до последней страницы"],
	"The Sea Gives Me One More Chance": ["Море даёт мне ещё один шанс"],
	"Every Harbour Has My Song": ["В каждой гавани знают мою песню"],
	"Rooftop Runner": ["Бегом по крышам", "Моё детство прошло на крышах, поэтому получаю +2 к броскам Атлетики на преодоление перепадов высоты, провалов и заборов."],
	"Old Locks": ["Старые замки", "На моём счету сотни вскрытых замков, поэтому получаю +2 к броскам Взлома на преодоление, когда нужно открыть механический замок."],
	"I Know a Guy": ["Свои люди", "Мне многие обязаны, поэтому раз за сессию я могу объявить, что здесь есть кто-то из моих знакомых, кто поможет с одной мелочью."],
	"Hold It Together": ["На честном слове", "Мне не привыкать чинить без запчастей, поэтому получаю +2 к броскам Ремесла на преодоление, когда нужно срочно устранить поломку."],
	"One of Us": ["Из наших", "Я хорошо играю роли, поэтому получаю +2 к броскам Обмана на создание преимущества, когда действую в чужом облике."],
	"Tight Corner": ["Крутой поворот", "Я знаю, на что способна моя машина, поэтому получаю +2 к броскам Вождения на защиту во время погони."],
	"I Hear a Lie": ["Слышу ложь", "Я замечаю мелочи в поведении, поэтому получаю +2 к броскам Эмпатии на защиту от лжи."],
	"Back to the Wall": ["Спиной к стене", "Мне часто приходилось сражаться в меньшинстве, поэтому получаю +2 к броскам Боя на защиту от двух и более противников."],
	"Fresh Tracks": ["По горячим следам", "Я знаю, где искать, поэтому получаю +2 к броскам Расследования на создание преимущества там, где что-то произошло меньше часа назад."],
	"There Is a Legend": ["Есть такая легенда", "Я собираю старые истории, поэтому раз за сессию могу назвать один факт о старом месте или предмете — и это будет правдой."],
	"Light Sleeper": ["Чуткий сон", "Я всегда настороже, поэтому получаю +2 к броскам Внимания на защиту от засады."],
	"Only a Scratch": ["Просто царапина", "Меня трудно сломать, поэтому раз за сессию я могу уменьшить стресс от одного физического удара на 2."],
	"Heavy Look": ["Тяжёлый взгляд", "Моё имя на слуху, поэтому получаю +2 к броскам Провокации на создание преимущества, когда запугиваю тех, кто обо мне знает."],
	"Soul of the Party": ["Душа компании", "За любым столом я чувствую себя как дома, поэтому получаю +2 к броскам Общения на создание преимущества за едой или напитками."],
	"For a Rainy Day": ["На чёрный день", "Я откладываю деньги, поэтому раз за сессию могу заплатить за одну вещь без броска Ресурсов."],
	"Steady Hand": ["Твёрдая рука", "Я не тороплюсь, поэтому получаю +2 к броскам Стрельбы на атаку, если с начала раунда остаюсь на месте."],
	"Friend of Shadows": ["В тени как дома", "Я люблю темноту, поэтому получаю +2 к броскам Скрытности на преодоление, когда обхожу охрану ночью или без света."],
	"My Head, My Rules": ["Моя голова — мои правила", "Я знаю, кто я, поэтому получаю +2 к броскам Воли на защиту от попыток подчинить мой разум."],
	"Quiet Library": ["Тишина библиотеки", "Я умею искать информацию, поэтому получаю +2 к броскам Образования на преодоление, когда ищу ответ на вопрос и под рукой есть книги или архив."],
	"Cold Aim": ["Холодный расчёт", "Я не спешу с выстрелом, поэтому я получаю +2, когда аккуратно атакую цель, которая меня не видит."],
	"All Checked": ["Всё проверено", "Я всегда готовлюсь заранее, поэтому один раз за игровую встречу я могу достать нужную мелочь, которую предусмотрительно взял(а) с собой."],
	"Weak Spot": ["Слабое место", "Я изучаю устройство вещей, поэтому я получаю +2, когда умно создаю преимущество против машины или механизма."],
	"I Read About This": ["Я об этом читал(а)", "Я помню всё прочитанное, поэтому один раз за игровую встречу я могу объявить полезный факт о месте, существе или предмете."],
	"All Eyes on Me": ["Все смотрят на меня", "Я люблю публику, поэтому я получаю +2, когда эффектно создаю преимущество на глазах у толпы."],
	"Loud Entrance": ["Громкое появление", "Меня невозможно не заметить, поэтому один раз за игровую встречу я могу появиться в сцене, даже если был(а) далеко."],
	"Living Ram": ["Живой таран", "Меня трудно остановить, поэтому я получаю +2, когда сильно преодолеваю двери, стены и другие преграды."],
	"Still Standing": ["Стою до конца", "Я не падаю от одного удара, поэтому один раз за игровую встречу я могу не получить стресс от одной физической атаки."],
	"Fast Feet": ["Быстрые ноги", "Я всегда в движении, поэтому я получаю +2, когда проворно защищаюсь от стрельбы на открытом месте."],
	"Me First": ["Я первый", "У меня быстрая реакция, поэтому один раз за игровую встречу я могу действовать первым в физическом конфликте."],
	"Honest Face": ["Честное лицо", "Мне легко верят, поэтому я получаю +2, когда хитро преодолеваю чужое недоверие в разговоре наедине."],
	"I Was Never Here": ["Меня тут не было", "Я умею исчезать, поэтому один раз за игровую встречу я могу незаметно уйти из сцены, если меня не держат."]
}, J = {
	core: {
		name: "Fate Core",
		notice: "This work is based on Fate Core System and Fate Accelerated Edition (found at http://www.faterpg.com/), products of Evil Hat Productions, LLC, developed, authored, and edited by Leonard Balsera, Brian Engard, Jeremy Keller, Ryan Macklin, Mike Olson, Clark Valentine, Amanda Valentine, Fred Hicks, and Rob Donoghue, and licensed for our use under the Creative Commons Attribution 3.0 Unported license (http://creativecommons.org/licenses/by/3.0/)."
	},
	accessibility: {
		name: "Fate Accessibility Toolkit",
		notice: "This work is based on the Fate Accessibility Toolkit SRD (found at http://www.faterpg.com/), a product of Evil Hat Productions, LLC, developed, authored, and edited by Elsa Sjunneson, Lillian Cohen-Moore, Philippe-Antoine Ménard, Clark Valentine, Zeph Wibby, Mysty Vander, ASL For RPG, Amanda Valentine, Ruth Tillman, Sophie Lagacé, and Jaydot Sloane, and licensed for our use under the Creative Commons Attribution 3.0 Unported license (http://creativecommons.org/licenses/by/3.0/)."
	},
	robo: {
		name: "Atomic Robo RPG",
		notice: "This work is based on the Atomic Robo RPG SRD (found at http://www.faterpg.com/), a product of Evil Hat Productions, LLC, developed, authored, and edited by Mike Olson, Jeremy Keller, Adam Jury, Brian Clevinger, Brian Engard, Morgan Ellis, and Fred Hicks, and licensed for our use under the Creative Commons Attribution 3.0 Unported license (http://creativecommons.org/licenses/by/3.0/)."
	},
	rocketeers: {
		name: "No-Skill Swashbuckling",
		notice: "This work is based on the No-Skill Swashbuckling SRD (found at http://www.faterpg.com/), a product of Evil Hat Productions, LLC, developed, authored, and edited by PK Sullivan, Mike Olson, Rob Donoghue, John Adamus, and Fred Hicks, and licensed for our use under the Creative Commons Attribution 3.0 Unported license (http://creativecommons.org/licenses/by/3.0/)."
	},
	space: {
		name: "Fate Space Toolkit",
		notice: "This work is based on the Fate Space Toolkit SRD (found at http://www.faterpg.com/), a product of Evil Hat Productions, LLC, developed, authored, and edited by Bill White, C. W. Marshall, Joshua A.C. Newman, Mikki Kendall, Mike Olson, Joshua Yearsley, and Anna Meade, and licensed for our use under the Creative Commons Attribution 3.0 Unported license (http://creativecommons.org/licenses/by/3.0/)."
	},
	sails: {
		name: "Sails Full of Stars",
		notice: "This work is based on the Sails Full of Stars SRD (found at http://www.faterpg.com/), a product of Evil Hat Productions, LLC, developed, authored, and edited by Don Bisdorf, Mike Olson, Rob Donoghue, Joshua Yearsley, and Fred Hicks, and licensed for our use under the Creative Commons Attribution 3.0 Unported license (http://creativecommons.org/licenses/by/3.0/)."
	},
	ashes: {
		name: "War of Ashes: Fate of Agaptus",
		notice: "This work is based on the War of Ashes: Fate of Agaptus SRD (found at http://www.faterpg.com/), a product of Evil Hat Productions, LLC, developed, authored, and edited by Sophie Lagace, Mike Olson, Karen Twelves, and Sean Nittner, and licensed for our use under the Creative Commons Attribution 3.0 Unported license (http://creativecommons.org/licenses/by/3.0/)."
	},
	horror: {
		name: "Fate Horror Toolkit",
		notice: "This work is based on the Fate Horror Toolkit SRD (found at http://www.faterpg.com/), a product of Evil Hat Productions, LLC, developed, authored, and edited by Richard Bellingham, Bruce Baugh, Elsa S. Henry, Marissa Kelly, Jennifer Lewis, Phil Lewis, Nick Pilon, Sarah Richardson, Lara Turner, Amanda Valentine, and Anna K. Meade, and licensed for our use under the Creative Commons Attribution 3.0 Unported license (http://creativecommons.org/licenses/by/3.0/)."
	},
	accelerated: {
		name: "Fate Accelerated",
		notice: "This work is based on Fate Core System and Fate Accelerated Edition (found at http://www.faterpg.com/), products of Evil Hat Productions, LLC, developed, authored, and edited by Leonard Balsera, Brian Engard, Jeremy Keller, Ryan Macklin, Mike Olson, Clark Valentine, Amanda Valentine, Fred Hicks, and Rob Donoghue, and licensed for our use under the Creative Commons Attribution 3.0 Unported license (http://creativecommons.org/licenses/by/3.0/)."
	}
}, xe = /*#__PURE__*/ JSON.parse("[{\"name\":\"Sprinter\",\"text\":\"You move two zones for free in a conflict without rolling, instead of one, provided there are no situation aspects restricting movement.\",\"skill\":\"athletics\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Hardcore Parkour\",\"text\":\"+2 to overcome actions with Athletics if you are in a chase across rooftops or a similarly precarious environment.\",\"skill\":\"athletics\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Dazing Counter\",\"text\":\"When you succeed with style on a defend action against an opponent’s Fight roll, you automatically counter with some sort of nerve punch or stunning blow. You get to attach the Dazed situation aspect to your opponent with a free invoke, instead of just a boost.\",\"skill\":\"athletics\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Always a Way Out\",\"text\":\"+2 on Burglary rolls made to create an advantage whenever you’re trying to escape from a location.\",\"skill\":\"burglary\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Talk the Talk\",\"text\":\"You can use Burglary in place of Contacts whenever you’re dealing specifically with other thieves and burglars.\",\"skill\":\"burglary\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Ear to the Ground\",\"text\":\"Whenever someone initiates a conflict against you in an area where you’ve built a network of contacts, you use Contacts instead of Notice to determine turn order, because you got tipped off in time.\",\"skill\":\"contacts\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Rumormonger\",\"text\":\"+2 to create an advantage when you plant vicious rumors about someone else.\",\"skill\":\"contacts\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Always Making Useful Things\",\"text\":\"You don’t ever have to spend a fate point to declare that you have the proper tools for a particular job using Crafts, even in extreme situations (like being imprisoned and separated from all your stuff). This source of opposition is just off the table.\",\"skill\":\"craft\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Better than New!\",\"text\":\"Whenever you succeed with style on an overcome action to repair a piece of machinery, you can immediately give it a new situation aspect (with a free invoke) reflecting the improvements you’ve made, instead of just a boost.\",\"skill\":\"craft\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Surgical Strikes\",\"text\":\"When using Crafts in a conflict involving machinery, you can filter out unwanted targets from whole-zone attacks without having to divide up your shifts (normally, you’d need to divide your roll between your targets).\",\"skill\":\"craft\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Lies upon Lies\",\"text\":\"+2 to create a Deceive advantage against someone who has believed one of your lies already during this session.\",\"skill\":\"deceive\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Mind Games\",\"text\":\"You can use Deceive in place of Provoke to make mental attacks, as long as you can make up a clever lie as part of the attack.\",\"skill\":\"deceive\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"One Person, Many Faces\",\"text\":\"Whenever you meet someone new, you can spend a fate point to declare that you’ve met that person before, but under a different name and identity. Create a situation aspect to represent your cover story, and you can use Deceive in place of Rapport whenever interacting with that person.\",\"skill\":\"deceive\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Hard to Shake\",\"text\":\"+2 to Drive whenever you’re pursuing another vehicle in a chase scene.\",\"skill\":\"drive\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Pedal to the Metal\",\"text\":\"You can coax more speed out of your vehicle than seems possible. Whenever you’re engaged in any contest where speed is the primary factor (such as a chase or race of some kind) and you tie with your Drive roll, it’s considered a success.\",\"skill\":\"drive\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Lie Whisperer\",\"text\":\"+2 to all Empathy rolls made to discern or discover lies, whether they’re directed at you or someone else.\",\"skill\":\"empathy\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Nose for Trouble\",\"text\":\"You can use Empathy instead of Notice to determine your turn order in a conflict, provided you’ve gotten a chance to observe or speak to those involved for at least a few minutes beforehand during this scene.\",\"skill\":\"empathy\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Psychologist\",\"text\":\"Once per session you can reduce someone else’s consequence by one level of severity (severe to moderate, moderate to mild, mild to nothing at all) by succeeding on an Empathy roll with a difficulty of Fair (+2) for a mild consequence, Good (+3) for moderate, or Great (+4) for severe. You need to talk with the person you’re treating for at least half an hour in order for them to receive the benefits of this stunt, and you can’t use it on yourself. (Normally, this roll would only start the recovery process, instead of changing the consequence level.)\",\"skill\":\"empathy\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Backup Weapon\",\"text\":\"Whenever someone’s about to hit you with a Disarmed situation aspect or something similar, spend a fate point to declare you have a backup weapon. Instead of a situation aspect, your opponent gets a boost, representing the momentary distraction you suffer having to switch.\",\"skill\":\"fight\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Killing Stroke\",\"text\":\"Once per scene, when you force an opponent to take a consequence, you can spend a fate point to increase the consequence’s severity (so mild becomes moderate, moderate becomes severe). If your opponent was already going to take a severe consequence, he must either take a severe consequence and a second consequence or be taken out.\",\"skill\":\"fight\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Attention to Detail\",\"text\":\"You can use Investigate instead of Empathy to defend against Deceive attempts. What others discover through gut reactions and intuition, you learn through careful observation of microexpressions.\",\"skill\":\"investigate\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Eavesdropper\",\"text\":\"On a successful Investigate roll to create an advantage by eavesdropping on a conversation, you can discover or create one additional aspect (though this doesn’t give you an extra free invocation).\",\"skill\":\"investigate\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"The Power of Deduction\",\"text\":\"Once per scene you can spend a fate point (and a few minutes of observation) to make a special Investigate roll representing your potent deductive faculties. For each shift you make on this roll you discover or create an aspect, on either the scene or the target of your observations, though you may only invoke one of them for free.\",\"skill\":\"investigate\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"I’ve Read about That!\",\"text\":\"You’ve read hundreds—if not thousands—of books on a wide variety of topics. You can spend a fate point to use Lore in place of any other skill for one roll or exchange, provided you can justify having read about the action you’re attempting.\",\"skill\":\"lore\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Shield of Reason\",\"text\":\"You can use Lore as a defense against Provoke attempts, provided you can justify your ability to overcome your fear through rational thought and reason.\",\"skill\":\"lore\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Specialist\",\"text\":\"Choose a field of specialization, such as herbology, criminology, or zoology. You get a +2 to all Lore rolls relating to that field of specialization.\",\"skill\":\"lore\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Defend\",\"text\":\"You can use Notice to defend against any uses of Stealth to get the drop on you or ambush you, or to discover that you’re being observed.\",\"skill\":\"notice\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Body Language Reader\",\"text\":\"You can use Notice in place of Empathy to learn the aspects of a target through observation.\",\"skill\":\"notice\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Reactive Shot\",\"text\":\"You can use Notice instead of Shoot to make quick, reactive shots that don’t involve a lot of aiming. However, because you’re having a knee-jerk reaction, you’re not allowed to concretely identify your target before using this stunt. So, for example, you might be able to shoot at someone you see moving in the bushes with this stunt, but you won’t be able to tell if it’s friend or foe before you pull the trigger. Choose carefully!\",\"skill\":\"notice\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Grappler\",\"text\":\"+2 to Physique rolls made to create advantages on an enemy by wrestling or grappling with them.\",\"skill\":\"physique\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Take the Blow\",\"text\":\"You can use Physique to defend against Fight attacks made with fists or blunt instruments, though you always take 1 shift of stress on a tie.\",\"skill\":\"physique\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Tough as Nails\",\"text\":\"Once per session, at the cost of a fate point, you can reduce the severity of a moderate consequence that’s physical in nature to a mild consequence (if your mild consequence slot is free), or erase a mild consequence altogether.\",\"skill\":\"physique\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Armor of Fear\",\"text\":\"You can use Provoke to defend against Fight attacks, but only until the first time you’re dealt stress in a conflict. You can make your opponents hesitate to attack, but when someone shows them that you’re only human your advantage disappears.\",\"skill\":\"provoke\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Provoke Violence\",\"text\":\"When you create an advantage on an opponent using Provoke, you can use your free invocation to become the target of that character’s next relevant action, drawing their attention away from another target.\",\"skill\":\"provoke\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Okay, Fine!\",\"text\":\"You can use Provoke in place of Empathy to learn a target’s aspects, by bullying them until they reveal one to you. The target defends against this with Will. (If the GM thinks the aspect is particularly vulnerable to your hostile approach, you get a +2 bonus.)\",\"skill\":\"provoke\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Best Foot Forward\",\"text\":\"Twice per session, you may upgrade a boost you receive with Rapport into a full situation aspect with a free invocation.\",\"skill\":\"rapport\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Demagogue\",\"text\":\"+2 to Rapport when you’re delivering an inspiring speech in front of a crowd. (If there are named NPCs or PCs in the scene, you may target them all simultaneously with one roll rather than dividing up your shifts.)\",\"skill\":\"rapport\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Popular\",\"text\":\"If you’re in an area where you’re popular and well-liked, you can use Rapport in place of Contacts. You may be able to establish your popularity by spending a fate point to declare a story detail, or because of prior justification.\",\"skill\":\"rapport\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Money Talks\",\"text\":\"You can use Resources instead of Rapport in any situation where ostentatious displays of material wealth might aid your cause.\",\"skill\":\"resources\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Savvy Investor\",\"text\":\"You get an additional free invoke when you create advantages with Resources, provided that they describe a monetary return on an investment you made in a previous session. (In other words, you can’t retroactively declare that you did it, but if it happened in the course of play, you get higher returns.)\",\"skill\":\"resources\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Trust Fund Baby\",\"text\":\"Twice per session, you may take a boost representing a windfall or influx of cash.\",\"skill\":\"resources\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Called Shot\",\"text\":\"During a Shoot attack, spend a fate point and declare a specific condition you want to inflict on a target, like Shot in the Hand. If you succeed, you place that as a situation aspect on them in addition to hitting them for stress.\",\"skill\":\"shoot\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Quick on the Draw\",\"text\":\"You can use Shoot instead of Notice to determine turn order in any physical conflict where shooting quickly would be useful.\",\"skill\":\"shoot\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Uncanny Accuracy\",\"text\":\"Once per conflict, stack an additional free invoke on an advantage you’ve created to represent the time you take to aim or line up a shot (like In My Sights).\",\"skill\":\"shoot\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Face in the Crowd\",\"text\":\"+2 to any Stealth roll to blend into a crowd. What a “crowd” means will depend on the environment—a subway station requires more people to be crowded than a small bar.\",\"skill\":\"stealth\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Ninja Vanish\",\"text\":\"Once per scene, you can vanish while in plain sight by spending a fate point, using a smoke pellet or other mysterious technique. This places the Vanished boost on you. While you’re vanished, no one can attack or create an advantage on you until after they’ve succeeded at an overcome roll with Notice to suss out where you went (basically meaning they have to give up an exchange to try). This aspect goes away as soon as you invoke it, or someone makes that overcome roll.\",\"skill\":\"stealth\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Slippery Target\",\"text\":\"Provided you’re in darkness or shadow, you can use Stealth to defend against Shoot attacks from enemies that are at least one zone away.\",\"skill\":\"stealth\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Strength From Determination\",\"text\":\"Use Will instead of Physique on any overcome rolls representing feats of strength.\",\"skill\":\"will\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Hard Boiled\",\"text\":\"You can choose to ignore a mild or moderate consequence for the duration of the scene. It can’t be compelled against you or invoked by your enemies. At the end of the scene it comes back worse, though; if it was a mild consequence it becomes a moderate consequence, and if it was already moderate, it becomes severe.\",\"skill\":\"will\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Indomitable\",\"text\":\"+2 to defend against Provoke attacks specifically related to intimidation and fear.\",\"skill\":\"will\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Friends in High Places\",\"text\":\"+2 to overcome with Rapport when socializing at a fancy gathering, such as a ritzy corporate or government function.\",\"skill\":\"rapport\",\"theme\":\"any\",\"source\":\"robo\"},{\"name\":\"Pain Tolerance\",\"text\":\"Your many years of dealing with chronic pain have made you resilient to physical punishment. Once per session, at the cost of a fate point, you can reduce the severity of a moderate consequence that’s physical in nature to a mild consequence (if your mild consequence slot is free), or erase a mild consequence altogether.\",\"skill\":\"physique\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Lip Reader\",\"text\":\"You are highly adept at reading lips. You gain +2 to overcome actions made with Notice to “eavesdrop” on someone from a distance, provided you can see their mouth.\",\"skill\":\"notice\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Stun Stick\",\"text\":\"The handle of your cane conceals a powerful electrical stunning device, which delivers a viciously painful shock through the cane’s tip. Once per scene, you can apply Shocked and Stunned to the target of your successful Fight attack made with the cane.\",\"skill\":\"fight\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Trapfinder\",\"text\":\"You have optimized your cane for locating traps, snares, false floors, and other pitfalls you might encounter while exploring ancient temples and ruins. Gain +2 to overcome actions with Notice to find traps.\",\"skill\":\"notice\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Pillar of the Deaf Community\",\"text\":\"Because of my many friends and contacts in the Deaf community, once per game session I can find a helpful NPC who provides me a bit of useful information, lends me some gear, or lets me lay low in their apartment for a few hours. Work with the GM to decide on an appropriate person.\",\"skill\":\"rapport\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Blade Runner\",\"text\":\"Because I have blade-style prostheses, I can run like the wind and jump like a hare; I get +2 to overcome actions made with Athletics when running speed or jumping height or distance are important.\",\"skill\":\"athletics\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Powered Wheelchair\",\"text\":\"Because I use a powered wheelchair, I get +2 to overcome or create advantage actions made with Drive against opponents on foot in appropriate terrain.\",\"skill\":\"drive\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Hard to Spot\",\"text\":\"Because I am a Small Person, I get +2 to Stealth when hiding in restricted spaces.\",\"skill\":\"stealth\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Fly on the Wall\",\"text\":\"Because I am often socially overlooked, I get +2 to overcome or create advantages with Empathy when observing people in a group as long as I do nothing to attract attention to myself.\",\"skill\":\"empathy\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Lay Medic\",\"text\":\"I’ve spent so much time in hospitals that I have more medical information that a lot of medical residents. I gain +2 to overcome and create advantage actions using Lore when it comes to hospital procedure, medical knowledge, and health insurance bureaucracy.\",\"skill\":\"lore\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Ask Me About Folktales!\",\"text\":\"Gain +2 to overcome and create advantage actions made with Lore regarding folktales, folklore, fairy tales, and related subjects.\",\"skill\":\"lore\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Self-Deprecating Joker\",\"text\":\"Maybe it’s a shield—you make the joke before they do—but you’ve become skilled at the delicate art of the self-deprecating joke. Gain +2 to create advantage and overcome actions using Rapport when you crack wise at your own expense.\",\"skill\":\"rapport\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"I’ve Heard It Before\",\"text\":\"There’s nothing anyone else can say about you that your own internal monologue hasn’t said to you a thousand times already. Gain +2 to Empathy defense actions against mental attack or create advantage actions made to belittle, insult, or anger you.\",\"skill\":\"empathy\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Overstocked Emergency Kit\",\"text\":\"Sometimes your planning for the worst case scenario pays off. You gain +2 to overcome actions made with Lore or Crafts when your emergency kit comes in handy—first aid supplies, signaling devices, battery chargers, protein bars, tools, etc.\",\"skill\":\"lore\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"I Run Therefore I Am\",\"text\":\"You’re an avid runner, and lean on the endurance and strength that builds to bolster your sometimes shaky mental resilience. Use your Athletics skill rather than Will to size your mental stress track.\",\"skill\":\"athletics\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Crutch Shield\",\"text\":\"My crutch has a built-in steel shield made from the cuirass of a vanquished foe, granting +2 to defend actions made with Fight vs. attacks from other hand weapons.\",\"skill\":\"fight\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Hearing Aid Eavesdroppers\",\"text\":\"My hearing aids are tuned to shift human speech into a frequency range my ears are most sensitive to. Gain +2 to Deceive overcome actions to eavesdrop on people who don’t think I’m paying attention to them or believe I can’t hear them.\",\"skill\":\"deceive\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Weighted Blanket\",\"text\":\"My weighted blanket is a great comfort to me. Gain +2 to Will overcome actions to recover from the Exhausted condition, and +2 to Physique create advantage actions to create aspects representing a good night’s rest.\",\"skill\":\"will\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Tremor Sense\",\"text\":\"I have a magically enhanced sense of touch and vibration concentrated in my feet. When barefoot, I can easily sense floorplans and notice solid obstacles by tapping the ground. Additionally, I gain +2 to overcome actions made with Notice to detect ambushes and sense people trying to hide, regardless of lighting—provided the ground is solid. Sand, thick carpet, and footwear more substantial than thin socks interfere with this effect. (Yes, this is a magical adaptive device. Sometimes, though, fantasy tropes can be used to tell stories that aren’t based in the real world and that opens up possibilities.)\",\"skill\":\"notice\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Fidget Box\",\"text\":\"A fidget box is a small plastic cube festooned with buttons and spinners and switches. When I can fiddle with it (in a jacket pocket, for instance) the Meltdown condition can’t affect me until the top two boxes of my Mental stress track are filled, rather than the top one.\",\"skill\":\"will\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Arm Like a Prybar\",\"text\":\"My rigid prosthetic forearm is extremely tough, and gives me +2 to all overcome actions made with Physique to move heavy objects.\",\"skill\":\"physique\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"The Need For Speed\",\"text\":\"You’re the fastest around when it comes to human-powered travel. When you’re in your chair, you gain +2 to all overcome actions made with Athletics in chases or races when your opposition is on foot.\",\"skill\":\"athletics\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Crowd Control\",\"text\":\"You know how to avoid traffic, pedestrians, and cyclists. When you’re trying to move fast in your chair, aspects reflecting physical obstacles (crowds, pallets of cargo, spilled garbage cans, etc.) can’t be invoked against you—unless they outright prevent movement (locked doors, walls, steep stairs, closed gates).\",\"skill\":\"athletics\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Offroad Chair\",\"text\":\"Your chair is equipped with large wheels intended for offroad travel. You gain +2 to all overcome and create advantage Athletics actions related to movement and positioning when on grass, gravel, sand, snow, etc.\",\"skill\":\"athletics\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Bottomless Saddlebags\",\"text\":\"That bag slung across the back of your chair always seems to have the perfect thing for any occasion. Gain +2 to create advantage actions with the Resources skill to create situation aspects for having exactly the right tool, gizmo, item, or supplies.\",\"skill\":\"resources\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Solar Charger\",\"text\":\"You have a highly efficient solar charging station for your chair. If you spend a scene outdoors in bright sunlight, the track of the condition Low On Charge clears. You can also use the charging station to charge other devices.\",\"skill\":\"drive\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"My Trusted Cane\",\"text\":\"Because I always have my heavy walking cane with me, I get +2 to defend actions with Fight made against melee attacks.\",\"skill\":\"fight\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"“Upgraded” White Cane\",\"text\":\"Because I “upgraded” my telescoping white cane with a sharp point, I get +2 to attack actions made with the Fight skill, when my opponent doesn’t expect my attack.\",\"skill\":\"fight\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Effortless Parry\",\"text\":\"You know exactly how to put an attacker off balance with a simple flick of your cane. You gain +2 to defend actions with the Fight skill when an opponent attacks you with a knife, sword, club, fist, or the like.\",\"skill\":\"fight\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Step Lightly\",\"text\":\"Your touch with the cane is delicate enough to give you a sense of where to step to be as quiet as possible. Gain +2 to overcome actions with Stealth when opposed by an opponent’s Notice.\",\"skill\":\"stealth\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Smuggler’s Compartment\",\"text\":\"Your prosthesis has a concealed compartment large enough to contain a tool, small weapon, or some other contraband where it is invisible to scanning. Spend a fate point to have a device where you shouldn’t have it.\",\"skill\":\"deceive\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Autoinjector\",\"text\":\"Your prosthesis contains a system that automatically dispenses a bioengineered steroid that kickstarts your physical healing. Once per session, at the cost of a fate point, you can reduce the severity of a moderate consequence that’s physical in nature to a mild consequence (if your mild consequence slot is free), or erase a mild consequence altogether.\",\"skill\":\"physique\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"A Single Bound\",\"text\":\"Your leg is enormously strong and allows you to make superhuman leaps. Gain +2 to overcome actions made with Athletics related to climbing and leaping.\",\"skill\":\"athletics\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Audio Out\",\"text\":\"Your speech system can output any sort of sound you wish, and loudly. Gain +2 to create advantage actions when making sounds is helpful: a piercing siren, a disconcerting subaural rumble, etc.\",\"skill\":\"lore\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Mimic\",\"text\":\"The speech synthesizer can mimic the voice and inflection of anyone it hears for at least a minute. Gain +2 to Deceive overcome or create advantage actions when you’re trying to impersonate the voice of someone the system has heard.\",\"skill\":\"deceive\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"Etiquette & Protocol\",\"text\":\"The system that translates your inputs into text is sophisticated enough to make wording suggestions and provide simple cultural context. Gain +2 to overcome and create advantage actions with Rapport when you’re persuading strangers to do you a favor or regard you as a friend.\",\"skill\":\"rapport\",\"theme\":\"body\",\"source\":\"accessibility\"},{\"name\":\"All For One\",\"text\":\"Because I take the openings my friends give me, once per conflict I get +2 to my next attack after an ally takes out an enemy.\",\"theme\":\"pirates\",\"source\":\"rocketeers\"},{\"name\":\"Former Gendarme\",\"text\":\"Because I was once a gendarme, I get +1 to create an advantage or overcome when I get help from my former colleagues.\",\"theme\":\"pirates\",\"source\":\"rocketeers\"},{\"name\":\"Genius\",\"text\":\"Because I am the smartest person in the room, I get +2 to overcome puzzles and traps.\",\"theme\":\"pirates\",\"source\":\"rocketeers\"},{\"name\":\"Giant\",\"text\":\"Because I am a giant of a person, I get +2 to overcome actions when I break things.\",\"theme\":\"pirates\",\"source\":\"rocketeers\"},{\"name\":\"Idealistic\",\"text\":\"Because I am idealistic, I gain +2 to defend against intimidation and threats.\",\"theme\":\"pirates\",\"source\":\"rocketeers\"},{\"name\":\"Master of Disguise\",\"text\":\"Because I am a master of disguise with a knack for being in the right place at the right time, once per session I can join a scene already in progress, having posed as a minor character.\",\"theme\":\"pirates\",\"source\":\"rocketeers\"},{\"name\":\"One For All!\",\"text\":\"Because I fight for my friends, when I create an advantage by giving a rallying cry and succeed with style my fellow heroes gain +3 when they invoke the resulting aspect.\",\"theme\":\"pirates\",\"source\":\"rocketeers\"},{\"name\":\"Pub Legend\",\"text\":\"Because I am a legend in bars across the world, I get +2 to create an advantage by gathering information in the pub.\",\"theme\":\"pirates\",\"source\":\"rocketeers\"},{\"name\":\"Racing Sloop\",\"text\":\"Because I have a fast, sleek, racing ship, I gain +2 to overcome actions when I put the pedal to the metal in racing contests.\",\"theme\":\"pirates\",\"source\":\"rocketeers\"},{\"name\":\"Rocket Racer\",\"text\":\"Because I am a master pilot I get +2 to overcome in chases when I fly through narrow or twisting spaces.\",\"theme\":\"pirates\",\"source\":\"rocketeers\"},{\"name\":\"Up, Up, and Away\",\"text\":\"Because I am a high-flying daredevil I get +2 to overcome actions when I perform a swashbuckling maneuver that includes swinging, climbing, or flying.\",\"theme\":\"pirates\",\"source\":\"rocketeers\"},{\"name\":\"Glandular Implant\",\"text\":\"Because you have been implanted with an artificial adrenaline gland, once per session when you are using Athletics to overcome or defend, you may spend a fate point to treat your dice roll as ++++ before or after rolling them.\",\"skill\":\"athletics\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"Tentacles\",\"text\":\"Because you have powerful manipulator tentacles, you gain +2 to Athletics when creating advantages related to grabbing, grasping, or holding on to something.\",\"skill\":\"athletics\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"Mask-Like Countenance\",\"text\":\"Because your facial expressions are particularly neutral or otherwise hard to read, you gain +2 to defend with Deceive versus efforts to discern your true motivations, intentions, or nature using Empathy or Investigate.\",\"skill\":\"deceive\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"Personality Graft\",\"text\":\"Because you can imprint personality patterns upon your brain, you may spend a fate point to imprint the patterns of an individual that you’ve observed, gaining +2 to create advantages and overcome obstacles with Deceive when you are imitating or impersonating that individual.\",\"skill\":\"deceive\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"Projective Telempath\",\"text\":\"Because you have psionic powers, you may attack with Empathy versus Will, sending out waves of emotion after emotion that produce mind-shattering catharsis in the target.\",\"skill\":\"empathy\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"Telempathic Healing\",\"text\":\"Because you have psionic powers, once per session you may reduce the severity of someone’s else’s consequence by one step by succeeding with Empathy against Mediocre (+0) difficulty for a mild consequence, Fair (+2) for moderate, and Great (+4) for severe. If you succeed, you then take a mild consequence. If you fail, you may succeed at a cost by taking a consequence of the severity you healed.\",\"skill\":\"empathy\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"Energy-Staff Feint\",\"text\":\"Because of your peregrinato-warrior training, you gain +2 to create advantages with Fight when using your energy staff to blind, disorient, or otherwise discomfit your opponent.\",\"skill\":\"fight\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"Zero-Gee Brawling\",\"text\":\"Because you have trained as a space marine, you gain +2 to attack with Fight when you are in hand-to-hand combat in microgravity conditions.\",\"skill\":\"fight\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"Encyclopedia Pangalactica\",\"text\":\"Because you have access to the Encyclopedia Pangalactica, you gain +2 to creating advantages with Investigate if the object of your investigation is important enough to have an encyclopedia entry.\",\"skill\":\"investigate\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"Full-Spectrum Signal Analyzer\",\"text\":\"Because you have access to special equipment, you gain +2 to Investigate when overcoming difficulties associated with deciphering or interpreting possible communication signals.\",\"skill\":\"investigate\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"Handheld Scanner\",\"text\":\"Because you have access to special equipment, you gain +2 when creating advantages with Notice during an initial inspection of some area or scene.\",\"skill\":\"notice\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"Radio Sense\",\"text\":\"Because of a mutation that allows you to sense radio waves, you gain +2 to create advantages with Notice related to the electromagnetic radiation being given off by a point source.\",\"skill\":\"notice\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"Heavyworlder\",\"text\":\"Because you are native to a high-gee planet, you gain +2 to Physique to overcome or defend against the effects of high gravity, acceleration, and other g-forces that you may experience.\",\"skill\":\"physique\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"Rapid Regeneration\",\"text\":\"Because of your unique physiology, once per scene you may spend a fate point to immediately clear a mild consequence or reduce the severity of a moderate or severe consequence by one step. You may rename the consequence if appropriate.\",\"skill\":\"physique\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"Bug-Eyed Monster\",\"text\":\"Because you are a freakish alien, you gain +2 to Provoke when creating advantages related to frightening or repulsing normal human beings and others with similar sensibilities.\",\"skill\":\"provoke\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"Psychic Blast\",\"text\":\"Because of your psychic powers, you may use Provoke to attack any intelligent target, even if you are unable to communicate or otherwise interact with them. The target defends with Will.\",\"skill\":\"provoke\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"The Death Sentence in Twelve Systems\",\"text\":\"Because of your notoriety in the demimonde, you gain +2 to Provoke when creating advantages among criminals, outlaws, and other denizens of the underworld.\",\"skill\":\"provoke\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"Imperial Facilitator\",\"text\":\"Because of the special trust the Imperator of the Galaxy has for you, you gain +2 to Rapport when overcoming an Imperial citizen’s reluctance to assist you in your duties.\",\"skill\":\"rapport\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"Pheromonal Mimic\",\"text\":\"Because you can produce tailored pheromonal mixes, you may spend a fate point to gain +2 to Rapport against one target who shares your life-support environment. This bonus lasts until the end of the session. You may spend another fate point to change your target, but changing your target ends the bonus for your previous target.\",\"skill\":\"rapport\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"Galactic Line of Credit\",\"text\":\"Whenever you are compelled because of your financial needs or economic circumstances, you gain an extra fate point.\",\"skill\":\"resources\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"Cash Reserves\",\"text\":\"Once per session, when you are compelled because of your financial needs or economic circumstances, you may reject the compel without paying a fate point.\",\"skill\":\"resources\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"Trader to the Stars\",\"text\":\"After you use Resources to create advantages that represent the acquisition of trade goods or valuable commodities, you may trade any unused free invocations on those advantages for fate points, one to one, but you must do so at a market for those goods. However, at the end of a session, you lose any fate points you have above your refresh. Note that others do not lose any excess accrued fate points, reflecting the volatility of the market.\",\"skill\":\"resources\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"All the Way to the Bank\",\"text\":\"At the end of a session, if you have three or more fate points in excess of your refresh, you may spend three fate points to increase your refresh by one. (GMs, as written this is a pretty powerful effect, so you may wish to slow advancement by setting the threshold for advancing to four, five, six, or even more excess fate points, depending on the circumstances of the campaign.)\",\"skill\":\"resources\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"L-5 Colony Windage\",\"text\":\"Because you are experienced in correcting for the effects of being inside rotating cylindrical habitats and similar places, you can attack with Shoot with no increase in difficulty due to Coriolis force, as described in “Microgravity”.\",\"skill\":\"shoot\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"Camouflage Circuit\",\"text\":\"Because you have a suit with a light-bending fiber-optic lattice, you may spend a fate point to remove yourself from the scene. You may later reintroduce yourself to the scene in any place that you could have reached while you were out of sight, even interrupting another’s action to do so. If you didn’t act during the exchange in which you vanished, you may act immediately. Otherwise, you simply reappear and will act during the next exchange.\",\"skill\":\"stealth\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"Prana Bindu Training\",\"text\":\"Because you have been trained in a graceful and subtle martial art, you may defend with Stealth against Fight attacks as long as you have suffered no stress or consequences in the current conflict.\",\"skill\":\"stealth\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"Alien Mindset\",\"text\":\"Because your alien physiology makes you quite emotionally stable, you gain +2 to defend with Will against efforts to move or persuade you with emotional appeals, particularly those that try to “get your goat” or “get under your skin.”\",\"skill\":\"will\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"Total Recall\",\"text\":\"Because you have a library of data implanted in your skull, you gain +2 to Will when overcoming obstacles involving memory.\",\"skill\":\"will\",\"theme\":\"space\",\"source\":\"space\"},{\"name\":\"No Gravity? No Problem\",\"text\":\"While in zero gravity, you receive +2 to any roll to move between zones or to move extra zones in a single action.\",\"skill\":\"athletics\",\"theme\":\"space\",\"source\":\"sails\"},{\"name\":\"Freefall Wrestling\",\"text\":\"While in zero gravity, you can use Athletics instead of Fight to make unarmed, hand-to-hand attacks against an opponent.\",\"skill\":\"athletics\",\"theme\":\"space\",\"source\":\"sails\"},{\"name\":\"Miracle Worker\",\"text\":\"Once per session, after you succeed on a Crafts roll to begin recovering a ship’s consequence when outside combat, you can spend a fate point to immediately remove the consequence.\",\"skill\":\"craft\",\"theme\":\"war\",\"source\":\"sails\"},{\"name\":\"The Finest Snake Oil\",\"text\":\"You’ve learned enough scientific jargon to convince people that the flasks of colored vinegar you’re selling are elixirs of youth or miracle cure-alls. +2 to Deceive while trying to convince someone that you’ve produced a remarkable feat of alchemy.\",\"skill\":\"deceive\",\"theme\":\"war\",\"source\":\"sails\"},{\"name\":\"Empty Fort Strategy\",\"text\":\"Your knowledge of armies and warfare allows you to construct a convincing illusion on the battlefield. You can use Lore instead of Deceive to create a plausible but untrue situation aspect on a zone. Creating this aspect requires enough time before the enemy arrives to arrange the scene appropriately—creating false tracks, propping up rifles in windows, and so forth.\",\"skill\":\"lore\",\"theme\":\"war\",\"source\":\"sails\"},{\"name\":\"We Have Already Won\",\"text\":\"Before a physical conflict begins, if you have advance knowledge of the area in which the battle will take place, and you have the opportunity to discuss tactics with allies, you can use Notice to create an aspect on a single zone without actually being there. This aspect represents the benefits of planning and scouting, such as Coordinated Ambush or We’ll Hold Them At This Pass. You can use this stunt for crew battles and for conflicts between individual characters.\",\"skill\":\"notice\",\"theme\":\"war\",\"source\":\"sails\"},{\"name\":\"It’s A Trap!\",\"text\":\"+2 to Notice to detect hidden aspects, such as Concealed Trenches or Snipers Watching, on any zone you can see.\",\"skill\":\"notice\",\"theme\":\"war\",\"source\":\"sails\"},{\"name\":\"Iron Grip\",\"text\":\"Your crew is too afraid of you to keep any secrets from you. You can use Provoke instead of Empathy to detect changes in the crew’s mood or to discover any secrets or plots the crew is hiding from you.\",\"skill\":\"provoke\",\"theme\":\"war\",\"source\":\"sails\"},{\"name\":\"Good Show!\",\"text\":\"When you show approval of a job well done, you encourage your allies to achieve greater success. Once per scene, if an ally successfully creates an advantage, you can grant another free invoke on the same aspect if you are close enough to issue encouragement or congratulations. This does not require an action.\",\"skill\":\"rapport\",\"theme\":\"war\",\"source\":\"sails\"},{\"name\":\"Warning Shots\",\"text\":\"A well-timed volley of cannon fire can discourage enemy ships. Once per exchange, you can use Shoot to oppose an enemy ship’s attempt to create a position aspect against any ship.\",\"skill\":\"shoot\",\"theme\":\"war\",\"source\":\"sails\"},{\"name\":\"Master and Commander\",\"text\":\"Once per scene, when your crew or battle unit performs a single action under your command, you can substitute your Will for any skill the crew or unit would have used. This Will roll cannot be improved with teamwork bonuses.\",\"skill\":\"will\",\"theme\":\"war\",\"source\":\"sails\"},{\"name\":\"Stiletto\",\"text\":\"Because I hide a nasty stiletto in my boot-top, I get +2 to attacks with Fight when my opponent have their back to me.\",\"skill\":\"fight\",\"theme\":\"fantasy\",\"source\":\"ashes\"},{\"name\":\"Knight's Shield\",\"text\":\"Because I have my knight's shield, I get +2 to defend with Fight from opponents coming from my left.\",\"skill\":\"fight\",\"theme\":\"fantasy\",\"source\":\"ashes\"},{\"name\":\"Sword of Theseus\",\"text\":\"Because I wield the ancient sword of the hero Theseus, I can use Fight instead of Provoke to create an advantage by intimidating my opponents when they have a clear view of the brandished sword.\",\"skill\":\"fight\",\"theme\":\"fantasy\",\"source\":\"ashes\"},{\"name\":\"Two-Handed Battle Axe\",\"text\":\"Because my trusty two-handed battle axe has a mighty arc, I get a +2 when I Quickly attack from above (such as leaping off a building).\",\"approach\":\"quick\",\"theme\":\"fantasy\",\"source\":\"ashes\"},{\"name\":\"My Father's Helmet\",\"text\":\"Because I have my father's helmet, I get a +2 bonus when I Flashily create an advantage by yelling a short encouragement to my troops on the battlefield.\",\"approach\":\"flashy\",\"theme\":\"fantasy\",\"source\":\"ashes\"},{\"name\":\"Round Buckler\",\"text\":\"Because I have a round buckler, I get a +2 when I Carefully defend when facing only one opponent.\",\"approach\":\"careful\",\"theme\":\"fantasy\",\"source\":\"ashes\"},{\"name\":\"Florentine Style\",\"text\":\"Because I fight with sword and dagger, I get +2 when I successfully make a Fight attack against an opponent in single combat.\",\"skill\":\"fight\",\"theme\":\"fantasy\",\"source\":\"ashes\"},{\"name\":\"Sword and Shield\",\"text\":\"Because I have a sword and shield, I get +2 when I Carefully defend against damage coming from my off-side.\",\"approach\":\"careful\",\"theme\":\"fantasy\",\"source\":\"ashes\"},{\"name\":\"Alchemical Bombs\",\"text\":\"Because I create volatile alchemical concoctions, once per session I can attack every opponent in my zone.\",\"theme\":\"fantasy\",\"source\":\"ashes\"},{\"name\":\"Heavy Shield\",\"text\":\"Because I have a heavy shield on my right arm, I get +2 to Forcefully push an opponent into an adjacent zone.\",\"approach\":\"forceful\",\"theme\":\"fantasy\",\"source\":\"ashes\"},{\"name\":\"Security Specialist\",\"text\":\"You don’t have to be present to provide active opposition to someone trying to overcome security measures you put in place or worked on. (Normally, a character would roll against passive opposition for that.)\",\"skill\":\"burglary\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Ramming Speed!\",\"text\":\"When ramming another vehicle, you ignore two shifts of damage. So if you ram and hit for four shifts, you only take two yourself.\",\"skill\":\"drive\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Heavy Hitter\",\"text\":\"When you succeed with style on a Fight attack and choose to reduce the result by one to gain a boost, you gain a full situation aspect with a free invocation instead.\",\"skill\":\"fight\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Danger Sense\",\"text\":\"You have an almost preternatural capacity for detecting danger. Your Notice skill works unimpeded by conditions like total concealment, darkness, or other sensory impairments in situations where someone or something intends to harm you.\",\"skill\":\"notice\",\"theme\":\"any\",\"source\":\"core\"},{\"name\":\"Smooth Talker\",\"text\":\"Because I am a Smooth Talker, I get a +2 when I Sneakily create advantages when I’m in conversation with someone.\",\"approach\":\"sneaky\",\"theme\":\"any\",\"source\":\"accelerated\"},{\"name\":\"Lover of Puzzles\",\"text\":\"Because I am a Lover of Puzzles, I get a +2 when I Cleverly overcome obstacles when I am presented with a puzzle, riddle, or similar conundrum.\",\"approach\":\"clever\",\"theme\":\"any\",\"source\":\"accelerated\"},{\"name\":\"World-Class Duelist\",\"text\":\"Because I am a World-Class Duelist, I get a +2 when I Flashily attack when engaged in a one-on-one swordfight.\",\"approach\":\"flashy\",\"theme\":\"any\",\"source\":\"accelerated\"},{\"name\":\"Big Kite Shield\",\"text\":\"Because I have a Big Kite Shield, I get a +2 when I Forcefully defend when I use my shield in close combat.\",\"approach\":\"forceful\",\"theme\":\"any\",\"source\":\"accelerated\"},{\"name\":\"Well Connected\",\"text\":\"Because I am Well Connected, once per game session I can find a helpful ally in just the right place.\",\"theme\":\"any\",\"source\":\"accelerated\"},{\"name\":\"Run Circles Around a Leopard\",\"text\":\"Because I can Run Circles Around a Leopard, once per game session I can show up anywhere I want to, provided I could run there, no matter where I started.\",\"theme\":\"any\",\"source\":\"accelerated\"},{\"name\":\"Stance of the Defiant Sun\",\"text\":\"Because I have perfected the Stance of the Defiant Sun, I gain a +2 to Forcefully defend in hand-to-hand combat.\",\"approach\":\"forceful\",\"theme\":\"any\",\"source\":\"accelerated\"},{\"name\":\"Swashbuckling Swordswoman\",\"text\":\"Because I am a Swashbuckling Swordswoman, I gain a +2 to Flashy attacks when crossing blades with a single opponent.\",\"approach\":\"flashy\",\"theme\":\"any\",\"source\":\"accelerated\"},{\"name\":\"Teacher’s Favorite\",\"text\":\"Because I am a Teacher’s Favorite, once per session I may declare that a helpful teacher arrives in the scene.\",\"theme\":\"any\",\"source\":\"accelerated\"},{\"name\":\"Gadgeteer\",\"text\":\"Because I am a Gadgeteer, once per session I may declare that I have an especially useful device that lets me eliminate one situation aspect.\",\"theme\":\"any\",\"source\":\"accelerated\"},{\"name\":\"Rooftop Runner\",\"text\":\"Because I grew up on the rooftops, I get +2 when I use Athletics to overcome heights, gaps and fences.\",\"skill\":\"athletics\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Old Locks\",\"text\":\"Because I have opened hundreds of locks, I get +2 when I use Burglary to overcome a mechanical lock.\",\"skill\":\"burglary\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"I Know a Guy\",\"text\":\"Because people owe me favours, once per game session I can say that someone I know is in this place and will help with one small thing.\",\"skill\":\"contacts\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Hold It Together\",\"text\":\"Because I am used to repairs without spare parts, I get +2 when I use Crafts to overcome a breakdown in a hurry.\",\"skill\":\"craft\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"One of Us\",\"text\":\"Because I play roles well, I get +2 when I use Deceive to create an advantage while disguised.\",\"skill\":\"deceive\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Tight Corner\",\"text\":\"Because I know what my machine can do, I get +2 when I use Drive to defend in a chase.\",\"skill\":\"drive\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"I Hear a Lie\",\"text\":\"Because I notice small signs, I get +2 when I use Empathy to defend against lies.\",\"skill\":\"empathy\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Back to the Wall\",\"text\":\"Because I have been outnumbered often, I get +2 when I use Fight to defend against two or more opponents.\",\"skill\":\"fight\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Fresh Tracks\",\"text\":\"Because I know where to look, I get +2 when I use Investigate to create an advantage where something happened less than an hour ago.\",\"skill\":\"investigate\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"There Is a Legend\",\"text\":\"Because I collect old stories, once per game session I can state a true fact about an old place or thing.\",\"skill\":\"lore\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Light Sleeper\",\"text\":\"Because I am always on guard, I get +2 when I use Notice to defend against an ambush.\",\"skill\":\"notice\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Only a Scratch\",\"text\":\"Because I am hard to break, once per game session I can lower the stress of one physical hit by 2.\",\"skill\":\"physique\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Heavy Look\",\"text\":\"Because my name is known, I get +2 when I use Provoke to create an advantage by scaring someone who has heard of me.\",\"skill\":\"provoke\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Soul of the Party\",\"text\":\"Because I am at home at any table, I get +2 when I use Rapport to create an advantage over food or drink.\",\"skill\":\"rapport\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"For a Rainy Day\",\"text\":\"Because I save money, once per game session I can pay for one thing without rolling Resources.\",\"skill\":\"resources\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Steady Hand\",\"text\":\"Because I take my time, I get +2 when I use Shoot to attack if I did not move in this exchange.\",\"skill\":\"shoot\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Friend of Shadows\",\"text\":\"Because I like the dark, I get +2 when I use Stealth to overcome guards at night or without light.\",\"skill\":\"stealth\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"My Head, My Rules\",\"text\":\"Because I know who I am, I get +2 when I use Will to defend against someone taking over my mind.\",\"skill\":\"will\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Quiet Library\",\"text\":\"Because I know how to search, I get +2 when I use Academics to overcome a question with books or an archive at hand.\",\"skill\":\"academics\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Cold Aim\",\"text\":\"Because I never rush a shot, I get +2 when I carefully attack a target that cannot see me.\",\"approach\":\"careful\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"All Checked\",\"text\":\"Because I always prepare, once per game session I can produce a small useful item I thought to bring.\",\"approach\":\"careful\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Weak Spot\",\"text\":\"Because I study how things work, I get +2 when I cleverly create an advantage against a machine.\",\"approach\":\"clever\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"I Read About This\",\"text\":\"Because I remember what I read, once per game session I can state a useful fact about a place, creature or object.\",\"approach\":\"clever\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"All Eyes on Me\",\"text\":\"Because I love an audience, I get +2 when I flashily create an advantage in front of a crowd.\",\"approach\":\"flashy\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Loud Entrance\",\"text\":\"Because nobody can miss me, once per game session I can appear in a scene even if I was far away.\",\"approach\":\"flashy\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Living Ram\",\"text\":\"Because I am hard to stop, I get +2 when I forcefully overcome doors, walls and other barriers.\",\"approach\":\"forceful\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Still Standing\",\"text\":\"Because one blow does not drop me, once per game session I can take no stress from one physical attack.\",\"approach\":\"forceful\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Fast Feet\",\"text\":\"Because I am always moving, I get +2 when I quickly defend against shooting in the open.\",\"approach\":\"quick\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Me First\",\"text\":\"Because I have fast reactions, once per game session I can act first in a physical conflict.\",\"approach\":\"quick\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"Honest Face\",\"text\":\"Because people trust me easily, I get +2 when I sneakily overcome distrust in a private talk.\",\"approach\":\"sneaky\",\"theme\":\"any\",\"source\":\"own\"},{\"name\":\"I Was Never Here\",\"text\":\"Because I know how to vanish, once per game session I can leave a scene unnoticed if nobody holds me.\",\"approach\":\"sneaky\",\"theme\":\"any\",\"source\":\"own\"}]"), Se = {
	core: "Fate Core",
	accelerated: "Fate Accelerated",
	condensed: "Fate Condensed"
}, Ce = [
	"careful",
	"clever",
	"flashy",
	"forceful",
	"quick",
	"sneaky"
], we = {
	aspect: ye,
	stunt: xe
}, Te = { ru: be }, Y = "academics";
function Ee({ skill: e, approach: t }) {
	return t ? ["accelerated"] : e ? e === Y ? ["condensed"] : ["core", "condensed"] : [
		"core",
		"accelerated",
		"condensed"
	];
}
function X(e, t) {
	let n = Te[t] ?? {};
	return we[e].map((e) => {
		let { name: t, text: r = "", type: i, skill: a, approach: o, theme: s, source: c } = e, l = a === Y;
		return {
			name: n[t]?.[0] ?? t,
			original: t,
			description: n[t]?.[1] ?? r,
			type: i,
			skillId: a && (l ? `custom-${a}` : `sonder@core-skills.${a}`),
			skillName: a && (l ? `rpgtmate@community-library.${a}` : `sonder@core-skills.skills.${a}.name`),
			approach: o,
			oncePerSession: /once per (game )?session/i.test(r),
			rules: Ee(e),
			theme: s,
			book: J[c]?.name
		};
	});
}
var De = [...new Set(Object.values(J).map((e) => e.notice))], Oe = { class: "ideas" }, ke = ["aria-pressed", "onClick"], Ae = { class: "name" }, je = { key: 0 }, Me = { key: 1 }, Ne = { key: 2 }, Pe = { key: 3 }, Fe = {
	key: 1,
	class: "empty"
}, Ie = {
	class: "authors",
	"data-testid": "library-authors"
}, Le = /*@__PURE__*/ v({
	__name: "IdeaList",
	props: /*@__PURE__*/ b({ kind: {} }, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = O(e, "modelValue"), { locale: n, t: r } = q(), i = y("context"), a = C(""), o = C(""), s = d(() => i.value.shared["sonder@core-skills"]?.skills), c = (e) => !!s.value?.has(e);
		function l() {
			let e = t.value._modules, n = "rpgtmate@approaches" in e;
			return n === !!s.value ? "" : n ? "accelerated" : "rpgtmate@condensed" in e ? "condensed" : "core";
		}
		let v = C(e.kind === "stunt" ? l() : ""), b = (e) => e.skillId && t.value.skills?.[e.skillId] || 0, x = d(() => ve(t.value, e.kind)), T = (e) => x.value.has(e.name) || x.value.has(e.original);
		function A(n) {
			if (!T(n)) return G(t.value, e.kind, n, c);
			ge(t.value, e.kind, n) && !window.confirm(`${r(V("ownStunts.form.remove"))}: ${n.name}?`) || _e(t.value, e.kind, n);
		}
		let j = d(() => X(e.kind, n.value).filter((e) => !v.value || e.rules.includes(v.value)).sort((e, t) => b(t) - b(e))), M = d(() => [...new Set(j.value.map((e) => e.theme))]), N = d(() => {
			let e = a.value.trim().toLocaleLowerCase();
			return j.value.filter((t) => (!o.value || t.theme === o.value) && `${t.name} ${t.description}`.toLocaleLowerCase().includes(e));
		});
		return (t, n) => (S(), m(u, null, [
			_(D(se), {
				modelValue: a.value,
				"onUpdate:modelValue": n[0] ||= (e) => a.value = e,
				class: "search",
				placeholder: t.$t(D(V)("search")),
				"data-testid": "library-search"
			}, null, 8, ["modelValue", "placeholder"]),
			e.kind === "stunt" ? (S(), f(D(I), {
				key: 0,
				modelValue: v.value,
				"onUpdate:modelValue": n[1] ||= (e) => v.value = e,
				interface: "popover",
				label: t.$t(D(V)("rules")),
				"data-testid": "library-rules",
				onIonChange: n[2] ||= (e) => o.value = ""
			}, {
				default: k(() => [_(D(L), { value: "" }, {
					default: k(() => [g(E(t.$t(D(V)("allRules"))), 1)]),
					_: 1
				}), (S(!0), m(u, null, w(D(Se), (e, t) => (S(), f(D(L), {
					key: t,
					value: t
				}, {
					default: k(() => [g(E(e), 1)]),
					_: 2
				}, 1032, ["value"]))), 128))]),
				_: 1
			}, 8, ["modelValue", "label"])) : p("", !0),
			_(D(I), {
				modelValue: o.value,
				"onUpdate:modelValue": n[3] ||= (e) => o.value = e,
				interface: "popover",
				label: t.$t(D(V)("setting")),
				"data-testid": "library-theme"
			}, {
				default: k(() => [_(D(L), { value: "" }, {
					default: k(() => [g(E(t.$t(D(V)("all"))), 1)]),
					_: 1
				}), (S(!0), m(u, null, w(M.value, (e) => (S(), f(D(L), {
					key: e,
					value: e
				}, {
					default: k(() => [g(E(t.$t(D(V)(`theme.${e}`))), 1)]),
					_: 2
				}, 1032, ["value"]))), 128))]),
				_: 1
			}, 8, ["modelValue", "label"]),
			h("ul", Oe, [(S(!0), m(u, null, w(N.value, (e) => (S(), m("li", { key: e.original }, [h("button", {
				type: "button",
				class: ee(["idea", { taken: T(e) }]),
				dir: "auto",
				"data-testid": "library-idea",
				"aria-pressed": T(e),
				onClick: (t) => A(e)
			}, [
				h("strong", Ae, E(T(e) ? "✓" : "+") + " " + E(e.name), 1),
				e.skillName ? (S(), m("em", je, E(t.$t(e.skillName)) + E(c(e.skillId) ? ` ${b(e) > 0 ? "+" : ""}${b(e)}` : ""), 1)) : e.approach ? (S(), m("em", Me, E(t.$t(D(V)(`approach.${e.approach}`))), 1)) : e.type ? (S(), m("em", Ne, E(t.$t(D(V)(`type.${e.type}`))), 1)) : p("", !0),
				e.description ? (S(), m("span", Pe, E(e.description), 1)) : p("", !0),
				h("small", null, E(e.book ?? t.$t(D(V)("own"))), 1)
			], 10, ke)]))), 128))]),
			N.value.length ? p("", !0) : (S(), m("p", Fe, E(t.$t(D(V)("nothing"))), 1)),
			h("details", Ie, [
				h("summary", null, E(t.$t(D(V)("authors"))), 1),
				h("p", null, E(t.$t(D(V)("changes"))), 1),
				(S(!0), m(u, null, w(D(De), (e) => (S(), m("p", {
					key: e,
					dir: "ltr",
					lang: "en"
				}, E(e), 1))), 128))
			])
		], 64));
	}
}), Z = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, Q = /*#__PURE__*/ Z(Le, [["__scopeId", "data-v-66f588b0"]]), $ = /* @__PURE__ */ v({
	__name: "Panel",
	props: /*@__PURE__*/ b({
		title: {},
		closeLabel: {}
	}, {
		modelValue: {
			type: Boolean,
			default: !1
		},
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = O(e, "modelValue");
		return (n, r) => (S(), f(D(ae), {
			"is-open": t.value,
			onWillDismiss: r[1] ||= (e) => t.value = !1
		}, {
			default: k(() => [_(D(ne), null, {
				default: k(() => [_(D(ue), null, {
					default: k(() => [
						_(D(M), { slot: "start" }, {
							default: k(() => [_(D(j), {
								"aria-label": e.closeLabel,
								"data-testid": "panel-close",
								onClick: r[0] ||= (e) => t.value = !1
							}, {
								default: k(() => [_(D(P), {
									icon: D(fe),
									"aria-hidden": "true"
								}, null, 8, ["icon"])]),
								_: 1
							}, 8, ["aria-label"])]),
							_: 1
						}),
						_(D(le), null, {
							default: k(() => [g(E(e.title), 1)]),
							_: 1
						}),
						_(D(M), { slot: "end" }, {
							default: k(() => [T(n.$slots, "end")]),
							_: 3
						})
					]),
					_: 3
				})]),
				_: 3
			}), _(D(te), { class: "ion-padding" }, {
				default: k(() => [T(n.$slots, "default")]),
				_: 3
			})]),
			_: 3
		}, 8, ["is-open"]));
	}
}), Re = { class: "kinds" }, ze = /*#__PURE__*/ Z(/* @__PURE__ */ v({
	__name: "Library",
	props: {
		modelValue: { required: !0 },
		modelModifiers: {}
	},
	emits: ["update:modelValue"],
	setup(e) {
		let t = O(e, "modelValue"), n = C("aspect"), r = C(!1);
		function i(e) {
			n.value = e, r.value = !0;
		}
		return (e, a) => (S(), m(u, null, [_(D(c), { title: e.$t(D(V)("name")) }, {
			default: k(() => [h("div", Re, [t.value.aspects ? (S(), f(D(j), {
				key: 0,
				fill: "outline",
				"data-testid": "library-aspects",
				onClick: a[0] ||= (e) => i("aspect")
			}, {
				default: k(() => [_(D(P), {
					slot: "start",
					icon: D(z),
					"aria-hidden": "true"
				}, null, 8, ["icon"]), g(" " + E(e.$t(D(V)("aspect"))), 1)]),
				_: 1
			})) : p("", !0), _(D(j), {
				fill: "outline",
				"data-testid": "library-stunts",
				onClick: a[1] ||= (e) => i("stunt")
			}, {
				default: k(() => [_(D(P), {
					slot: "start",
					icon: D(z),
					"aria-hidden": "true"
				}, null, 8, ["icon"]), g(" " + E(e.$t(D(V)("stunt"))), 1)]),
				_: 1
			})])]),
			_: 1
		}, 8, ["title"]), _($, {
			modelValue: r.value,
			"onUpdate:modelValue": a[3] ||= (e) => r.value = e,
			title: e.$t(D(V)(n.value)),
			"close-label": e.$t(D(V)("close"))
		}, {
			default: k(() => [r.value ? (S(), f(Q, {
				key: 0,
				modelValue: t.value,
				"onUpdate:modelValue": a[2] ||= (e) => t.value = e,
				kind: n.value
			}, null, 8, ["modelValue", "kind"])) : p("", !0)]),
			_: 1
		}, 8, [
			"modelValue",
			"title",
			"close-label"
		])], 64));
	}
}), [["__scopeId", "data-v-fc27702d"]]), Be = /*#__PURE__*/ Z(/* @__PURE__ */ v({
	__name: "StuntForm",
	props: { stunt: {} },
	emits: ["save", "remove"],
	setup(e, { emit: t }) {
		let n = t, { t: r } = q(), i = C(e.stunt ? { ...e.stunt } : {
			id: crypto.randomUUID(),
			name: "",
			approach: "",
			kind: "bonus",
			text: "",
			used: !1
		});
		function a() {
			i.value.text = r(V(`ownStunts.template.${i.value.kind}`), { approach: r(V(`ownStunts.adverb.${i.value.approach || "any"}`)) });
		}
		function o() {
			window.confirm(r(V("ownStunts.confirmRemove"), { value: i.value.name })) && n("remove");
		}
		return (t, r) => (S(), m(u, null, [
			_(D(ie), null, {
				default: k(() => [
					_(D(F), null, {
						default: k(() => [_(D(re), {
							modelValue: i.value.name,
							"onUpdate:modelValue": r[0] ||= (e) => i.value.name = e,
							"data-testid": "stunt-name",
							"label-placement": "stacked",
							label: t.$t(D(V)("ownStunts.form.name"))
						}, null, 8, ["modelValue", "label"])]),
						_: 1
					}),
					_(D(F), null, {
						default: k(() => [_(D(I), {
							modelValue: i.value.approach,
							"onUpdate:modelValue": r[1] ||= (e) => i.value.approach = e,
							"data-testid": "stunt-approach",
							"label-placement": "stacked",
							interface: "popover",
							label: t.$t(D(V)("ownStunts.form.approach"))
						}, {
							default: k(() => [_(D(L), { value: "" }, {
								default: k(() => [g(E(t.$t(D(V)("ownStunts.form.anyApproach"))), 1)]),
								_: 1
							}), (S(!0), m(u, null, w(D(Ce), (e) => (S(), f(D(L), {
								key: e,
								value: e
							}, {
								default: k(() => [g(E(t.$t(D(V)(`approach.${e}`))), 1)]),
								_: 2
							}, 1032, ["value"]))), 128))]),
							_: 1
						}, 8, ["modelValue", "label"])]),
						_: 1
					}),
					_(D(F), null, {
						default: k(() => [_(D(I), {
							modelValue: i.value.kind,
							"onUpdate:modelValue": r[2] ||= (e) => i.value.kind = e,
							"label-placement": "stacked",
							interface: "popover",
							label: t.$t(D(V)("ownStunts.form.kind"))
						}, {
							default: k(() => [(S(!0), m(u, null, w(D(pe), (e) => (S(), f(D(L), {
								key: e,
								value: e
							}, {
								default: k(() => [g(E(t.$t(D(V)(`ownStunts.kind.${e}`))), 1)]),
								_: 2
							}, 1032, ["value"]))), 128))]),
							_: 1
						}, 8, ["modelValue", "label"])]),
						_: 1
					}),
					_(D(F), null, {
						default: k(() => [_(D(ce), {
							modelValue: i.value.text,
							"onUpdate:modelValue": r[3] ||= (e) => i.value.text = e,
							"data-testid": "stunt-text",
							"auto-grow": "",
							rows: 4,
							"label-placement": "stacked",
							label: t.$t(D(V)("ownStunts.form.text"))
						}, null, 8, ["modelValue", "label"])]),
						_: 1
					})
				]),
				_: 1
			}),
			i.value.kind !== "other" && !i.value.text.trim() ? (S(), f(D(j), {
				key: 0,
				fill: "clear",
				expand: "block",
				"data-testid": "stunt-fill",
				onClick: a
			}, {
				default: k(() => [g(E(t.$t(D(V)("ownStunts.form.fill"))), 1)]),
				_: 1
			})) : p("", !0),
			i.value.name.trim() ? p("", !0) : (S(), f(D(oe), {
				key: 1,
				class: "note"
			}, {
				default: k(() => [g(E(t.$t(D(V)("ownStunts.form.nameRequired"))), 1)]),
				_: 1
			})),
			_(D(j), {
				expand: "block",
				"data-testid": "stunt-save",
				disabled: !i.value.name.trim(),
				onClick: r[4] ||= (e) => n("save", {
					...i.value,
					name: i.value.name.trim()
				})
			}, {
				default: k(() => [g(E(t.$t(D(V)(e.stunt ? "ownStunts.form.save" : "ownStunts.form.add"))), 1)]),
				_: 1
			}, 8, ["disabled"]),
			e.stunt ? (S(), f(D(j), {
				key: 2,
				color: "danger",
				fill: "clear",
				expand: "block",
				"data-testid": "stunt-remove",
				onClick: o
			}, {
				default: k(() => [g(E(t.$t(D(V)("ownStunts.form.remove"))), 1)]),
				_: 1
			})) : p("", !0)
		], 64));
	}
}), [["__scopeId", "data-v-ffb5e189"]]), Ve = ["aria-label"], He = ["onClick"], Ue = {
	key: 0,
	class: "empty"
}, We = {
	key: 1,
	class: "count",
	"data-testid": "stunt-count"
}, Ge = { key: 0 }, Ke = /*#__PURE__*/ Z(/* @__PURE__ */ v({
	__name: "Stunts",
	props: {
		modelValue: { required: !0 },
		modelModifiers: {}
	},
	emits: ["update:modelValue"],
	setup(e) {
		let t = O(e, "modelValue"), n = d(() => H(t.value)), r = d(() => he(t.value)), i = d(() => Math.max(0, n.value.length - r.value)), a = C(!1), o = C();
		function s(e) {
			o.value = e, a.value = !0;
		}
		function l(e) {
			a.value = !1, x(() => U(t.value, e));
		}
		function v(e) {
			l(n.value.some((t) => t.id === e.id) ? n.value.map((t) => t.id === e.id ? e : t) : [...n.value, e]);
		}
		function y(e, r) {
			U(t.value, n.value.map((t) => t.id === e.id ? {
				...t,
				used: r
			} : t));
		}
		return (e, d) => (S(), m(u, null, [!t.value.stunts || n.value.length ? (S(), f(D(c), {
			key: 0,
			title: e.$t(D(V)("ownStunts.label"))
		}, {
			header: k(() => [h("button", {
				type: "button",
				class: "plus",
				"data-testid": "add-stunt",
				"aria-label": e.$t(D(V)("ownStunts.addStunt")),
				onClick: d[0] ||= (e) => s()
			}, [_(D(P), {
				icon: D(de),
				"aria-hidden": "true"
			}, null, 8, ["icon"])], 8, Ve)]),
			default: k(() => [
				(S(!0), m(u, null, w(n.value, (t) => (S(), m("div", {
					key: t.id,
					class: "stunt",
					"data-testid": "stunt"
				}, [h("button", {
					type: "button",
					class: "body",
					onClick: (e) => s(t)
				}, [
					h("strong", null, E(t.name), 1),
					h("small", null, E(t.approach ? e.$t(D(V)(`approach.${t.approach}`)) + " · " : "") + E(e.$t(D(V)(`ownStunts.kind.${t.kind}`))), 1),
					h("span", null, E(t.text), 1)
				], 8, He), t.kind === "session" ? (S(), f(D(N), {
					key: 0,
					class: "used",
					"label-placement": "end",
					checked: t.used,
					onIonChange: (e) => y(t, e.detail.checked)
				}, {
					default: k(() => [g(E(e.$t(D(V)(t.used ? "ownStunts.used" : "ownStunts.ready"))), 1)]),
					_: 2
				}, 1032, ["checked", "onIonChange"])) : p("", !0)]))), 128)),
				n.value.length ? (S(), m("p", We, [g(E(e.$t(D(V)("ownStunts.count"), {
					count: n.value.length,
					free: r.value
				})), 1), i.value ? (S(), m(u, { key: 0 }, [g(". " + E(e.$t(D(V)("ownStunts.refresh"), { value: i.value })), 1)], 64)) : p("", !0)])) : (S(), m("p", Ue, E(e.$t(D(V)("ownStunts.empty"))), 1)),
				n.value.some((e) => e.used) ? (S(), f(D(j), {
					key: 2,
					fill: "clear",
					expand: "block",
					"data-testid": "new-session",
					onClick: d[1] ||= (e) => D(U)(t.value, n.value.map((e) => ({
						...e,
						used: !1
					})))
				}, {
					default: k(() => [g(E(e.$t(D(V)("ownStunts.newSession"))), 1)]),
					_: 1
				})) : p("", !0)
			]),
			_: 1
		}, 8, ["title"])) : p("", !0), _($, {
			modelValue: a.value,
			"onUpdate:modelValue": d[4] ||= (e) => a.value = e,
			title: e.$t(D(V)(o.value ? "ownStunts.editStunt" : "ownStunts.addStunt")),
			"close-label": e.$t(D(V)("close"))
		}, {
			default: k(() => [
				o.value ? p("", !0) : (S(), m("h2", Ge, E(e.$t(D(V)("ownStunts.own"))), 1)),
				a.value ? (S(), f(Be, {
					key: 1,
					stunt: o.value,
					onSave: v,
					onRemove: d[2] ||= (e) => l(n.value.filter((e) => e.id !== o.value?.id))
				}, null, 8, ["stunt"])) : p("", !0),
				a.value && !o.value ? (S(), m(u, { key: 2 }, [h("h2", null, E(e.$t(D(V)("stunt"))), 1), _(Q, {
					modelValue: t.value,
					"onUpdate:modelValue": d[3] ||= (e) => t.value = e,
					kind: "stunt"
				}, null, 8, ["modelValue"])], 64)) : p("", !0)
			]),
			_: 1
		}, 8, [
			"modelValue",
			"title",
			"close-label"
		])], 64));
	}
}), [["__scopeId", "data-v-ccd9c6c4"]]), qe = e({
	components: [{
		id: `${B}-stunts`,
		component: Ke,
		order: 410
	}, {
		id: `${B}-section`,
		component: ze,
		order: 450
	}],
	onInstall: (e) => {
		e.shared[B] = {
			ideas: X,
			take: G
		};
	},
	onUninstall: (e, t) => me(t)
});
//#endregion
export { qe as default };

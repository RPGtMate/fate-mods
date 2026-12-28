(function(){try{if(typeof document<`u`){var e=document.createElement(`style`);e.appendChild(document.createTextNode(`.grid[data-v-50aba5f7]{grid-template-columns:repeat(auto-fill,minmax(9.5rem,1fr));gap:.5rem;display:grid}.approach[data-v-50aba5f7]{text-align:start;min-width:0;color:inherit;background:var(--color-background-2,transparent);border:1px solid color-mix(in srgb, currentColor 25%, transparent);border-radius:8px;align-items:center;gap:.6rem;padding:.6rem;display:flex}.value[data-v-50aba5f7]{text-align:center;flex:none;min-width:2.4rem;font-size:1.5rem;font-weight:700}.names[data-v-50aba5f7]{overflow-wrap:anywhere;flex-direction:column;min-width:0;display:flex}.names small[data-v-50aba5f7],.hint[data-v-50aba5f7]{opacity:.7}.names small[data-v-50aba5f7]{font-size:.8rem;line-height:1.3}.hint[data-v-50aba5f7]{text-align:center;margin:.75rem 0 0;font-size:.9rem}.about[data-v-50aba5f7]{font-size:1.05rem}.big[data-v-50aba5f7]{text-align:center;margin:1.5rem 0;font-size:3rem}.big small[data-v-50aba5f7]{font-size:1.4rem;display:block}.steps[data-v-50aba5f7]{grid-template-columns:1fr 1fr;gap:.5rem;display:grid}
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
l.defineCustomElement, l.defineEmits, l.defineExpose, l.defineModel, l.defineOptions, l.defineProps, l.defineSSRCustomElement, l.defineSlots, l.devtools, l.effect, l.effectScope, l.getCurrentInstance, l.getCurrentScope, l.getCurrentWatcher, l.getTransitionRawChildren, l.guardReactiveProps, l.h, l.handleError, l.hasInjectionContext, l.hydrate, l.hydrateOnIdle, l.hydrateOnInteraction, l.hydrateOnMediaQuery, l.hydrateOnVisible, l.initCustomFormatter, l.initDirectivesForSSR, l.inject, l.isMemoSame, l.isProxy, l.isReactive, l.isReadonly, l.isRef, l.isRuntimeOnly, l.isShallow, l.isVNode, l.markRaw, l.mergeDefaults;
var y = l.mergeModels;
l.mergeProps, l.nextTick, l.nodeOps, l.normalizeClass, l.normalizeProps, l.normalizeStyle, l.onActivated, l.onBeforeMount, l.onBeforeUnmount, l.onBeforeUpdate, l.onDeactivated, l.onErrorCaptured, l.onMounted, l.onRenderTracked, l.onRenderTriggered, l.onScopeDispose, l.onServerPrefetch, l.onUnmounted, l.onUpdated, l.onWatcherCleanup;
var b = l.openBlock;
l.patchProp, l.popScopeId, l.provide, l.proxyRefs, l.pushScopeId, l.queuePostFlushCb, l.reactive, l.readonly;
var x = l.ref;
l.registerRuntimeCompiler, l.render;
var S = l.renderList, C = l.renderSlot;
l.resolveComponent, l.resolveDirective, l.resolveDynamicComponent, l.resolveFilter, l.resolveTransitionHooks, l.setBlockTracking, l.setDevtoolsHook, l.setTransitionHooks, l.shallowReactive, l.shallowReadonly, l.shallowRef, l.ssrContextKey, l.ssrUtils, l.stop;
var w = l.toDisplayString;
l.toHandlerKey, l.toHandlers, l.toRaw, l.toRef, l.toRefs, l.toValue, l.transformVNodeArgs, l.triggerRef;
var T = l.unref;
l.useAttrs, l.useCssModule, l.useCssVars, l.useHost, l.useId;
var E = l.useModel;
l.useSSRContext, l.useShadowRoot, l.useSlots, l.useTemplateRef, l.useTransitionState, l.vModelCheckbox, l.vModelDynamic, l.vModelRadio, l.vModelSelect, l.vModelText, l.vShow, l.version, l.warn, l.watch, l.watchEffect, l.watchPostEffect, l.watchSyncEffect, l.withAsyncContext;
var D = l.withCtx;
l.withDefaults, l.withDirectives, l.withKeys, l.withMemo, l.withModifiers, l.withScopeId;
//#endregion
//#region \0fate-sdk-shim:@ionic/vue
var O = globalThis.FateSDK.ionicVue;
O.IonAccordion, O.IonAccordionGroup, O.IonActionSheet, O.IonAlert, O.IonApp, O.IonAvatar, O.IonBackButton, O.IonBackdrop, O.IonBadge, O.IonBreadcrumb, O.IonBreadcrumbs;
var k = O.IonButton, A = O.IonButtons;
O.IonCard, O.IonCardContent, O.IonCardHeader, O.IonCardSubtitle, O.IonCardTitle, O.IonCheckbox, O.IonChip, O.IonCol;
var j = O.IonContent;
O.IonDatetime, O.IonDatetimeButton, O.IonFab, O.IonFabButton, O.IonFabList, O.IonFooter, O.IonGrid;
var M = O.IonHeader, N = O.IonIcon;
O.IonImg, O.IonInfiniteScroll, O.IonInfiniteScrollContent, O.IonInput, O.IonInputOtp, O.IonInputPasswordToggle, O.IonItem, O.IonItemDivider, O.IonItemGroup, O.IonItemOption, O.IonItemOptions, O.IonItemSliding, O.IonLabel, O.IonList, O.IonListHeader, O.IonLoading, O.IonMenu, O.IonMenuButton, O.IonMenuToggle;
var P = O.IonModal;
O.IonNav, O.IonNavLink, O.IonNote, O.IonPage, O.IonPicker, O.IonPickerColumn, O.IonPickerColumnOption, O.IonPickerLegacy, O.IonPopover, O.IonProgressBar, O.IonRadio, O.IonRadioGroup, O.IonRange, O.IonRefresher, O.IonRefresherContent, O.IonReorder, O.IonReorderGroup, O.IonRippleEffect, O.IonRouterOutlet, O.IonRow, O.IonSearchbar, O.IonSegment, O.IonSegmentButton, O.IonSegmentContent, O.IonSegmentView, O.IonSelect, O.IonSelectModal, O.IonSelectOption, O.IonSkeletonText, O.IonSpinner, O.IonSplitPane, O.IonTab, O.IonTabBar, O.IonTabButton, O.IonTabs, O.IonText, O.IonTextarea, O.IonThumbnail;
var F = O.IonTitle;
O.IonToast, O.IonToggle;
var I = O.IonToolbar;
O.IonicSafeString, O.IonicSlides, O.IonicVue, O.actionSheetController, O.alertController, O.createAnimation, O.createGesture, O.getIonPageElement, O.getPlatforms, O.getTimeGivenProgression, O.iosTransitionAnimation, O.isPlatform, O.loadingController, O.mdTransitionAnimation, O.menuController, O.modalController, O.onIonViewDidEnter, O.onIonViewDidLeave, O.onIonViewWillEnter, O.onIonViewWillLeave, O.openURL, O.pickerController, O.popoverController, O.toastController, O.useBackButton, O.useIonRouter, O.useKeyboard;
//#endregion
//#region \0fate-sdk-shim:ionicons/icons
var L = globalThis.FateSDK.ionicons;
L.accessibility, L.accessibilityOutline, L.accessibilitySharp, L.add, L.addCircle, L.addCircleOutline, L.addCircleSharp, L.addOutline, L.addSharp, L.airplane, L.airplaneOutline, L.airplaneSharp, L.alarm, L.alarmOutline, L.alarmSharp, L.albums, L.albumsOutline, L.albumsSharp, L.alert, L.alertCircle, L.alertCircleOutline, L.alertCircleSharp, L.alertOutline, L.alertSharp, L.americanFootball, L.americanFootballOutline, L.americanFootballSharp, L.analytics, L.analyticsOutline, L.analyticsSharp, L.aperture, L.apertureOutline, L.apertureSharp, L.apps, L.appsOutline, L.appsSharp, L.archive, L.archiveOutline, L.archiveSharp, L.arrowBack, L.arrowBackCircle, L.arrowBackCircleOutline, L.arrowBackCircleSharp, L.arrowBackOutline, L.arrowBackSharp, L.arrowDown, L.arrowDownCircle, L.arrowDownCircleOutline, L.arrowDownCircleSharp, L.arrowDownLeftBox, L.arrowDownLeftBoxOutline, L.arrowDownLeftBoxSharp, L.arrowDownOutline, L.arrowDownRightBox, L.arrowDownRightBoxOutline, L.arrowDownRightBoxSharp, L.arrowDownSharp, L.arrowForward, L.arrowForwardCircle, L.arrowForwardCircleOutline, L.arrowForwardCircleSharp, L.arrowForwardOutline, L.arrowForwardSharp, L.arrowRedo, L.arrowRedoCircle, L.arrowRedoCircleOutline, L.arrowRedoCircleSharp, L.arrowRedoOutline, L.arrowRedoSharp, L.arrowUndo, L.arrowUndoCircle, L.arrowUndoCircleOutline, L.arrowUndoCircleSharp, L.arrowUndoOutline, L.arrowUndoSharp, L.arrowUp, L.arrowUpCircle, L.arrowUpCircleOutline, L.arrowUpCircleSharp, L.arrowUpLeftBox, L.arrowUpLeftBoxOutline, L.arrowUpLeftBoxSharp, L.arrowUpOutline, L.arrowUpRightBox, L.arrowUpRightBoxOutline, L.arrowUpRightBoxSharp, L.arrowUpSharp, L.at, L.atCircle, L.atCircleOutline, L.atCircleSharp, L.atOutline, L.atSharp, L.attach, L.attachOutline, L.attachSharp, L.backspace, L.backspaceOutline, L.backspaceSharp, L.bag, L.bagAdd, L.bagAddOutline, L.bagAddSharp, L.bagCheck, L.bagCheckOutline, L.bagCheckSharp, L.bagHandle, L.bagHandleOutline, L.bagHandleSharp, L.bagOutline, L.bagRemove, L.bagRemoveOutline, L.bagRemoveSharp, L.bagSharp, L.balloon, L.balloonOutline, L.balloonSharp, L.ban, L.banOutline, L.banSharp, L.bandage, L.bandageOutline, L.bandageSharp, L.barChart, L.barChartOutline, L.barChartSharp, L.barbell, L.barbellOutline, L.barbellSharp, L.barcode, L.barcodeOutline, L.barcodeSharp, L.baseball, L.baseballOutline, L.baseballSharp, L.basket, L.basketOutline, L.basketSharp, L.basketball, L.basketballOutline, L.basketballSharp, L.batteryCharging, L.batteryChargingOutline, L.batteryChargingSharp, L.batteryDead, L.batteryDeadOutline, L.batteryDeadSharp, L.batteryFull, L.batteryFullOutline, L.batteryFullSharp, L.batteryHalf, L.batteryHalfOutline, L.batteryHalfSharp, L.beaker, L.beakerOutline, L.beakerSharp, L.bed, L.bedOutline, L.bedSharp, L.beer, L.beerOutline, L.beerSharp, L.bicycle, L.bicycleOutline, L.bicycleSharp, L.binoculars, L.binocularsOutline, L.binocularsSharp, L.bluetooth, L.bluetoothOutline, L.bluetoothSharp, L.boat, L.boatOutline, L.boatSharp, L.body, L.bodyOutline, L.bodySharp, L.bonfire, L.bonfireOutline, L.bonfireSharp, L.book, L.bookOutline, L.bookSharp, L.bookmark, L.bookmarkOutline, L.bookmarkSharp, L.bookmarks, L.bookmarksOutline, L.bookmarksSharp, L.bowlingBall, L.bowlingBallOutline, L.bowlingBallSharp, L.briefcase, L.briefcaseOutline, L.briefcaseSharp, L.browsers, L.browsersOutline, L.browsersSharp, L.brush, L.brushOutline, L.brushSharp, L.bug, L.bugOutline, L.bugSharp, L.build, L.buildOutline, L.buildSharp, L.bulb, L.bulbOutline, L.bulbSharp, L.bus, L.busOutline, L.busSharp, L.business, L.businessOutline, L.businessSharp, L.cafe, L.cafeOutline, L.cafeSharp, L.calculator, L.calculatorOutline, L.calculatorSharp, L.calendar, L.calendarClear, L.calendarClearOutline, L.calendarClearSharp, L.calendarNumber, L.calendarNumberOutline, L.calendarNumberSharp, L.calendarOutline, L.calendarSharp, L.call, L.callOutline, L.callSharp, L.camera, L.cameraOutline, L.cameraReverse, L.cameraReverseOutline, L.cameraReverseSharp, L.cameraSharp, L.car, L.carOutline, L.carSharp, L.carSport, L.carSportOutline, L.carSportSharp, L.card, L.cardOutline, L.cardSharp, L.caretBack, L.caretBackCircle, L.caretBackCircleOutline, L.caretBackCircleSharp, L.caretBackOutline, L.caretBackSharp, L.caretDown, L.caretDownCircle, L.caretDownCircleOutline, L.caretDownCircleSharp, L.caretDownOutline, L.caretDownSharp, L.caretForward, L.caretForwardCircle, L.caretForwardCircleOutline, L.caretForwardCircleSharp, L.caretForwardOutline, L.caretForwardSharp, L.caretUp, L.caretUpCircle, L.caretUpCircleOutline, L.caretUpCircleSharp, L.caretUpOutline, L.caretUpSharp, L.cart, L.cartOutline, L.cartSharp, L.cash, L.cashOutline, L.cashSharp, L.cellular, L.cellularOutline, L.cellularSharp, L.chatbox, L.chatboxEllipses, L.chatboxEllipsesOutline, L.chatboxEllipsesSharp, L.chatboxOutline, L.chatboxSharp, L.chatbubble, L.chatbubbleEllipses, L.chatbubbleEllipsesOutline, L.chatbubbleEllipsesSharp, L.chatbubbleOutline, L.chatbubbleSharp, L.chatbubbles, L.chatbubblesOutline, L.chatbubblesSharp, L.checkbox, L.checkboxOutline, L.checkboxSharp, L.checkmark, L.checkmarkCircle, L.checkmarkCircleOutline, L.checkmarkCircleSharp, L.checkmarkDone, L.checkmarkDoneCircle, L.checkmarkDoneCircleOutline, L.checkmarkDoneCircleSharp, L.checkmarkDoneOutline, L.checkmarkDoneSharp, L.checkmarkOutline, L.checkmarkSharp, L.chevronBack, L.chevronBackCircle, L.chevronBackCircleOutline, L.chevronBackCircleSharp, L.chevronBackOutline, L.chevronBackSharp, L.chevronCollapse, L.chevronCollapseOutline, L.chevronCollapseSharp;
var R = L.chevronDown;
L.chevronDownCircle, L.chevronDownCircleOutline, L.chevronDownCircleSharp, L.chevronDownOutline, L.chevronDownSharp, L.chevronExpand, L.chevronExpandOutline, L.chevronExpandSharp, L.chevronForward, L.chevronForwardCircle, L.chevronForwardCircleOutline, L.chevronForwardCircleSharp, L.chevronForwardOutline, L.chevronForwardSharp;
var z = L.chevronUp;
L.chevronUpCircle, L.chevronUpCircleOutline, L.chevronUpCircleSharp, L.chevronUpOutline, L.chevronUpSharp, L.clipboard, L.clipboardOutline, L.clipboardSharp;
var B = L.close;
L.closeCircle, L.closeCircleOutline, L.closeCircleSharp, L.closeOutline, L.closeSharp, L.cloud, L.cloudCircle, L.cloudCircleOutline, L.cloudCircleSharp, L.cloudDone, L.cloudDoneOutline, L.cloudDoneSharp, L.cloudDownload, L.cloudDownloadOutline, L.cloudDownloadSharp, L.cloudOffline, L.cloudOfflineOutline, L.cloudOfflineSharp, L.cloudOutline, L.cloudSharp, L.cloudUpload, L.cloudUploadOutline, L.cloudUploadSharp, L.cloudy, L.cloudyNight, L.cloudyNightOutline, L.cloudyNightSharp, L.cloudyOutline, L.cloudySharp, L.code, L.codeDownload, L.codeDownloadOutline, L.codeDownloadSharp, L.codeOutline, L.codeSharp, L.codeSlash, L.codeSlashOutline, L.codeSlashSharp, L.codeWorking, L.codeWorkingOutline, L.codeWorkingSharp, L.cog, L.cogOutline, L.cogSharp, L.colorFill, L.colorFillOutline, L.colorFillSharp, L.colorFilter, L.colorFilterOutline, L.colorFilterSharp, L.colorPalette, L.colorPaletteOutline, L.colorPaletteSharp, L.colorWand, L.colorWandOutline, L.colorWandSharp, L.compass, L.compassOutline, L.compassSharp, L.construct, L.constructOutline, L.constructSharp, L.contract, L.contractOutline, L.contractSharp, L.contrast, L.contrastOutline, L.contrastSharp, L.copy, L.copyOutline, L.copySharp, L.create, L.createOutline, L.createSharp, L.crop, L.cropOutline, L.cropSharp, L.cube, L.cubeOutline, L.cubeSharp, L.cut, L.cutOutline, L.cutSharp, L.desktop, L.desktopOutline, L.desktopSharp, L.diamond, L.diamondOutline, L.diamondSharp, L.dice, L.diceOutline, L.diceSharp, L.disc, L.discOutline, L.discSharp, L.document, L.documentAttach, L.documentAttachOutline, L.documentAttachSharp, L.documentLock, L.documentLockOutline, L.documentLockSharp, L.documentOutline, L.documentSharp, L.documentText, L.documentTextOutline, L.documentTextSharp, L.documents, L.documentsOutline, L.documentsSharp, L.download, L.downloadOutline, L.downloadSharp, L.duplicate, L.duplicateOutline, L.duplicateSharp, L.ear, L.earOutline, L.earSharp, L.earth, L.earthOutline, L.earthSharp, L.easel, L.easelOutline, L.easelSharp, L.egg, L.eggOutline, L.eggSharp, L.ellipse, L.ellipseOutline, L.ellipseSharp, L.ellipsisHorizontal, L.ellipsisHorizontalCircle, L.ellipsisHorizontalCircleOutline, L.ellipsisHorizontalCircleSharp, L.ellipsisHorizontalOutline, L.ellipsisHorizontalSharp, L.ellipsisVertical, L.ellipsisVerticalCircle, L.ellipsisVerticalCircleOutline, L.ellipsisVerticalCircleSharp, L.ellipsisVerticalOutline, L.ellipsisVerticalSharp, L.enter, L.enterOutline, L.enterSharp, L.exit, L.exitOutline, L.exitSharp, L.expand, L.expandOutline, L.expandSharp, L.extensionPuzzle, L.extensionPuzzleOutline, L.extensionPuzzleSharp, L.eye, L.eyeOff, L.eyeOffOutline, L.eyeOffSharp, L.eyeOutline, L.eyeSharp, L.eyedrop, L.eyedropOutline, L.eyedropSharp, L.fastFood, L.fastFoodOutline, L.fastFoodSharp, L.female, L.femaleOutline, L.femaleSharp, L.fileTray, L.fileTrayFull, L.fileTrayFullOutline, L.fileTrayFullSharp, L.fileTrayOutline, L.fileTraySharp, L.fileTrayStacked, L.fileTrayStackedOutline, L.fileTrayStackedSharp, L.film, L.filmOutline, L.filmSharp, L.filter, L.filterCircle, L.filterCircleOutline, L.filterCircleSharp, L.filterOutline, L.filterSharp, L.fingerPrint, L.fingerPrintOutline, L.fingerPrintSharp, L.fish, L.fishOutline, L.fishSharp, L.fitness, L.fitnessOutline, L.fitnessSharp, L.flag, L.flagOutline, L.flagSharp, L.flame, L.flameOutline, L.flameSharp, L.flash, L.flashOff, L.flashOffOutline, L.flashOffSharp, L.flashOutline, L.flashSharp, L.flashlight, L.flashlightOutline, L.flashlightSharp, L.flask, L.flaskOutline, L.flaskSharp, L.flower, L.flowerOutline, L.flowerSharp, L.folder, L.folderOpen, L.folderOpenOutline, L.folderOpenSharp, L.folderOutline, L.folderSharp, L.football, L.footballOutline, L.footballSharp, L.footsteps, L.footstepsOutline, L.footstepsSharp, L.funnel, L.funnelOutline, L.funnelSharp, L.gameController, L.gameControllerOutline, L.gameControllerSharp, L.gift, L.giftOutline, L.giftSharp, L.gitBranch, L.gitBranchOutline, L.gitBranchSharp, L.gitCommit, L.gitCommitOutline, L.gitCommitSharp, L.gitCompare, L.gitCompareOutline, L.gitCompareSharp, L.gitMerge, L.gitMergeOutline, L.gitMergeSharp, L.gitNetwork, L.gitNetworkOutline, L.gitNetworkSharp, L.gitPullRequest, L.gitPullRequestOutline, L.gitPullRequestSharp, L.glasses, L.glassesOutline, L.glassesSharp, L.globe, L.globeOutline, L.globeSharp, L.golf, L.golfOutline, L.golfSharp, L.grid, L.gridOutline, L.gridSharp, L.hammer, L.hammerOutline, L.hammerSharp, L.handLeft, L.handLeftOutline, L.handLeftSharp, L.handRight, L.handRightOutline, L.handRightSharp, L.happy, L.happyOutline, L.happySharp, L.hardwareChip, L.hardwareChipOutline, L.hardwareChipSharp, L.headset, L.headsetOutline, L.headsetSharp, L.heart, L.heartCircle, L.heartCircleOutline, L.heartCircleSharp, L.heartDislike, L.heartDislikeCircle, L.heartDislikeCircleOutline, L.heartDislikeCircleSharp, L.heartDislikeOutline, L.heartDislikeSharp, L.heartHalf, L.heartHalfOutline, L.heartHalfSharp, L.heartOutline, L.heartSharp, L.help, L.helpBuoy, L.helpBuoyOutline, L.helpBuoySharp, L.helpCircle, L.helpCircleOutline, L.helpCircleSharp, L.helpOutline, L.helpSharp, L.home, L.homeOutline, L.homeSharp, L.hourglass, L.hourglassOutline, L.hourglassSharp, L.iceCream, L.iceCreamOutline, L.iceCreamSharp, L.idCard, L.idCardOutline, L.idCardSharp, L.image, L.imageOutline, L.imageSharp, L.images, L.imagesOutline, L.imagesSharp, L.infinite, L.infiniteOutline, L.infiniteSharp, L.information, L.informationCircle, L.informationCircleOutline, L.informationCircleSharp, L.informationOutline, L.informationSharp, L.invertMode, L.invertModeOutline, L.invertModeSharp, L.journal, L.journalOutline, L.journalSharp, L.key, L.keyOutline, L.keySharp, L.keypad, L.keypadOutline, L.keypadSharp, L.language, L.languageOutline, L.languageSharp, L.laptop, L.laptopOutline, L.laptopSharp, L.layers, L.layersOutline, L.layersSharp, L.leaf, L.leafOutline, L.leafSharp, L.library, L.libraryOutline, L.librarySharp, L.link, L.linkOutline, L.linkSharp, L.list, L.listCircle, L.listCircleOutline, L.listCircleSharp, L.listOutline, L.listSharp, L.locate, L.locateOutline, L.locateSharp, L.location, L.locationOutline, L.locationSharp, L.lockClosed, L.lockClosedOutline, L.lockClosedSharp, L.lockOpen, L.lockOpenOutline, L.lockOpenSharp, L.logIn, L.logInOutline, L.logInSharp, L.logOut, L.logOutOutline, L.logOutSharp, L.logoAlipay, L.logoAmazon, L.logoAmplify, L.logoAndroid, L.logoAngular, L.logoAppflow, L.logoApple, L.logoAppleAppstore, L.logoAppleAr, L.logoBehance, L.logoBitbucket, L.logoBitcoin, L.logoBuffer, L.logoCapacitor, L.logoChrome, L.logoClosedCaptioning, L.logoCodepen, L.logoCss3, L.logoDesignernews, L.logoDeviantart, L.logoDiscord, L.logoDocker, L.logoDribbble, L.logoDropbox, L.logoEdge, L.logoElectron, L.logoEuro, L.logoFacebook, L.logoFigma, L.logoFirebase, L.logoFirefox, L.logoFlickr, L.logoFoursquare, L.logoGithub, L.logoGitlab, L.logoGoogle, L.logoGooglePlaystore, L.logoHackernews, L.logoHtml5, L.logoInstagram, L.logoIonic, L.logoIonitron, L.logoJavascript, L.logoLaravel, L.logoLinkedin, L.logoMarkdown, L.logoMastodon, L.logoMedium, L.logoMicrosoft, L.logoNoSmoking, L.logoNodejs, L.logoNpm, L.logoOctocat, L.logoPaypal, L.logoPinterest, L.logoPlaystation, L.logoPwa, L.logoPython, L.logoReact, L.logoReddit, L.logoRss, L.logoSass, L.logoSkype, L.logoSlack, L.logoSnapchat, L.logoSoundcloud, L.logoStackoverflow, L.logoSteam, L.logoStencil, L.logoTableau, L.logoThreads, L.logoTiktok, L.logoTrapeze, L.logoTumblr, L.logoTux, L.logoTwitch, L.logoTwitter, L.logoUsd, L.logoVenmo, L.logoVercel, L.logoVimeo, L.logoVk, L.logoVue, L.logoWebComponent, L.logoWechat, L.logoWhatsapp, L.logoWindows, L.logoWordpress, L.logoX, L.logoXbox, L.logoXing, L.logoYahoo, L.logoYen, L.logoYoutube, L.magnet, L.magnetOutline, L.magnetSharp, L.mail, L.mailOpen, L.mailOpenOutline, L.mailOpenSharp, L.mailOutline, L.mailSharp, L.mailUnread, L.mailUnreadOutline, L.mailUnreadSharp, L.male, L.maleFemale, L.maleFemaleOutline, L.maleFemaleSharp, L.maleOutline, L.maleSharp, L.man, L.manOutline, L.manSharp, L.map, L.mapOutline, L.mapSharp, L.medal, L.medalOutline, L.medalSharp, L.medical, L.medicalOutline, L.medicalSharp, L.medkit, L.medkitOutline, L.medkitSharp, L.megaphone, L.megaphoneOutline, L.megaphoneSharp, L.menu, L.menuOutline, L.menuSharp, L.mic, L.micCircle, L.micCircleOutline, L.micCircleSharp, L.micOff, L.micOffCircle, L.micOffCircleOutline, L.micOffCircleSharp, L.micOffOutline, L.micOffSharp, L.micOutline, L.micSharp, L.moon, L.moonOutline, L.moonSharp, L.move, L.moveOutline, L.moveSharp, L.musicalNote, L.musicalNoteOutline, L.musicalNoteSharp, L.musicalNotes, L.musicalNotesOutline, L.musicalNotesSharp, L.navigate, L.navigateCircle, L.navigateCircleOutline, L.navigateCircleSharp, L.navigateOutline, L.navigateSharp, L.newspaper, L.newspaperOutline, L.newspaperSharp, L.notifications, L.notificationsCircle, L.notificationsCircleOutline, L.notificationsCircleSharp, L.notificationsOff, L.notificationsOffCircle, L.notificationsOffCircleOutline, L.notificationsOffCircleSharp, L.notificationsOffOutline, L.notificationsOffSharp, L.notificationsOutline, L.notificationsSharp, L.nuclear, L.nuclearOutline, L.nuclearSharp, L.nutrition, L.nutritionOutline, L.nutritionSharp, L.open, L.openOutline, L.openSharp, L.options, L.optionsOutline, L.optionsSharp, L.paperPlane, L.paperPlaneOutline, L.paperPlaneSharp, L.partlySunny, L.partlySunnyOutline, L.partlySunnySharp, L.pause, L.pauseCircle, L.pauseCircleOutline, L.pauseCircleSharp, L.pauseOutline, L.pauseSharp, L.paw, L.pawOutline, L.pawSharp, L.pencil, L.pencilOutline, L.pencilSharp, L.people, L.peopleCircle, L.peopleCircleOutline, L.peopleCircleSharp, L.peopleOutline, L.peopleSharp, L.person, L.personAdd, L.personAddOutline, L.personAddSharp, L.personCircle, L.personCircleOutline, L.personCircleSharp, L.personOutline, L.personRemove, L.personRemoveOutline, L.personRemoveSharp, L.personSharp, L.phoneLandscape, L.phoneLandscapeOutline, L.phoneLandscapeSharp, L.phonePortrait, L.phonePortraitOutline, L.phonePortraitSharp, L.pieChart, L.pieChartOutline, L.pieChartSharp, L.pin, L.pinOutline, L.pinSharp, L.pint, L.pintOutline, L.pintSharp, L.pizza, L.pizzaOutline, L.pizzaSharp, L.planet, L.planetOutline, L.planetSharp, L.play, L.playBack, L.playBackCircle, L.playBackCircleOutline, L.playBackCircleSharp, L.playBackOutline, L.playBackSharp, L.playCircle, L.playCircleOutline, L.playCircleSharp, L.playForward, L.playForwardCircle, L.playForwardCircleOutline, L.playForwardCircleSharp, L.playForwardOutline, L.playForwardSharp, L.playOutline, L.playSharp, L.playSkipBack, L.playSkipBackCircle, L.playSkipBackCircleOutline, L.playSkipBackCircleSharp, L.playSkipBackOutline, L.playSkipBackSharp, L.playSkipForward, L.playSkipForwardCircle, L.playSkipForwardCircleOutline, L.playSkipForwardCircleSharp, L.playSkipForwardOutline, L.playSkipForwardSharp, L.podium, L.podiumOutline, L.podiumSharp, L.power, L.powerOutline, L.powerSharp, L.pricetag, L.pricetagOutline, L.pricetagSharp, L.pricetags, L.pricetagsOutline, L.pricetagsSharp, L.print, L.printOutline, L.printSharp, L.prism, L.prismOutline, L.prismSharp, L.pulse, L.pulseOutline, L.pulseSharp, L.push, L.pushOutline, L.pushSharp, L.qrCode, L.qrCodeOutline, L.qrCodeSharp, L.radio, L.radioButtonOff, L.radioButtonOffOutline, L.radioButtonOffSharp, L.radioButtonOn, L.radioButtonOnOutline, L.radioButtonOnSharp, L.radioOutline, L.radioSharp, L.rainy, L.rainyOutline, L.rainySharp, L.reader, L.readerOutline, L.readerSharp, L.receipt, L.receiptOutline, L.receiptSharp, L.recording, L.recordingOutline, L.recordingSharp, L.refresh, L.refreshCircle, L.refreshCircleOutline, L.refreshCircleSharp, L.refreshOutline, L.refreshSharp, L.reload, L.reloadCircle, L.reloadCircleOutline, L.reloadCircleSharp, L.reloadOutline, L.reloadSharp, L.remove, L.removeCircle, L.removeCircleOutline, L.removeCircleSharp, L.removeOutline, L.removeSharp, L.reorderFour, L.reorderFourOutline, L.reorderFourSharp, L.reorderThree, L.reorderThreeOutline, L.reorderThreeSharp, L.reorderTwo, L.reorderTwoOutline, L.reorderTwoSharp, L.repeat, L.repeatOutline, L.repeatSharp, L.resize, L.resizeOutline, L.resizeSharp, L.restaurant, L.restaurantOutline, L.restaurantSharp, L.returnDownBack, L.returnDownBackOutline, L.returnDownBackSharp, L.returnDownForward, L.returnDownForwardOutline, L.returnDownForwardSharp, L.returnUpBack, L.returnUpBackOutline, L.returnUpBackSharp, L.returnUpForward, L.returnUpForwardOutline, L.returnUpForwardSharp, L.ribbon, L.ribbonOutline, L.ribbonSharp, L.rocket, L.rocketOutline, L.rocketSharp, L.rose, L.roseOutline, L.roseSharp, L.sad, L.sadOutline, L.sadSharp, L.save, L.saveOutline, L.saveSharp, L.scale, L.scaleOutline, L.scaleSharp, L.scan, L.scanCircle, L.scanCircleOutline, L.scanCircleSharp, L.scanOutline, L.scanSharp, L.school, L.schoolOutline, L.schoolSharp, L.search, L.searchCircle, L.searchCircleOutline, L.searchCircleSharp, L.searchOutline, L.searchSharp, L.send, L.sendOutline, L.sendSharp, L.server, L.serverOutline, L.serverSharp, L.settings, L.settingsOutline, L.settingsSharp, L.shapes, L.shapesOutline, L.shapesSharp, L.share, L.shareOutline, L.shareSharp, L.shareSocial, L.shareSocialOutline, L.shareSocialSharp, L.shield, L.shieldCheckmark, L.shieldCheckmarkOutline, L.shieldCheckmarkSharp, L.shieldHalf, L.shieldHalfOutline, L.shieldHalfSharp, L.shieldOutline, L.shieldSharp, L.shirt, L.shirtOutline, L.shirtSharp, L.shuffle, L.shuffleOutline, L.shuffleSharp, L.skull, L.skullOutline, L.skullSharp, L.snow, L.snowOutline, L.snowSharp, L.sparkles, L.sparklesOutline, L.sparklesSharp, L.speedometer, L.speedometerOutline, L.speedometerSharp, L.square, L.squareOutline, L.squareSharp, L.star, L.starHalf, L.starHalfOutline, L.starHalfSharp, L.starOutline, L.starSharp, L.statsChart, L.statsChartOutline, L.statsChartSharp, L.stop, L.stopCircle, L.stopCircleOutline, L.stopCircleSharp, L.stopOutline, L.stopSharp, L.stopwatch, L.stopwatchOutline, L.stopwatchSharp, L.storefront, L.storefrontOutline, L.storefrontSharp, L.subway, L.subwayOutline, L.subwaySharp, L.sunny, L.sunnyOutline, L.sunnySharp, L.swapHorizontal, L.swapHorizontalOutline, L.swapHorizontalSharp, L.swapVertical, L.swapVerticalOutline, L.swapVerticalSharp, L.sync, L.syncCircle, L.syncCircleOutline, L.syncCircleSharp, L.syncOutline, L.syncSharp, L.tabletLandscape, L.tabletLandscapeOutline, L.tabletLandscapeSharp, L.tabletPortrait, L.tabletPortraitOutline, L.tabletPortraitSharp, L.telescope, L.telescopeOutline, L.telescopeSharp, L.tennisball, L.tennisballOutline, L.tennisballSharp, L.terminal, L.terminalOutline, L.terminalSharp, L.text, L.textOutline, L.textSharp, L.thermometer, L.thermometerOutline, L.thermometerSharp, L.thumbsDown, L.thumbsDownOutline, L.thumbsDownSharp, L.thumbsUp, L.thumbsUpOutline, L.thumbsUpSharp, L.thunderstorm, L.thunderstormOutline, L.thunderstormSharp, L.ticket, L.ticketOutline, L.ticketSharp, L.time, L.timeOutline, L.timeSharp, L.timer, L.timerOutline, L.timerSharp, L.today, L.todayOutline, L.todaySharp, L.toggle, L.toggleOutline, L.toggleSharp, L.trailSign, L.trailSignOutline, L.trailSignSharp, L.train, L.trainOutline, L.trainSharp, L.transgender, L.transgenderOutline, L.transgenderSharp, L.trash, L.trashBin, L.trashBinOutline, L.trashBinSharp, L.trashOutline, L.trashSharp, L.trendingDown, L.trendingDownOutline, L.trendingDownSharp, L.trendingUp, L.trendingUpOutline, L.trendingUpSharp, L.triangle, L.triangleOutline, L.triangleSharp, L.trophy, L.trophyOutline, L.trophySharp, L.tv, L.tvOutline, L.tvSharp, L.umbrella, L.umbrellaOutline, L.umbrellaSharp, L.unlink, L.unlinkOutline, L.unlinkSharp, L.videocam, L.videocamOff, L.videocamOffOutline, L.videocamOffSharp, L.videocamOutline, L.videocamSharp, L.volumeHigh, L.volumeHighOutline, L.volumeHighSharp, L.volumeLow, L.volumeLowOutline, L.volumeLowSharp, L.volumeMedium, L.volumeMediumOutline, L.volumeMediumSharp, L.volumeMute, L.volumeMuteOutline, L.volumeMuteSharp, L.volumeOff, L.volumeOffOutline, L.volumeOffSharp, L.walk, L.walkOutline, L.walkSharp, L.wallet, L.walletOutline, L.walletSharp, L.warning, L.warningOutline, L.warningSharp, L.watch, L.watchOutline, L.watchSharp, L.water, L.waterOutline, L.waterSharp, L.wifi, L.wifiOutline, L.wifiSharp, L.wine, L.wineOutline, L.wineSharp, L.woman, L.womanOutline, L.womanSharp;
//#endregion
//#region src/data.ts
var V = {
	appVersion: ">=2.0.0",
	author: {
		github: "RPGtMate",
		name: "RPGtMate"
	},
	capabilities: ["sheetComponents"],
	config: {
		groups: [],
		options: [{
			default: 8,
			id: "max-level",
			limits: {
				min: 3,
				max: 10,
				step: 1
			},
			name: "t.config.max-level.name",
			tooltip: "t.config.max-level.tooltip",
			type: "number"
		}]
	},
	description: {
		full: "t.description.full",
		short: "t.description.short"
	},
	entry: "bundle.mjs",
	id: "rpgtmate@approaches",
	languages: ["en", "ru"],
	loadPriority: 100,
	name: "t.name",
	sdk: "^3.0.0",
	tags: ["character-sheet", "fate-accelerated"],
	version: "1.0.0"
}.id, H = (e) => `${V}.${e}`, U = [
	"careful",
	"clever",
	"flashy",
	"forceful",
	"quick",
	"sneaky"
];
function W(e) {
	let t = r(e, V, "levels") ?? {};
	return Object.fromEntries(U.map((e) => [e, Number(t[e] ?? 0)]));
}
var G = (e, t) => i(e, V, "levels", t), K = (e) => a(e, V);
function q(e) {
	let t = Number(e._modules[V]?.config?.["max-level"] ?? 8);
	return Number.isFinite(t) ? t : 8;
}
//#endregion
//#region src/components/Panel.vue
var J = /* @__PURE__ */ v({
	__name: "Panel",
	props: /*@__PURE__*/ y({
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
		let t = E(e, "modelValue");
		return (n, r) => (b(), f(T(P), {
			"is-open": t.value,
			onWillDismiss: r[1] ||= (e) => t.value = !1
		}, {
			default: D(() => [_(T(M), null, {
				default: D(() => [_(T(I), null, {
					default: D(() => [
						_(T(A), { slot: "start" }, {
							default: D(() => [_(T(k), {
								"aria-label": e.closeLabel,
								"data-testid": "panel-close",
								onClick: r[0] ||= (e) => t.value = !1
							}, {
								default: D(() => [_(T(N), {
									icon: T(B),
									"aria-hidden": "true"
								}, null, 8, ["icon"])]),
								_: 1
							}, 8, ["aria-label"])]),
							_: 1
						}),
						_(T(F), null, {
							default: D(() => [g(w(e.title), 1)]),
							_: 1
						}),
						_(T(A), { slot: "end" }, {
							default: D(() => [C(n.$slots, "end")]),
							_: 3
						})
					]),
					_: 3
				})]),
				_: 3
			}), _(T(j), { class: "ion-padding" }, {
				default: D(() => [C(n.$slots, "default")]),
				_: 3
			})]),
			_: 3
		}, 8, ["is-open"]));
	}
}), Y = { class: "grid" }, X = ["data-testid", "onClick"], Z = { class: "value" }, Q = { class: "names" }, $ = {
	key: 0,
	class: "hint"
}, ee = { class: "about" }, te = {
	class: "big",
	"data-testid": "approach-level"
}, ne = { class: "steps" }, re = { class: "hint" }, ie = /*#__PURE__*/ ((e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
})(/* @__PURE__ */ v({
	__name: "Approaches",
	props: {
		modelValue: { required: !0 },
		modelModifiers: {}
	},
	emits: ["update:modelValue"],
	setup(e) {
		let t = E(e, "modelValue"), n = d(() => W(t.value)), r = d(() => q(t.value)), i = d(() => U.every((e) => n.value[e] === 0)), a = x("careful"), o = x(!1);
		function s(e) {
			a.value = e, o.value = !0;
		}
		function l(e) {
			let i = Math.max(0, Math.min(r.value, n.value[a.value] + e));
			G(t.value, {
				...n.value,
				[a.value]: i
			});
		}
		return (e, t) => (b(), m(u, null, [_(T(c), { title: e.$t(T(H)("label")) }, {
			default: D(() => [h("div", Y, [(b(!0), m(u, null, S(T(U), (t) => (b(), m("button", {
				key: t,
				type: "button",
				class: "approach",
				"data-testid": `approach-${t}`,
				onClick: (e) => s(t)
			}, [h("span", Z, w(n.value[t] > 0 ? "+" : "") + w(n.value[t]), 1), h("span", Q, [h("strong", null, w(e.$t(T(H)(`approach.${t}.name`))), 1), h("small", null, w(e.$t(T(H)(`ladder.${n.value[t]}`))), 1)])], 8, X))), 128))]), i.value ? (b(), m("p", $, w(e.$t(T(H)("start"))), 1)) : p("", !0)]),
			_: 1
		}, 8, ["title"]), _(J, {
			modelValue: o.value,
			"onUpdate:modelValue": t[2] ||= (e) => o.value = e,
			title: e.$t(T(H)(`approach.${a.value}.name`)),
			"close-label": e.$t(T(H)("close"))
		}, {
			default: D(() => [
				h("p", ee, w(e.$t(T(H)(`approach.${a.value}.text`))), 1),
				h("p", te, [g(w(n.value[a.value] > 0 ? "+" : "") + w(n.value[a.value]) + " ", 1), h("small", null, w(e.$t(T(H)(`ladder.${n.value[a.value]}`))), 1)]),
				h("div", ne, [_(T(k), {
					fill: "outline",
					"data-testid": "approach-down",
					disabled: n.value[a.value] <= 0,
					"aria-label": e.$t(T(H)("down")),
					onClick: t[0] ||= (e) => l(-1)
				}, {
					default: D(() => [_(T(N), {
						icon: T(R),
						"aria-hidden": "true"
					}, null, 8, ["icon"])]),
					_: 1
				}, 8, ["disabled", "aria-label"]), _(T(k), {
					fill: "outline",
					"data-testid": "approach-up",
					disabled: n.value[a.value] >= r.value,
					"aria-label": e.$t(T(H)("up")),
					onClick: t[1] ||= (e) => l(1)
				}, {
					default: D(() => [_(T(N), {
						icon: T(z),
						"aria-hidden": "true"
					}, null, 8, ["icon"])]),
					_: 1
				}, 8, ["disabled", "aria-label"])]),
				h("p", re, w(e.$t(T(H)("start"))), 1)
			]),
			_: 1
		}, 8, [
			"modelValue",
			"title",
			"close-label"
		])], 64));
	}
}), [["__scopeId", "data-v-50aba5f7"]]), ae = e({
	components: [{
		id: `${V}-approaches`,
		component: ie,
		order: 310
	}],
	onInstall: (e, t) => G(t, W(t)),
	onUninstall: (e, t) => K(t)
});
//#endregion
export { ae as default };

var e={MEDIA_PLAY_REQUEST:`mediaplayrequest`,MEDIA_PAUSE_REQUEST:`mediapauserequest`,MEDIA_MUTE_REQUEST:`mediamuterequest`,MEDIA_UNMUTE_REQUEST:`mediaunmuterequest`,MEDIA_LOOP_REQUEST:`medialooprequest`,MEDIA_VOLUME_REQUEST:`mediavolumerequest`,MEDIA_SEEK_REQUEST:`mediaseekrequest`,MEDIA_AIRPLAY_REQUEST:`mediaairplayrequest`,MEDIA_ENTER_FULLSCREEN_REQUEST:`mediaenterfullscreenrequest`,MEDIA_EXIT_FULLSCREEN_REQUEST:`mediaexitfullscreenrequest`,MEDIA_PREVIEW_REQUEST:`mediapreviewrequest`,MEDIA_ENTER_PIP_REQUEST:`mediaenterpiprequest`,MEDIA_EXIT_PIP_REQUEST:`mediaexitpiprequest`,MEDIA_ENTER_CAST_REQUEST:`mediaentercastrequest`,MEDIA_EXIT_CAST_REQUEST:`mediaexitcastrequest`,MEDIA_SHOW_TEXT_TRACKS_REQUEST:`mediashowtexttracksrequest`,MEDIA_HIDE_TEXT_TRACKS_REQUEST:`mediahidetexttracksrequest`,MEDIA_SHOW_SUBTITLES_REQUEST:`mediashowsubtitlesrequest`,MEDIA_DISABLE_SUBTITLES_REQUEST:`mediadisablesubtitlesrequest`,MEDIA_TOGGLE_SUBTITLES_REQUEST:`mediatogglesubtitlesrequest`,MEDIA_PLAYBACK_RATE_REQUEST:`mediaplaybackraterequest`,MEDIA_RENDITION_REQUEST:`mediarenditionrequest`,MEDIA_AUDIO_TRACK_REQUEST:`mediaaudiotrackrequest`,MEDIA_SEEK_TO_LIVE_REQUEST:`mediaseektoliverequest`,REGISTER_MEDIA_STATE_RECEIVER:`registermediastatereceiver`,UNREGISTER_MEDIA_STATE_RECEIVER:`unregistermediastatereceiver`},t={MEDIA_CHROME_ATTRIBUTES:`mediachromeattributes`,MEDIA_CONTROLLER:`mediacontroller`},n={MEDIA_AIRPLAY_UNAVAILABLE:`mediaAirplayUnavailable`,MEDIA_AUDIO_TRACK_ENABLED:`mediaAudioTrackEnabled`,MEDIA_AUDIO_TRACK_LIST:`mediaAudioTrackList`,MEDIA_AUDIO_TRACK_UNAVAILABLE:`mediaAudioTrackUnavailable`,MEDIA_BUFFERED:`mediaBuffered`,MEDIA_CAST_UNAVAILABLE:`mediaCastUnavailable`,MEDIA_CHAPTERS_CUES:`mediaChaptersCues`,MEDIA_CURRENT_TIME:`mediaCurrentTime`,MEDIA_DURATION:`mediaDuration`,MEDIA_ENDED:`mediaEnded`,MEDIA_ERROR:`mediaError`,MEDIA_ERROR_CODE:`mediaErrorCode`,MEDIA_ERROR_MESSAGE:`mediaErrorMessage`,MEDIA_FULLSCREEN_UNAVAILABLE:`mediaFullscreenUnavailable`,MEDIA_HAS_PLAYED:`mediaHasPlayed`,MEDIA_HAS_SEEKED:`mediaHasSeeked`,MEDIA_HEIGHT:`mediaHeight`,MEDIA_IS_AIRPLAYING:`mediaIsAirplaying`,MEDIA_IS_CASTING:`mediaIsCasting`,MEDIA_IS_FULLSCREEN:`mediaIsFullscreen`,MEDIA_IS_PIP:`mediaIsPip`,MEDIA_LOADING:`mediaLoading`,MEDIA_MUTED:`mediaMuted`,MEDIA_LOOP:`mediaLoop`,MEDIA_PAUSED:`mediaPaused`,MEDIA_PIP_UNAVAILABLE:`mediaPipUnavailable`,MEDIA_PLAYBACK_RATE:`mediaPlaybackRate`,MEDIA_PREVIEW_CHAPTER:`mediaPreviewChapter`,MEDIA_PREVIEW_COORDS:`mediaPreviewCoords`,MEDIA_PREVIEW_IMAGE:`mediaPreviewImage`,MEDIA_PREVIEW_TIME:`mediaPreviewTime`,MEDIA_RENDITION_LIST:`mediaRenditionList`,MEDIA_RENDITION_SELECTED:`mediaRenditionSelected`,MEDIA_RENDITION_UNAVAILABLE:`mediaRenditionUnavailable`,MEDIA_SEEKABLE:`mediaSeekable`,MEDIA_STREAM_TYPE:`mediaStreamType`,MEDIA_SUBTITLES_LIST:`mediaSubtitlesList`,MEDIA_SUBTITLES_SHOWING:`mediaSubtitlesShowing`,MEDIA_TARGET_LIVE_WINDOW:`mediaTargetLiveWindow`,MEDIA_TIME_IS_LIVE:`mediaTimeIsLive`,MEDIA_VOLUME:`mediaVolume`,MEDIA_VOLUME_LEVEL:`mediaVolumeLevel`,MEDIA_VOLUME_UNAVAILABLE:`mediaVolumeUnavailable`,MEDIA_LANG:`mediaLang`,MEDIA_WIDTH:`mediaWidth`},r=Object.entries(n),i=r.reduce((e,[t,n])=>(e[t]=n.toLowerCase(),e),{}),a=r.reduce((e,[t,n])=>(e[t]=n.toLowerCase(),e),{USER_INACTIVE_CHANGE:`userinactivechange`,BREAKPOINTS_CHANGE:`breakpointchange`,BREAKPOINTS_COMPUTED:`breakpointscomputed`});Object.entries(a).reduce((e,[t,n])=>{let r=i[t];return r&&(e[n]=r),e},{userinactivechange:`userinactive`});var o=Object.entries(i).reduce((e,[t,n])=>{let r=a[t];return r&&(e[n]=r),e},{userinactive:`userinactivechange`}),s={SUBTITLES:`subtitles`,CAPTIONS:`captions`,DESCRIPTIONS:`descriptions`,CHAPTERS:`chapters`,METADATA:`metadata`},c={DISABLED:`disabled`,HIDDEN:`hidden`,SHOWING:`showing`},l={MOUSE:`mouse`,PEN:`pen`,TOUCH:`touch`},u={UNAVAILABLE:`unavailable`,UNSUPPORTED:`unsupported`},d={LIVE:`live`,ON_DEMAND:`on-demand`,UNKNOWN:`unknown`},f={INLINE:`inline`,FULLSCREEN:`fullscreen`,PICTURE_IN_PICTURE:`picture-in-picture`};function p(e){let t={};for(let n of e)t[n.name]=n.value;return t}function m(e){return h(e)??_(e,`media-controller`)}function h(e){let{MEDIA_CONTROLLER:n}=t,r=e.getAttribute(n);if(r)return te(e)?.getElementById(r)}var g=(e,t)=>!e||!t?!1:e?.contains(t)?!0:g(e,t.getRootNode().host),_=(e,t)=>e?e.closest(t)||_(e.getRootNode().host,t):null;function ee(e=document){let t=e?.activeElement;return t?ee(t.shadowRoot)??t:null}function te(e){let t=(e?.getRootNode)?.call(e);return t instanceof ShadowRoot||t instanceof Document?t:null}function ne(e,{depth:t=3,checkOpacity:n=!0,checkVisibilityCSS:r=!0}={}){if(e.checkVisibility)return e.checkVisibility({checkOpacity:n,checkVisibilityCSS:r});let i=e;for(;i&&t>0;){let e=getComputedStyle(i);if(n&&e.opacity===`0`||r&&e.visibility===`hidden`||e.display===`none`)return!1;i=i.parentElement,t--}return!0}function re(e,t,n,r){let i=r.x-n.x,a=r.y-n.y,o=i*i+a*a;if(o===0)return 0;let s=((e-n.x)*i+(t-n.y)*a)/o;return Math.max(0,Math.min(1,s))}function v(e,t){return ie(e,e=>e===t)||ae(e,t)}function ie(e,t){let n;for(n of e.querySelectorAll(`style:not([media])`)??[]){let e;try{e=n.sheet?.cssRules}catch{continue}for(let n of e??[])if(t(n.selectorText))return n}}function ae(e,t){let n=e.querySelectorAll(`style:not([media])`)??[],r=n?.[n.length-1];if(!r?.sheet)return console.warn(`Media Chrome: No style sheet found on style tag of`,e),{style:{setProperty:()=>{},removeProperty:()=>``,getPropertyValue:()=>``}};let i=r?.sheet.insertRule(`${t}{}`,r.sheet.cssRules.length);return r.sheet.cssRules?.[i]}function y(e,t,n=NaN){let r=e.getAttribute(t);return r==null?n:+r}function b(e,t,n){let r=+n;n==null||Number.isNaN(r)?e.hasAttribute(t)&&e.removeAttribute(t):y(e,t,void 0)!==r&&e.setAttribute(t,`${r}`)}function x(e,t){return e.hasAttribute(t)}function S(e,t,n){n==null?e.hasAttribute(t)&&e.removeAttribute(t):x(e,t)!=n&&e.toggleAttribute(t,n)}function C(e,t,n=null){return e.getAttribute(t)??n}function w(e,t,n){if(n==null){e.hasAttribute(t)&&e.removeAttribute(t);return}let r=`${n}`;C(e,t,void 0)!==r&&e.setAttribute(t,r)}var oe=class{addEventListener(){}removeEventListener(){}dispatchEvent(){return!0}},se=class extends oe{},ce=class extends se{constructor(){super(...arguments),this.role=null}},le=class{observe(){}unobserve(){}disconnect(){}},ue={createElement:function(){return new de.HTMLElement},createElementNS:function(){return new de.HTMLElement},addEventListener(){},removeEventListener(){},dispatchEvent(e){return!1}},de={ResizeObserver:le,document:ue,Node:se,Element:ce,HTMLElement:class extends ce{constructor(){super(...arguments),this.innerHTML=``}get content(){return new de.DocumentFragment}},DocumentFragment:class extends oe{},customElements:{get:function(){},define:function(){},whenDefined:function(){}},localStorage:{getItem(e){return null},setItem(e,t){},removeItem(e){}},CustomEvent:function(){},getComputedStyle:function(){},navigator:{languages:[],get userAgent(){return``}},matchMedia(e){return{matches:!1,media:e}},DOMParser:class{parseFromString(e,t){return{body:{textContent:e}}}}},fe=`global`in globalThis&&(globalThis==null?void 0:globalThis.global)===globalThis||typeof window>`u`||window.customElements===void 0,pe=Object.keys(de).every(e=>e in globalThis),T=fe&&!pe?de:globalThis,E=fe&&!pe?ue:globalThis.document,me=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},he=(e,t,n)=>(me(e,t,`read from private field`),n?n.call(e):t.get(e)),ge=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},_e=(e,t,n,r)=>(me(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),ve,ye=class extends T.HTMLElement{constructor(){if(super(),ge(this,ve,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=p(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[t.MEDIA_CONTROLLER]}attributeChangedCallback(e,n,r){var i,a,o,s;e===t.MEDIA_CONTROLLER&&(n&&((a=(i=he(this,ve))?.unassociateElement)==null||a.call(i,this),_e(this,ve,null)),r&&this.isConnected&&(_e(this,ve,this.getRootNode()?.getElementById(r)),(s=(o=he(this,ve))?.associateElement)==null||s.call(o,this)))}connectedCallback(){var e,n;let r=this.getAttribute(t.MEDIA_CONTROLLER);r&&(_e(this,ve,this.getRootNode()?.getElementById(r)),(n=(e=he(this,ve))?.associateElement)==null||n.call(e,this))}disconnectedCallback(){var e,t;(t=(e=he(this,ve))?.unassociateElement)==null||t.call(e,this),_e(this,ve,null)}};ve=new WeakMap,ye.shadowRootOptions={mode:`open`},ye.getTemplateHTML=function(e){return`
    <style>
      :host {
        
        box-sizing: border-box;
        display: var(--media-control-display, var(--media-control-bar-display, inline-flex));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        --media-loading-indicator-icon-height: 44px;
      }

      ::slotted(media-time-range),
      ::slotted(media-volume-range) {
        min-height: 100%;
      }

      ::slotted(media-time-range),
      ::slotted(media-clip-selector) {
        flex-grow: 1;
      }

      ::slotted([role="menu"]) {
        position: absolute;
      }
    </style>

    <slot></slot>
  `},T.customElements.get(`media-control-bar`)||T.customElements.define(`media-control-bar`,ye);var be=new WeakMap,xe=e=>{let t=be.get(e);return t||be.set(e,t=new Set),t},Se=new T.ResizeObserver(e=>{for(let t of e)for(let e of xe(t.target))e(t)});function Ce(e,t){xe(e).add(t),Se.observe(e)}function we(e,t){let n=xe(e);n.delete(t),n.size||Se.unobserve(e)}var Te=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},D=(e,t,n)=>(Te(e,t,`read from private field`),n?n.call(e):t.get(e)),Ee=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},De=(e,t,n,r)=>(Te(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),O,Oe=class extends T.HTMLElement{constructor(){if(super(),Ee(this,O,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=p(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[t.MEDIA_CONTROLLER,i.MEDIA_PAUSED]}attributeChangedCallback(e,n,r){var i,a,o,s;e===t.MEDIA_CONTROLLER&&(n&&((a=(i=D(this,O))?.unassociateElement)==null||a.call(i,this),De(this,O,null)),r&&this.isConnected&&(De(this,O,this.getRootNode()?.getElementById(r)),(s=(o=D(this,O))?.associateElement)==null||s.call(o,this)))}connectedCallback(){var e,n;this.tabIndex=-1,this.setAttribute(`aria-hidden`,`true`),De(this,O,ke(this)),this.getAttribute(t.MEDIA_CONTROLLER)&&((n=(e=D(this,O))?.associateElement)==null||n.call(e,this)),D(this,O)&&(D(this,O).addEventListener(`pointerdown`,this),D(this,O).addEventListener(`click`,this),D(this,O).hasAttribute(`tabindex`)||(D(this,O).tabIndex=0))}disconnectedCallback(){var e,n,r,i;this.getAttribute(t.MEDIA_CONTROLLER)&&((n=(e=D(this,O))?.unassociateElement)==null||n.call(e,this)),(r=D(this,O))==null||r.removeEventListener(`pointerdown`,this),(i=D(this,O))==null||i.removeEventListener(`click`,this),De(this,O,null)}handleEvent(e){let t=e.composedPath()?.[0];if([`video`,`media-controller`].includes(t?.localName)){if(e.type===`pointerdown`)this._pointerType=e.pointerType;else if(e.type===`click`){let{clientX:t,clientY:n}=e,{left:r,top:i,width:a,height:o}=this.getBoundingClientRect(),s=t-r,c=n-i;if(s<0||c<0||s>a||c>o||a===0&&o===0)return;let u=this._pointerType||`mouse`;if(this._pointerType=void 0,u===l.TOUCH){this.handleTap(e);return}if(u===l.MOUSE||u===l.PEN){this.handleMouseClick(e);return}}}}get mediaPaused(){return x(this,i.MEDIA_PAUSED)}set mediaPaused(e){S(this,i.MEDIA_PAUSED,e)}handleTap(e){}handleMouseClick(t){let n=this.mediaPaused?e.MEDIA_PLAY_REQUEST:e.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new T.CustomEvent(n,{composed:!0,bubbles:!0}))}};O=new WeakMap,Oe.shadowRootOptions={mode:`open`},Oe.getTemplateHTML=function(e){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-gesture-receiver-display, inline-block));
        box-sizing: border-box;
      }
    </style>
  `};function ke(e){let n=e.getAttribute(t.MEDIA_CONTROLLER);return n?e.getRootNode()?.getElementById(n):_(e,`media-controller`)}T.customElements.get(`media-gesture-receiver`)||T.customElements.define(`media-gesture-receiver`,Oe);var Ae=Oe,je={en:{"Start airplay":`Start airplay`,"Stop airplay":`Stop airplay`,Audio:`Audio`,Captions:`Captions`,"Enable captions":`Enable captions`,"Disable captions":`Disable captions`,"Start casting":`Start casting`,"Stop casting":`Stop casting`,"Enter fullscreen mode":`Enter fullscreen mode`,"Exit fullscreen mode":`Exit fullscreen mode`,Mute:`Mute`,Unmute:`Unmute`,Loop:`Loop`,"Enter picture in picture mode":`Enter picture in picture mode`,"Exit picture in picture mode":`Exit picture in picture mode`,Play:`Play`,Pause:`Pause`,"Playback rate":`Playback rate`,"Playback rate {playbackRate}":`Playback rate {playbackRate}`,Quality:`Quality`,"Seek backward":`Seek backward`,"Seek forward":`Seek forward`,Settings:`Settings`,Auto:`Auto`,"audio player":`audio player`,"video player":`video player`,volume:`volume`,seek:`seek`,"closed captions":`closed captions`,"current playback rate":`current playback rate`,"playback time":`playback time`,"media loading":`media loading`,settings:`settings`,"audio tracks":`audio tracks`,quality:`quality`,play:`play`,pause:`pause`,mute:`mute`,unmute:`unmute`,"chapter: {chapterName}":`chapter: {chapterName}`,live:`live`,Off:`Off`,"start airplay":`start airplay`,"stop airplay":`stop airplay`,"start casting":`start casting`,"stop casting":`stop casting`,"enter fullscreen mode":`enter fullscreen mode`,"exit fullscreen mode":`exit fullscreen mode`,"enter picture in picture mode":`enter picture in picture mode`,"exit picture in picture mode":`exit picture in picture mode`,"seek to live":`seek to live`,"playing live":`playing live`,"seek back {seekOffset} seconds":`seek back {seekOffset} seconds`,"seek forward {seekOffset} seconds":`seek forward {seekOffset} seconds`,"Network Error":`Network Error`,"Decode Error":`Decode Error`,"Source Not Supported":`Source Not Supported`,"Encryption Error":`Encryption Error`,"A network error caused the media download to fail.":`A network error caused the media download to fail.`,"A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.":`A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.`,"An unsupported error occurred. The server or network failed, or your browser does not support this format.":`An unsupported error occurred. The server or network failed, or your browser does not support this format.`,"The media is encrypted and there are no keys to decrypt it.":`The media is encrypted and there are no keys to decrypt it.`,hour:`hour`,hours:`hours`,minute:`minute`,minutes:`minutes`,second:`second`,seconds:`seconds`,"{time} remaining":`{time} remaining`,"{currentTime} of {totalTime}":`{currentTime} of {totalTime}`,"video not loaded, unknown time.":`video not loaded, unknown time.`}},Me=globalThis.navigator?.language||`en`,Ne=e=>{Me=e},Pe=e=>{let[t]=Me.split(`-`);return je[Me]?.[e]||je[t]?.[e]||je.en?.[e]||e},Fe=()=>{let[e]=Me.split(`-`);return je[Me]?Me:je[e]?e:`en`},k=(e,t={})=>Pe(e).replace(/\{(\w+)\}/g,(e,n)=>n in t?String(t[n]):`{${n}}`),Ie=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},A=(e,t,n)=>(Ie(e,t,`read from private field`),n?n.call(e):t.get(e)),j=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},M=(e,t,n,r)=>(Ie(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),N=(e,t,n)=>(Ie(e,t,`access private method`),n),Le,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,et,tt,nt,P={AUDIO:`audio`,AUTOHIDE:`autohide`,BREAKPOINTS:`breakpoints`,GESTURES_DISABLED:`gesturesdisabled`,KEYBOARD_CONTROL:`keyboardcontrol`,NO_AUTOHIDE:`noautohide`,USER_INACTIVE:`userinactive`,AUTOHIDE_OVER_CONTROLS:`autohideovercontrols`},rt=Object.values(i),it=`sm:384 md:576 lg:768 xl:960`;function at(e){ot(e.target,e.contentRect.width)}function ot(e,t){if(!e.isConnected)return;let n=st(e.getAttribute(P.BREAKPOINTS)??it),r=ct(n,t),i=!1;if(Object.keys(n).forEach(t=>{r.includes(t)?e.hasAttribute(`breakpoint${t}`)||(e.setAttribute(`breakpoint${t}`,``),i=!0):e.hasAttribute(`breakpoint${t}`)&&(e.removeAttribute(`breakpoint${t}`),i=!0)}),i){let t=new CustomEvent(a.BREAKPOINTS_CHANGE,{detail:r});e.dispatchEvent(t)}e.breakpointsComputed||(e.breakpointsComputed=!0,e.dispatchEvent(new CustomEvent(a.BREAKPOINTS_COMPUTED,{bubbles:!0,composed:!0})))}function st(e){let t=e.split(/\s+/);return Object.fromEntries(t.map(e=>e.split(`:`)))}function ct(e,t){return Object.keys(e).filter(n=>t>=parseInt(e[n]))}var lt=class extends T.HTMLElement{constructor(){if(super(),j(this,Ge),j(this,qe),j(this,Ye),j(this,Ze),j(this,$e),j(this,Le,void 0),j(this,Re,0),j(this,ze,null),j(this,Be,null),j(this,Ve,void 0),this.breakpointsComputed=!1,j(this,He,e=>{let t=this.media;for(let n of e){if(n.type!==`childList`)continue;let e=n.removedNodes;for(let r of e){if(r.slot!=`media`||n.target!=this)continue;let e=n.previousSibling&&n.previousSibling.previousElementSibling;if(!e||!t)this.mediaUnsetCallback(r);else{let t=e.slot!==`media`;for(;(e=e.previousSibling)!==null;)e.slot==`media`&&(t=!1);t&&this.mediaUnsetCallback(r)}}if(t)for(let e of n.addedNodes)e===t&&this.handleMediaUpdated(t)}}),j(this,Ue,!1),j(this,We,e=>{A(this,Ue)||(setTimeout(()=>{at(e),M(this,Ue,!1)},0),M(this,Ue,!0))}),j(this,tt,void 0),j(this,nt,()=>{A(this,tt).assignedElements({flatten:!0}).length?this.handleMediaUpdated(this.media):A(this,ze)&&this.mediaUnsetCallback(A(this,ze))}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=p(this.attributes),t=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(t):this.shadowRoot.innerHTML=t}M(this,Le,new MutationObserver(A(this,He)))}static get observedAttributes(){return[P.AUTOHIDE,P.GESTURES_DISABLED].concat(rt).filter(e=>![i.MEDIA_RENDITION_LIST,i.MEDIA_AUDIO_TRACK_LIST,i.MEDIA_CHAPTERS_CUES,i.MEDIA_WIDTH,i.MEDIA_HEIGHT,i.MEDIA_ERROR,i.MEDIA_ERROR_MESSAGE].includes(e))}attributeChangedCallback(e,t,n){e.toLowerCase()==P.AUTOHIDE&&(this.autohide=n)}get media(){let e=this.querySelector(`:scope > [slot=media]`);return e?.nodeName==`SLOT`&&(e=e.assignedElements({flatten:!0})[0]),e}async handleMediaUpdated(e){e&&(M(this,ze,e),e.localName.includes(`-`)&&await T.customElements.whenDefined(e.localName),this.mediaSetCallback(e))}connectedCallback(){var e;A(this,Le).observe(this,{childList:!0,subtree:!0}),Ce(this,A(this,We));let t=this.getAttribute(P.AUDIO)==null?k(`video player`):k(`audio player`);this.setAttribute(`role`,`region`),this.setAttribute(`aria-label`,t),this.handleMediaUpdated(this.media),this.setAttribute(P.USER_INACTIVE,``),ot(this,this.getBoundingClientRect().width);let n=this.querySelector(`:scope > slot[slot=media]`);n&&(M(this,tt,n),A(this,tt).addEventListener(`slotchange`,A(this,nt))),this.addEventListener(`pointerdown`,this),this.addEventListener(`pointermove`,this),this.addEventListener(`pointerup`,this),this.addEventListener(`mouseleave`,this),this.addEventListener(`keyup`,this),(e=T.window)==null||e.addEventListener(`mouseup`,this)}disconnectedCallback(){var e;we(this,A(this,We)),clearTimeout(A(this,Be)),A(this,Le).disconnect(),this.media&&this.mediaUnsetCallback(this.media),(e=T.window)==null||e.removeEventListener(`mouseup`,this),this.removeEventListener(`pointerdown`,this),this.removeEventListener(`pointermove`,this),this.removeEventListener(`pointerup`,this),this.removeEventListener(`mouseleave`,this),this.removeEventListener(`keyup`,this),A(this,tt)&&(A(this,tt).removeEventListener(`slotchange`,A(this,nt)),M(this,tt,null)),M(this,Ue,!1)}mediaSetCallback(e){}mediaUnsetCallback(e){M(this,ze,null)}handleEvent(e){switch(e.type){case`pointerdown`:M(this,Re,e.timeStamp);break;case`pointermove`:N(this,Ge,Ke).call(this,e);break;case`pointerup`:N(this,qe,Je).call(this,e);break;case`mouseleave`:N(this,Ye,Xe).call(this);break;case`mouseup`:this.removeAttribute(P.KEYBOARD_CONTROL);break;case`keyup`:N(this,$e,et).call(this),this.setAttribute(P.KEYBOARD_CONTROL,``)}}set autohide(e){let t=Number(e);M(this,Ve,isNaN(t)?0:t)}get autohide(){return(A(this,Ve)===void 0?2:A(this,Ve)).toString()}get breakpoints(){return C(this,P.BREAKPOINTS)}set breakpoints(e){w(this,P.BREAKPOINTS,e)}get audio(){return x(this,P.AUDIO)}set audio(e){S(this,P.AUDIO,e)}get gesturesDisabled(){return x(this,P.GESTURES_DISABLED)}set gesturesDisabled(e){S(this,P.GESTURES_DISABLED,e)}get keyboardControl(){return x(this,P.KEYBOARD_CONTROL)}set keyboardControl(e){S(this,P.KEYBOARD_CONTROL,e)}get noAutohide(){return x(this,P.NO_AUTOHIDE)}set noAutohide(e){S(this,P.NO_AUTOHIDE,e)}get autohideOverControls(){return x(this,P.AUTOHIDE_OVER_CONTROLS)}set autohideOverControls(e){S(this,P.AUTOHIDE_OVER_CONTROLS,e)}get userInteractive(){return x(this,P.USER_INACTIVE)}set userInteractive(e){S(this,P.USER_INACTIVE,e)}};Le=new WeakMap,Re=new WeakMap,ze=new WeakMap,Be=new WeakMap,Ve=new WeakMap,He=new WeakMap,Ue=new WeakMap,We=new WeakMap,Ge=new WeakSet,Ke=function(e){if(e.pointerType!==`mouse`&&e.timeStamp-A(this,Re)<250)return;N(this,Ze,Qe).call(this),clearTimeout(A(this,Be));let t=this.hasAttribute(P.AUTOHIDE_OVER_CONTROLS);([this,this.media].includes(e.target)||t)&&N(this,$e,et).call(this)},qe=new WeakSet,Je=function(e){if(e.pointerType===`touch`){let t=!this.hasAttribute(P.USER_INACTIVE);[this,this.media].includes(e.target)&&t?N(this,Ye,Xe).call(this):N(this,$e,et).call(this)}else e.composedPath().some(e=>[`media-play-button`,`media-fullscreen-button`].includes(e?.localName))&&N(this,$e,et).call(this)},Ye=new WeakSet,Xe=function(){if(A(this,Ve)<0||this.hasAttribute(P.USER_INACTIVE))return;this.setAttribute(P.USER_INACTIVE,``);let e=new T.CustomEvent(a.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!0});this.dispatchEvent(e)},Ze=new WeakSet,Qe=function(){if(!this.hasAttribute(P.USER_INACTIVE))return;this.removeAttribute(P.USER_INACTIVE);let e=new T.CustomEvent(a.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!1});this.dispatchEvent(e)},$e=new WeakSet,et=function(){N(this,Ze,Qe).call(this),clearTimeout(A(this,Be));let e=parseInt(this.autohide);e<0||M(this,Be,setTimeout(()=>{N(this,Ye,Xe).call(this)},e*1e3))},tt=new WeakMap,nt=new WeakMap,lt.shadowRootOptions={mode:`open`},lt.getTemplateHTML=function(e){return`
    <style>
      
      :host([${i.MEDIA_IS_FULLSCREEN}]) ::slotted([slot=media]) {
        outline: none;
      }

      :host {
        box-sizing: border-box;
        position: relative;
        display: inline-block;
        line-height: 0;
        background-color: var(--media-background-color, #000);
        overflow: hidden;
      }

      :host(:not([${P.AUDIO}])) [part~=layer]:not([part~=media-layer]) {
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        right: 0;
        display: flex;
        flex-flow: column nowrap;
        align-items: start;
        pointer-events: none;
        background: none;
      }

      slot[name=media] {
        display: var(--media-slot-display, contents);
      }

      
      :host([${P.AUDIO}]) slot[name=media] {
        display: var(--media-slot-display, none);
      }

      
      :host([${P.AUDIO}]) [part~=layer][part~=gesture-layer] {
        height: 0;
        display: block;
      }

      
      :host(:not([${P.AUDIO}])[${P.GESTURES_DISABLED}]) ::slotted([slot=gestures-chrome]),
          :host(:not([${P.AUDIO}])[${P.GESTURES_DISABLED}]) media-gesture-receiver[slot=gestures-chrome] {
        display: none;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not(media-loading-indicator):not([role=dialog]):not([hidden])) {
        pointer-events: auto;
      }

      :host(:not([${P.AUDIO}])) *[part~=layer][part~=centered-layer] {
        align-items: center;
        justify-content: center;
      }

      :host(:not([${P.AUDIO}])) ::slotted(media-gesture-receiver[slot=gestures-chrome]),
      :host(:not([${P.AUDIO}])) media-gesture-receiver[slot=gestures-chrome] {
        align-self: stretch;
        flex-grow: 1;
      }

      slot[name=middle-chrome] {
        display: inline;
        flex-grow: 1;
        pointer-events: none;
        background: none;
      }

      
      ::slotted([slot=media]),
      ::slotted([slot=poster]) {
        width: 100%;
        height: 100%;
      }

      
      :host(:not([${P.AUDIO}])) .spacer {
        flex-grow: 1;
      }

      
      :host(:-webkit-full-screen) {
        
        width: 100% !important;
        height: 100% !important;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not([${P.NO_AUTOHIDE}]):not([hidden]):not([role=dialog])) {
        opacity: 1;
        transition: var(--media-control-transition-in, opacity 0.25s);
      }

      
      :host([${P.USER_INACTIVE}]:not([${i.MEDIA_PAUSED}]):not([${i.MEDIA_IS_AIRPLAYING}]):not([${i.MEDIA_IS_CASTING}]):not([${P.AUDIO}])) ::slotted(:not([slot=media]):not([slot=poster]):not([${P.NO_AUTOHIDE}]):not([role=dialog])) {
        opacity: 0;
        transition: var(--media-control-transition-out, opacity 1s);
      }

      :host([${P.USER_INACTIVE}]:not([${P.NO_AUTOHIDE}]):not([${i.MEDIA_PAUSED}]):not([${i.MEDIA_IS_CASTING}]):not([${P.AUDIO}])) ::slotted([slot=media]) {
        cursor: none;
      }

      :host([${P.USER_INACTIVE}][${P.AUTOHIDE_OVER_CONTROLS}]:not([${P.NO_AUTOHIDE}]):not([${i.MEDIA_PAUSED}]):not([${i.MEDIA_IS_CASTING}]):not([${P.AUDIO}])) * {
        --media-cursor: none;
        cursor: none;
      }


      ::slotted(media-control-bar)  {
        align-self: stretch;
      }

      
      
      :host(:not([${P.AUDIO}])[${i.MEDIA_HAS_PLAYED}]) slot[name=poster],
      :host(:not([${P.AUDIO}])[${i.MEDIA_STREAM_TYPE}="${d.ON_DEMAND}"][${i.MEDIA_HAS_SEEKED}]) slot[name=poster] {
        display: none;
      }

      ::slotted([role=dialog]) {
        width: 100%;
        height: 100%;
        align-self: center;
      }

      ::slotted([role=menu]) {
        align-self: end;
      }
    </style>

    <slot name="media" part="layer media-layer"></slot>
    <slot name="poster" part="layer poster-layer"></slot>
    <slot name="gestures-chrome" part="layer gesture-layer">
      <media-gesture-receiver slot="gestures-chrome">
        <template shadowrootmode="${Ae.shadowRootOptions.mode}">
          ${Ae.getTemplateHTML({})}
        </template>
      </media-gesture-receiver>
    </slot>
    <span part="layer vertical-layer">
      <slot name="top-chrome" part="top chrome"></slot>
      <slot name="middle-chrome" part="middle chrome"></slot>
      <slot name="centered-chrome" part="layer centered-layer center centered chrome"></slot>
      
      <slot part="bottom chrome"></slot>
    </span>
    <slot name="dialog" part="layer dialog-layer"></slot>
  `},T.customElements.get(`media-container`)||T.customElements.define(`media-container`,lt);var ut=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},dt=(e,t,n)=>(ut(e,t,`read from private field`),n?n.call(e):t.get(e)),ft=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},pt=(e,t,n,r)=>(ut(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),mt=(e,t,n)=>(ut(e,t,`access private method`),n),ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,Dt,Ot,kt,At={OPEN:`open`,ANCHOR:`anchor`},jt=class extends T.HTMLElement{constructor(){super(),ft(this,vt),ft(this,bt),ft(this,St),ft(this,wt),ft(this,Et),ft(this,Ot),ft(this,ht,!1),ft(this,gt,null),ft(this,_t,null)}static get observedAttributes(){return[At.OPEN,At.ANCHOR]}get open(){return x(this,At.OPEN)}set open(e){S(this,At.OPEN,e)}handleEvent(e){switch(e.type){case`invoke`:mt(this,wt,Tt).call(this,e);break;case`focusout`:mt(this,Et,Dt).call(this,e);break;case`keydown`:mt(this,Ot,kt).call(this,e)}}connectedCallback(){mt(this,vt,yt).call(this),this.role||=`dialog`,this.addEventListener(`invoke`,this),this.addEventListener(`focusout`,this),this.addEventListener(`keydown`,this)}disconnectedCallback(){this.removeEventListener(`invoke`,this),this.removeEventListener(`focusout`,this),this.removeEventListener(`keydown`,this)}attributeChangedCallback(e,t,n){mt(this,vt,yt).call(this),e===At.OPEN&&n!==t&&(this.open?mt(this,bt,xt).call(this):mt(this,St,Ct).call(this))}focus(){pt(this,gt,ee());let e=!this.dispatchEvent(new Event(`focus`,{composed:!0,cancelable:!0})),t=!this.dispatchEvent(new Event(`focusin`,{composed:!0,bubbles:!0,cancelable:!0}));e||t||this.querySelector(`[autofocus], [tabindex]:not([tabindex="-1"]), [role="menu"]`)?.focus()}get keysUsed(){return[`Escape`,`Tab`]}};ht=new WeakMap,gt=new WeakMap,_t=new WeakMap,vt=new WeakSet,yt=function(){if(!dt(this,ht)&&(pt(this,ht,!0),!this.shadowRoot)){this.attachShadow(this.constructor.shadowRootOptions);let e=p(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e),queueMicrotask(()=>{let{style:e}=v(this.shadowRoot,`:host`);e.setProperty(`transition`,`display .15s, visibility .15s, opacity .15s ease-in, transform .15s ease-in`)})}},bt=new WeakSet,xt=function(){var e;(e=dt(this,_t))==null||e.setAttribute(`aria-expanded`,`true`),this.dispatchEvent(new Event(`open`,{composed:!0,bubbles:!0})),this.addEventListener(`transitionend`,()=>this.focus(),{once:!0})},St=new WeakSet,Ct=function(){var e;(e=dt(this,_t))==null||e.setAttribute(`aria-expanded`,`false`),this.dispatchEvent(new Event(`close`,{composed:!0,bubbles:!0}))},wt=new WeakSet,Tt=function(e){pt(this,_t,e.relatedTarget),g(this,e.relatedTarget)||(this.open=!this.open)},Et=new WeakSet,Dt=function(e){var t;g(this,e.relatedTarget)||((t=dt(this,gt))==null||t.focus(),dt(this,_t)&&dt(this,_t)!==e.relatedTarget&&this.open&&(this.open=!1))},Ot=new WeakSet,kt=function(e){var t,n,r,i,a;let{key:o,ctrlKey:s,altKey:c,metaKey:l}=e;s||c||l||this.keysUsed.includes(o)&&(e.preventDefault(),e.stopPropagation(),o===`Tab`?(e.shiftKey?(n=(t=this.previousElementSibling)?.focus)==null||n.call(t):(i=(r=this.nextElementSibling)?.focus)==null||i.call(r),this.blur()):o===`Escape`&&((a=dt(this,gt))==null||a.focus(),this.open=!1))},jt.shadowRootOptions={mode:`open`},jt.getTemplateHTML=function(e){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        display: var(--media-dialog-display, inline-flex);
        justify-content: center;
        align-items: center;
        
        transition-behavior: allow-discrete;
        visibility: hidden;
        opacity: 0;
        transform: translateY(2px) scale(.99);
        pointer-events: none;
      }

      :host([open]) {
        transition: display .2s, visibility 0s, opacity .2s ease-out, transform .15s ease-out;
        visibility: visible;
        opacity: 1;
        transform: translateY(0) scale(1);
        pointer-events: auto;
      }

      #content {
        display: flex;
        position: relative;
        box-sizing: border-box;
        width: min(320px, 100%);
        word-wrap: break-word;
        max-height: 100%;
        overflow: auto;
        text-align: center;
        line-height: 1.4;
      }
    </style>
    ${this.getSlotTemplateHTML(e)}
  `},jt.getSlotTemplateHTML=function(e){return`
    <slot id="content"></slot>
  `},T.customElements.get(`media-chrome-dialog`)||T.customElements.define(`media-chrome-dialog`,jt);var Mt=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Nt=(e,t,n)=>(Mt(e,t,`read from private field`),n?n.call(e):t.get(e)),Pt=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Ft,It,Lt={HOTKEYS:`hotkeys`},Rt=[{keys:[{key:` `,label:`Space`},{key:`k`}],description:`Toggle Playback`},{keys:[{key:`m`}],description:`Toggle mute`},{keys:[{key:`f`}],description:`Toggle fullscreen`},{keys:[{key:`c`}],description:`Toggle captions or subtitles, if available`},{keys:[{key:`p`}],description:`Toggle Picture in Picture`},{keys:[{key:`ArrowLeft`,label:`←`},{key:`j`}],description:`Seek back 10s`},{keys:[{key:`ArrowRight`,label:`→`},{key:`l`}],description:`Seek forward 10s`},{keys:[{key:`ArrowUp`,label:`↑`}],description:`Turn volume up`},{keys:[{key:`ArrowDown`,label:`↓`}],description:`Turn volume down`},{keys:[{key:`<`,label:`< (SHIFT+,)`}],description:`Decrease playback rate`},{keys:[{key:`>`,label:`> (SHIFT+.)`}],description:`Increase playback rate`},{keys:[{key:`shift+/`,label:`SHIFT+/`}],description:`Show keyboard shortcuts`}];function zt(e){return e===` `?`nospace`:`no${e.toLowerCase()}`}function Bt(e){let t=new Set(e?.split(/\s+/));return Rt.map(({keys:e,description:n})=>({keys:e.filter(({key:e})=>!t.has(zt(e))),description:n})).filter(({keys:e})=>e.length)}function Vt(e){return`
    <h2>Keyboard Shortcuts</h2>
    <table class="shortcuts-table">${Bt(e).map(({keys:e,description:t})=>`
        <tr>
          <td>
            <div class="key-combo">${e.map(({key:e,label:t=e},n)=>n>0?`<span class="key-separator">or</span><span class="key">${t}</span>`:`<span class="key">${t}</span>`).join(``)}</div>
          </td>
          <td class="description">${t}</td>
        </tr>
      `).join(``)}</table>
  `}var Ht=class extends jt{constructor(){super(...arguments),Pt(this,Ft,e=>{if(!this.open)return;let t=this.shadowRoot?.querySelector(`#content`);if(!t)return;let n=e.composedPath(),r=n[0]===this||n.includes(this),i=n.includes(t);r&&!i&&(this.open=!1)}),Pt(this,It,e=>{if(!this.open)return;let t=e.shiftKey&&(e.key===`/`||e.key===`?`);e.key!==`Escape`&&!t||e.ctrlKey||e.altKey||e.metaKey||(this.open=!1,e.preventDefault(),e.stopPropagation())})}static get observedAttributes(){return[...super.observedAttributes,Lt.HOTKEYS]}get hotkeys(){return C(this,Lt.HOTKEYS)??void 0}set hotkeys(e){w(this,Lt.HOTKEYS,e)}connectedCallback(){super.connectedCallback(),this.open&&(this.addEventListener(`click`,Nt(this,Ft)),document.addEventListener(`keydown`,Nt(this,It)))}disconnectedCallback(){this.removeEventListener(`click`,Nt(this,Ft)),document.removeEventListener(`keydown`,Nt(this,It))}attributeChangedCallback(e,t,n){if(super.attributeChangedCallback(e,t,n),e===`open`)this.open?(this.addEventListener(`click`,Nt(this,Ft)),document.addEventListener(`keydown`,Nt(this,It))):(this.removeEventListener(`click`,Nt(this,Ft)),document.removeEventListener(`keydown`,Nt(this,It)));else if(e===Lt.HOTKEYS&&n!==t){let e=this.shadowRoot?.querySelector(`#content`);e&&(e.innerHTML=Vt(n))}}};Ft=new WeakMap,It=new WeakMap,Ht.getSlotTemplateHTML=function(e){return`
    <style>
      :host {
        position: fixed;
        top: 0;
        left: 0;
        z-index: 9999;
        background: rgb(20 20 30 / .8);
        backdrop-filter: blur(10px);
      }

      #content {
        display: block;
        width: clamp(400px, 40vw, 700px);
        max-width: 90vw;
        text-align: left;
      }

      h2 {
        margin: 0 0 1.5rem 0;
        font-size: 1.5rem;
        font-weight: 500;
        text-align: center;
      }

      .shortcuts-table {
        width: 100%;
        border-collapse: collapse;
      }

      .shortcuts-table tr {
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }

      .shortcuts-table tr:last-child {
        border-bottom: none;
      }

      .shortcuts-table td {
        padding: 0.75rem 0.5rem;
      }

      .shortcuts-table td:first-child {
        text-align: right;
        padding-right: 1rem;
        width: 40%;
        min-width: 120px;
      }

      .shortcuts-table td:last-child {
        padding-left: 1rem;
      }

      .key {
        display: inline-block;
        background: rgba(255, 255, 255, 0.15);
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-radius: 4px;
        padding: 0.25rem 0.5rem;
        font-family: 'Courier New', monospace;
        font-size: 0.9rem;
        font-weight: 500;
        min-width: 1.5rem;
        text-align: center;
        margin: 0 0.2rem;
      }

      .description {
        color: rgba(255, 255, 255, 0.9);
        font-size: 0.95rem;
      }

      .key-combo {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 0.3rem;
      }

      .key-separator {
        color: rgba(255, 255, 255, 0.5);
        font-size: 0.9rem;
      }
    </style>
    <slot id="content">
      ${Vt(e[Lt.HOTKEYS])}
    </slot>
  `},T.customElements.get(`media-keyboard-shortcuts-dialog`)||T.customElements.define(`media-keyboard-shortcuts-dialog`,Ht);var Ut=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},F=(e,t,n)=>(Ut(e,t,`read from private field`),n?n.call(e):t.get(e)),Wt=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Gt=(e,t,n,r)=>(Ut(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Kt,qt,Jt,Yt,Xt,Zt,Qt=class{constructor(e,t,{defaultValue:n}={defaultValue:void 0}){Wt(this,Xt),Wt(this,Kt,void 0),Wt(this,qt,void 0),Wt(this,Jt,void 0),Wt(this,Yt,new Set),Gt(this,Kt,e),Gt(this,qt,t),Gt(this,Jt,new Set(n))}[Symbol.iterator](){return F(this,Xt,Zt).values()}get length(){return F(this,Xt,Zt).size}get value(){return[...F(this,Xt,Zt)].join(` `)??``}set value(e){e!==this.value&&(Gt(this,Yt,new Set),this.add(...e?.split(` `)??[]))}toString(){return this.value}item(e){return[...F(this,Xt,Zt)][e]}values(){return F(this,Xt,Zt).values()}forEach(e,t){F(this,Xt,Zt).forEach(e,t)}add(...e){var t;e.forEach(e=>F(this,Yt).add(e)),this.value===``&&!F(this,Kt)?.hasAttribute(`${F(this,qt)}`)||(t=F(this,Kt))==null||t.setAttribute(`${F(this,qt)}`,`${this.value}`)}remove(...e){var t;e.forEach(e=>F(this,Yt).delete(e)),(t=F(this,Kt))==null||t.setAttribute(`${F(this,qt)}`,`${this.value}`)}contains(e){return F(this,Xt,Zt).has(e)}toggle(e,t){return t===void 0?this.contains(e)?(this.remove(e),!1):(this.add(e),!0):t?(this.add(e),!0):(this.remove(e),!1)}replace(e,t){return this.remove(e),this.add(t),e===t}};Kt=new WeakMap,qt=new WeakMap,Jt=new WeakMap,Yt=new WeakMap,Xt=new WeakSet,Zt=function(){return F(this,Yt).size?F(this,Yt):F(this,Jt)};function $t(e){return e?.map(en).join(` `)}function en(e){if(e){let{id:t,width:n,height:r}=e;return[t,n,r].filter(e=>e!=null).join(`:`)}}function tn(e){return e?.map(nn).join(` `)}function nn(e){if(e){let{id:t,kind:n,language:r,label:i}=e;return[t,n,r,i].filter(e=>e!=null).join(`:`)}}function rn(e){return typeof e==`number`&&!Number.isNaN(e)&&Number.isFinite(e)}var an=e=>new Promise(t=>setTimeout(t,e)),on=(e=``)=>e.split(/\s+/),sn=(e=``)=>{let[t,n,r]=e.split(`:`),i=r===void 0?void 0:decodeURIComponent(r);return{kind:t===`cc`?s.CAPTIONS:s.SUBTITLES,language:n,label:i}},cn=(e=``,t={})=>on(e).map(e=>{let n=sn(e);return{...t,...n}}),ln=e=>e?Array.isArray(e)?e.map(e=>typeof e==`string`?sn(e):e):typeof e==`string`?cn(e):[e]:[],un=({kind:e,label:t,language:n}={kind:`subtitles`})=>`${e===`captions`?`cc`:`sb`}:${n}:${encodeURIComponent(t??``)}`,dn=(e=[])=>Array.prototype.map.call(e,un).join(` `),fn=(e,t)=>n=>n[e]===t,pn=e=>{let t=Object.entries(e).map(([e,t])=>fn(e,t));return e=>t.every(t=>t(e))},mn=(e,t=[],n=[])=>{let r=ln(n).map(pn);Array.from(t).filter(e=>r.some(t=>t(e))).forEach(t=>{t.mode=e})},hn=(e,t=()=>!0)=>{if(!e?.textTracks)return[];let n=typeof t==`function`?t:pn(t);return Array.from(e.textTracks).filter(n)},gn=e=>{let{media:t,fullscreenElement:n}=e;try{let e=n&&`requestFullscreen`in n?`requestFullscreen`:n&&`webkitRequestFullScreen`in n?`webkitRequestFullScreen`:void 0;if(e){let t=n[e]?.call(n);if(t instanceof Promise)return t.catch(()=>{})}else t?.webkitEnterFullscreen?t.webkitEnterFullscreen():t?.requestFullscreen&&t.requestFullscreen()}catch(e){console.error(e)}},_n=`exitFullscreen`in E?`exitFullscreen`:`webkitExitFullscreen`in E?`webkitExitFullscreen`:`webkitCancelFullScreen`in E?`webkitCancelFullScreen`:void 0,vn=e=>{let{documentElement:t}=e;if(_n){let e=(t?.[_n])?.call(t);if(e instanceof Promise)return e.catch(()=>{})}},yn=`fullscreenElement`in E?`fullscreenElement`:`webkitFullscreenElement`in E?`webkitFullscreenElement`:void 0,bn=e=>{let{documentElement:t,media:n}=e,r=t?.[yn];return!r&&`webkitDisplayingFullscreen`in n&&`webkitPresentationMode`in n&&n.webkitDisplayingFullscreen&&n.webkitPresentationMode===f.FULLSCREEN?n:r},xn=e=>{let{media:t,documentElement:n,fullscreenElement:r=t}=e;if(!t||!n)return!1;let i=bn(e);if(!i)return!1;if(i===r||i===t)return!0;if(i.localName.includes(`-`)){let e=i.shadowRoot;if(!(yn in e))return g(i,r);for(;e?.[yn];){if(e[yn]===r)return!0;e=e[yn]?.shadowRoot}}return!1},Sn=`fullscreenEnabled`in E?`fullscreenEnabled`:`webkitFullscreenEnabled`in E?`webkitFullscreenEnabled`:void 0,Cn=e=>{let{documentElement:t,media:n}=e;return!!t?.[Sn]||n&&`webkitSupportsFullscreen`in n},wn,Tn=()=>{var e;return wn||(wn=((e=E)?.createElement)?.call(e,`video`),wn)},En=async(e=Tn())=>{if(!e)return!1;let t=e.volume;e.volume=t/2+.1;let n=new AbortController,r=await Promise.race([Dn(e,n.signal),On(e,t)]);return n.abort(),r},Dn=(e,t)=>new Promise(n=>{e.addEventListener(`volumechange`,()=>n(!0),{signal:t})}),On=async(e,t)=>{for(let n=0;n<10;n++){if(e.volume===t)return!1;await an(10)}return e.volume!==t},kn=/.*Version\/.*Safari\/.*/.test(T.navigator.userAgent),An=(e=Tn())=>T.matchMedia(`(display-mode: standalone)`).matches&&kn?!1:typeof e?.requestPictureInPicture==`function`,jn=(e=Tn())=>Cn({documentElement:E,media:e}),Mn=jn(),Nn=An(),Pn=!!T.WebKitPlaybackTargetAvailabilityEvent,Fn=!!T.chrome,In=e=>hn(e.media,e=>[s.SUBTITLES,s.CAPTIONS].includes(e.kind)).sort((e,t)=>e.kind>=t.kind?1:-1),Ln=e=>hn(e.media,e=>e.mode===c.SHOWING&&[s.SUBTITLES,s.CAPTIONS].includes(e.kind)),Rn=(e,t)=>{let n=In(e),r=Ln(e),i=!!r.length;if(n.length){if(t===!1||i&&t!==!0)mn(c.DISABLED,n,r);else if(t===!0||!i&&t!==!1){let t=n[0],{options:i}=e;if(!i?.noSubtitlesLangPref){let e=T.localStorage.getItem(`media-chrome-pref-subtitles-lang`),r=e?[e,...T.navigator.languages]:T.navigator.languages,i=n.filter(e=>r.some(t=>e.language.toLowerCase().startsWith(t.split(`-`)[0]))).sort((e,t)=>r.findIndex(t=>e.language.toLowerCase().startsWith(t.split(`-`)[0]))-r.findIndex(e=>t.language.toLowerCase().startsWith(e.split(`-`)[0])));i[0]&&(t=i[0])}let{language:a,label:o,kind:s}=t;mn(c.DISABLED,n,r),mn(c.SHOWING,n,[{language:a,label:o,kind:s}])}}},zn=(e,t)=>e===t?!0:e==null||t==null||typeof e!=typeof t?!1:typeof e==`number`&&Number.isNaN(e)&&Number.isNaN(t)?!0:typeof e==`object`?Array.isArray(e)?Bn(e,t):Object.entries(e).every(([e,n])=>e in t&&zn(n,t[e])):!1,Bn=(e,t)=>{let n=Array.isArray(e),r=Array.isArray(t);return n===r?n||r?e.length===t.length&&e.every((e,n)=>zn(e,t[n])):!0:!1},Vn=Object.values(d),Hn,Un=En().then(e=>(Hn=e,Hn)),Wn=async(...e)=>{await Promise.all(e.filter(e=>e).map(async e=>{if(!(`localName`in e&&e instanceof T.HTMLElement))return;let t=e.localName;if(!t.includes(`-`))return;let n=T.customElements.get(t);n&&e instanceof n||(await T.customElements.whenDefined(t),T.customElements.upgrade(e))}))},Gn=new T.DOMParser,Kn=e=>e&&(Gn.parseFromString(e,`text/html`).body.textContent||e),qn={mediaError:{get(e,t){let{media:n}=e;if(t?.type!==`playing`)return n?.error},mediaEvents:[`emptied`,`error`,`playing`]},mediaErrorCode:{get(e,t){let{media:n}=e;if(t?.type!==`playing`)return n?.error?.code},mediaEvents:[`emptied`,`error`,`playing`]},mediaErrorMessage:{get(e,t){let{media:n}=e;if(t?.type!==`playing`)return n?.error?.message??``},mediaEvents:[`emptied`,`error`,`playing`]},mediaWidth:{get(e){let{media:t}=e;return t?.videoWidth??0},mediaEvents:[`resize`]},mediaHeight:{get(e){let{media:t}=e;return t?.videoHeight??0},mediaEvents:[`resize`]},mediaPaused:{get(e){let{media:t}=e;return t?.paused??!0},set(e,t){var n;let{media:r}=t;r&&(e?r.pause():(n=r.play())==null||n.catch(()=>{}))},mediaEvents:[`play`,`playing`,`pause`,`emptied`]},mediaHasPlayed:{get(e,t){let{media:n}=e;return n?t?t.type===`playing`:!n.paused:!1},mediaEvents:[`playing`,`emptied`]},mediaHasSeeked:{get(e,t){let{media:n}=e;return n?t?t.type===`seeking`:!!n.seeking:!1},mediaEvents:[`seeking`,`emptied`]},mediaEnded:{get(e){let{media:t}=e;return t?.ended??!1},mediaEvents:[`seeked`,`ended`,`emptied`]},mediaPlaybackRate:{get(e){let{media:t}=e;return t?.playbackRate??1},set(e,t){let{media:n}=t;n&&Number.isFinite(+e)&&(n.playbackRate=+e)},mediaEvents:[`ratechange`,`loadstart`]},mediaMuted:{get(e){let{media:t}=e;return t?.muted??!1},set(e,t){let{media:n,options:{noMutedPref:r}={}}=t;if(n){n.muted=e;try{let t=T.localStorage.getItem(`media-chrome-pref-muted`)!==null,i=n.hasAttribute(`muted`);if(r){t&&T.localStorage.removeItem(`media-chrome-pref-muted`);return}if(i&&!t)return;T.localStorage.setItem(`media-chrome-pref-muted`,e?`true`:`false`)}catch(e){console.debug(`Error setting muted pref`,e)}}},mediaEvents:[`volumechange`],stateOwnersUpdateHandlers:[(e,t)=>{let{options:{noMutedPref:n}}=t,{media:r}=t;if(!(!r||r.muted||n))try{let n=T.localStorage.getItem(`media-chrome-pref-muted`)===`true`;qn.mediaMuted.set(n,t),e(n)}catch(e){console.debug(`Error getting muted pref`,e)}}]},mediaLoop:{get(e){let{media:t}=e;return t?.loop},set(e,t){let{media:n}=t;n&&(n.loop=e)},mediaEvents:[`medialooprequest`]},mediaVolume:{get(e){let{media:t}=e;return t?.volume??1},set(e,t){let{media:n,options:{noVolumePref:r}={}}=t;if(n){try{e==null?T.localStorage.removeItem(`media-chrome-pref-volume`):!n.hasAttribute(`muted`)&&!r&&T.localStorage.setItem(`media-chrome-pref-volume`,e.toString())}catch(e){console.debug(`Error setting volume pref`,e)}Number.isFinite(+e)&&(n.volume=+e)}},mediaEvents:[`volumechange`],stateOwnersUpdateHandlers:[(e,t)=>{let{options:{noVolumePref:n}}=t;if(!n)try{let{media:n}=t;if(!n)return;let r=T.localStorage.getItem(`media-chrome-pref-volume`);if(r==null)return;qn.mediaVolume.set(+r,t),e(+r)}catch(e){console.debug(`Error getting volume pref`,e)}}]},mediaVolumeLevel:{get(e){let{media:t}=e;return t?.volume===void 0?`high`:t.muted||t.volume===0?`off`:t.volume<.5?`low`:t.volume<.75?`medium`:`high`},mediaEvents:[`volumechange`]},mediaCurrentTime:{get(e){let{media:t}=e;return t?.currentTime??0},set(e,t){let{media:n}=t;n&&rn(e)&&(n.currentTime=e)},mediaEvents:[`timeupdate`,`loadedmetadata`,`seeking`]},mediaDuration:{get(e){let{media:t,options:{defaultDuration:n}={}}=e;return n&&(!t||!t.duration||Number.isNaN(t.duration)||!Number.isFinite(t.duration))?n:Number.isFinite(t?.duration)?t.duration:NaN},mediaEvents:[`durationchange`,`loadedmetadata`,`emptied`]},mediaLoading:{get(e){let{media:t}=e;return t?.readyState<3},mediaEvents:[`waiting`,`playing`,`emptied`]},mediaSeekable:{get(e){let{media:t}=e;if(!t?.seekable?.length)return;let n=t.seekable.start(0),r=t.seekable.end(t.seekable.length-1);if(n||r)return[Number(n.toFixed(3)),Number(r.toFixed(3))]},mediaEvents:[`loadedmetadata`,`emptied`,`progress`,`seekablechange`]},mediaBuffered:{get(e){let{media:t}=e,n=t?.buffered??[];return Array.from(n).map((e,t)=>[Number(n.start(t).toFixed(3)),Number(n.end(t).toFixed(3))])},mediaEvents:[`progress`,`emptied`]},mediaStreamType:{get(e){let{media:t,options:{defaultStreamType:n}={}}=e,r=[d.LIVE,d.ON_DEMAND].includes(n)?n:void 0;if(!t)return r;let{streamType:i}=t;if(Vn.includes(i))return i===d.UNKNOWN?r:i;let a=t.duration;return a===1/0?d.LIVE:Number.isFinite(a)?d.ON_DEMAND:r},mediaEvents:[`emptied`,`durationchange`,`loadedmetadata`,`streamtypechange`]},mediaTargetLiveWindow:{get(e){let{media:t}=e;if(!t)return NaN;let{targetLiveWindow:n}=t,r=qn.mediaStreamType.get(e);return(n==null||Number.isNaN(n))&&r===d.LIVE?0:n},mediaEvents:[`emptied`,`durationchange`,`loadedmetadata`,`streamtypechange`,`targetlivewindowchange`]},mediaTimeIsLive:{get(e){let{media:t,options:{liveEdgeOffset:n=10}={}}=e;if(!t)return!1;if(typeof t.liveEdgeStart==`number`)return!Number.isNaN(t.liveEdgeStart)&&t.currentTime>=t.liveEdgeStart;if(qn.mediaStreamType.get(e)!==d.LIVE)return!1;let r=t.seekable;if(!r)return!0;if(!r.length)return!1;let i=r.end(r.length-1)-n;return t.currentTime>=i},mediaEvents:[`playing`,`timeupdate`,`progress`,`waiting`,`emptied`]},mediaSubtitlesList:{get(e){return In(e).map(({kind:e,label:t,language:n})=>({kind:e,label:t,language:n}))},mediaEvents:[`loadstart`],textTracksEvents:[`addtrack`,`removetrack`]},mediaSubtitlesShowing:{get(e){return Ln(e).map(({kind:e,label:t,language:n})=>({kind:e,label:t,language:n}))},mediaEvents:[`loadstart`],textTracksEvents:[`addtrack`,`removetrack`,`change`],stateOwnersUpdateHandlers:[(e,t)=>{var n,r;let{media:i,options:a}=t;if(!i)return;let o=e=>{a.defaultSubtitles&&(!e||[s.CAPTIONS,s.SUBTITLES].includes(e?.track?.kind))&&Rn(t,!0)};return i.addEventListener(`loadstart`,o),(n=i.textTracks)==null||n.addEventListener(`addtrack`,o),(r=i.textTracks)==null||r.addEventListener(`removetrack`,o),()=>{var e,t;i.removeEventListener(`loadstart`,o),(e=i.textTracks)==null||e.removeEventListener(`addtrack`,o),(t=i.textTracks)==null||t.removeEventListener(`removetrack`,o)}}]},mediaChaptersCues:{get(e){let{media:t}=e;if(!t)return[];let[n]=hn(t,{kind:s.CHAPTERS});return Array.from(n?.cues??[]).map(({text:e,startTime:t,endTime:n})=>({text:Kn(e),startTime:t,endTime:n}))},mediaEvents:[`loadstart`,`loadedmetadata`],textTracksEvents:[`addtrack`,`removetrack`,`change`],stateOwnersUpdateHandlers:[(e,t)=>{let{media:n}=t;if(!n)return;let r=n.querySelector(`track[kind="chapters"][default][src]`),i=n.shadowRoot?.querySelector(`:is(video,audio) > track[kind="chapters"][default][src]`);return r?.addEventListener(`load`,e),i?.addEventListener(`load`,e),()=>{r?.removeEventListener(`load`,e),i?.removeEventListener(`load`,e)}}]},mediaIsPip:{get(e){let{media:t,documentElement:n}=e;if(!t||!n||!n.pictureInPictureElement)return!1;if(n.pictureInPictureElement===t)return!0;if(n.pictureInPictureElement instanceof HTMLMediaElement)return t.localName?.includes(`-`)?g(t,n.pictureInPictureElement):!1;if(n.pictureInPictureElement.localName.includes(`-`)){let e=n.pictureInPictureElement.shadowRoot;for(;e?.pictureInPictureElement;){if(e.pictureInPictureElement===t)return!0;e=e.pictureInPictureElement?.shadowRoot}}return!1},set(e,t){let{media:n}=t;if(n){if(e){if(!E.pictureInPictureEnabled){console.warn(`MediaChrome: Picture-in-picture is not enabled`);return}if(!n.requestPictureInPicture){console.warn(`MediaChrome: The current media does not support picture-in-picture`);return}let e=()=>{console.warn(`MediaChrome: The media is not ready for picture-in-picture. It must have a readyState > 0.`)};n.requestPictureInPicture().catch(t=>{if(t.code===11){if(!n.src){console.warn(`MediaChrome: The media is not ready for picture-in-picture. It must have a src set.`);return}if(n.readyState===0&&n.preload===`none`){let t=()=>{n.removeEventListener(`loadedmetadata`,r),n.preload=`none`},r=()=>{n.requestPictureInPicture().catch(e),t()};n.addEventListener(`loadedmetadata`,r),n.preload=`metadata`,setTimeout(()=>{n.readyState===0&&e(),t()},1e3)}else throw t}else throw t})}else E.pictureInPictureElement&&E.exitPictureInPicture()}},mediaEvents:[`enterpictureinpicture`,`leavepictureinpicture`]},mediaRenditionList:{get(e){let{media:t}=e;return[...t?.videoRenditions??[]].map(e=>({...e}))},mediaEvents:[`emptied`,`loadstart`],videoRenditionsEvents:[`addrendition`,`removerendition`]},mediaRenditionSelected:{get(e){let{media:t}=e;return t?.videoRenditions?.[t.videoRenditions?.selectedIndex]?.id},set(e,t){let{media:n}=t;if(!n?.videoRenditions){console.warn(`MediaController: Rendition selection not supported by this media.`);return}let r=e,i=Array.prototype.findIndex.call(n.videoRenditions,e=>e.id==r);n.videoRenditions.selectedIndex!=i&&(n.videoRenditions.selectedIndex=i)},mediaEvents:[`emptied`],videoRenditionsEvents:[`addrendition`,`removerendition`,`change`]},mediaAudioTrackList:{get(e){let{media:t}=e;return[...t?.audioTracks??[]]},mediaEvents:[`emptied`,`loadstart`],audioTracksEvents:[`addtrack`,`removetrack`]},mediaAudioTrackEnabled:{get(e){let{media:t}=e;return[...t?.audioTracks??[]].find(e=>e.enabled)?.id},set(e,t){let{media:n}=t;if(!n?.audioTracks){console.warn(`MediaChrome: Audio track selection not supported by this media.`);return}let r=e;for(let e of n.audioTracks)e.enabled=r==e.id},mediaEvents:[`emptied`],audioTracksEvents:[`addtrack`,`removetrack`,`change`]},mediaIsFullscreen:{get(e){return xn(e)},set(e,t,n){var r;e?(gn(t),n.detail&&!t.media?.inert&&((r=t.media)==null||r.focus())):vn(t)},rootEvents:[`fullscreenchange`,`webkitfullscreenchange`],mediaEvents:[`webkitbeginfullscreen`,`webkitendfullscreen`,`webkitpresentationmodechanged`]},mediaIsCasting:{get(e){let{media:t}=e;return!t?.remote||t.remote?.state===`disconnected`?!1:t.remote.state===`connected`},set(e,t){let{media:n}=t;n&&(e&&n.remote?.state!==`disconnected`||(e||n.remote?.state===`connected`)&&(typeof n.remote.prompt==`function`?n.remote.prompt().catch(()=>{}):console.warn(`MediaChrome: Casting is not supported in this environment`)))},remoteEvents:[`connect`,`connecting`,`disconnect`]},mediaIsAirplaying:{get(){return!1},set(e,t){let{media:n}=t;n&&(n.webkitShowPlaybackTargetPicker&&T.WebKitPlaybackTargetAvailabilityEvent?n.webkitShowPlaybackTargetPicker():console.error(`MediaChrome: received a request to select AirPlay but AirPlay is not supported in this environment`))},mediaEvents:[`webkitcurrentplaybacktargetiswirelesschanged`]},mediaFullscreenUnavailable:{get(e){let{media:t}=e;if(!Mn||!jn(t))return u.UNSUPPORTED}},mediaPipUnavailable:{get(e){let{media:t}=e;if(!Nn||!An(t))return u.UNSUPPORTED;if(t?.disablePictureInPicture)return u.UNAVAILABLE}},mediaVolumeUnavailable:{get(e){let{media:t}=e;if(Hn===!1||t?.volume==null)return u.UNSUPPORTED},stateOwnersUpdateHandlers:[e=>{Hn??Un.then(t=>e(t?void 0:u.UNSUPPORTED))}]},mediaCastUnavailable:{get(e,{availability:t=`not-available`}={}){let{media:n}=e;if(!Fn||!n?.remote?.state)return u.UNSUPPORTED;if(t!=null&&t!==`available`)return u.UNAVAILABLE},stateOwnersUpdateHandlers:[(e,t)=>{var n;let{media:r}=t;if(r)return r.disableRemotePlayback||r.hasAttribute(`disableremoteplayback`)||(n=r?.remote)==null||n.watchAvailability(t=>{e({availability:t?`available`:`not-available`})}).catch(t=>{t.name===`NotSupportedError`?e({availability:null}):e({availability:`not-available`})}),()=>{var e;(e=r?.remote)==null||e.cancelWatchAvailability().catch(()=>{})}}]},mediaAirplayUnavailable:{get(e,t){if(!Pn)return u.UNSUPPORTED;if(t?.availability===`not-available`)return u.UNAVAILABLE},mediaEvents:[`webkitplaybacktargetavailabilitychanged`],stateOwnersUpdateHandlers:[(e,t)=>{var n;let{media:r}=t;if(r)return r.disableRemotePlayback||r.hasAttribute(`disableremoteplayback`)||(n=r?.remote)==null||n.watchAvailability(t=>{e({availability:t?`available`:`not-available`})}).catch(t=>{t.name===`NotSupportedError`?e({availability:null}):e({availability:`not-available`})}),()=>{var e;(e=r?.remote)==null||e.cancelWatchAvailability().catch(()=>{})}}]},mediaRenditionUnavailable:{get(e){let{media:t}=e;if(!t?.videoRenditions)return u.UNSUPPORTED;if(!t.videoRenditions?.length)return u.UNAVAILABLE},mediaEvents:[`emptied`,`loadstart`],videoRenditionsEvents:[`addrendition`,`removerendition`]},mediaAudioTrackUnavailable:{get(e){let{media:t}=e;if(!t?.audioTracks)return u.UNSUPPORTED;if((t.audioTracks?.length??0)<=1)return u.UNAVAILABLE},mediaEvents:[`emptied`,`loadstart`],audioTracksEvents:[`addtrack`,`removetrack`]},mediaLang:{get(e){let{options:{mediaLang:t}={}}=e;return t??`en`}}},Jn={[e.MEDIA_PREVIEW_REQUEST](e,t,{detail:n}){let{media:r}=t,i=n??void 0,a,o;if(r&&i!=null){let[e]=hn(r,{kind:s.METADATA,label:`thumbnails`}),t=Array.prototype.find.call(e?.cues??[],(e,t,n)=>t===0?e.endTime>i:t===n.length-1?e.startTime<=i:e.startTime<=i&&e.endTime>i);if(t){let e=/'^(?:[a-z]+:)?\/\//i.test(t.text)?void 0:r?.querySelector(`track[label="thumbnails"]`)?.src,n=new URL(t.text,e);o=new URLSearchParams(n.hash).get(`#xywh`).split(`,`).map(e=>+e),a=n.href}}let c=e.mediaDuration.get(t),l=e.mediaChaptersCues.get(t).find((e,t,n)=>t===n.length-1&&c===e.endTime?e.startTime<=i&&e.endTime>=i:e.startTime<=i&&e.endTime>i)?.text;return n!=null&&l==null&&(l=``),{mediaPreviewTime:i,mediaPreviewImage:a,mediaPreviewCoords:o,mediaPreviewChapter:l}},[e.MEDIA_PAUSE_REQUEST](e,t){e.mediaPaused.set(!0,t)},[e.MEDIA_PLAY_REQUEST](e,t){let n=e.mediaStreamType.get(t)===d.LIVE,r=!t.options?.noAutoSeekToLive,i=e.mediaTargetLiveWindow.get(t)>0;if(n&&r&&!i){let n=e.mediaSeekable.get(t)?.[1];if(n){let r=n-(t.options?.seekToLiveOffset??0);e.mediaCurrentTime.set(r,t)}}e.mediaPaused.set(!1,t)},[e.MEDIA_PLAYBACK_RATE_REQUEST](e,t,{detail:n}){let r=n;e.mediaPlaybackRate.set(r,t)},[e.MEDIA_MUTE_REQUEST](e,t){e.mediaMuted.set(!0,t)},[e.MEDIA_UNMUTE_REQUEST](e,t){e.mediaVolume.get(t)||e.mediaVolume.set(.25,t),e.mediaMuted.set(!1,t)},[e.MEDIA_LOOP_REQUEST](e,t,{detail:n}){let r=!!n;return e.mediaLoop.set(r,t),{mediaLoop:r}},[e.MEDIA_VOLUME_REQUEST](e,t,{detail:n}){let r=n;r&&e.mediaMuted.get(t)&&e.mediaMuted.set(!1,t),e.mediaVolume.set(r,t)},[e.MEDIA_SEEK_REQUEST](e,t,{detail:n}){let r=n;e.mediaCurrentTime.set(r,t)},[e.MEDIA_SEEK_TO_LIVE_REQUEST](e,t){let n=e.mediaSeekable.get(t)?.[1];if(Number.isNaN(Number(n)))return;let r=n-(t.options?.seekToLiveOffset??0);e.mediaCurrentTime.set(r,t)},[e.MEDIA_SHOW_SUBTITLES_REQUEST](e,t,{detail:n}){let{options:r}=t,i=In(t),a=ln(n),o=a[0]?.language;o&&!r.noSubtitlesLangPref&&T.localStorage.setItem(`media-chrome-pref-subtitles-lang`,o),mn(c.SHOWING,i,a)},[e.MEDIA_DISABLE_SUBTITLES_REQUEST](e,t,{detail:n}){let r=In(t),i=n??[];mn(c.DISABLED,r,i)},[e.MEDIA_TOGGLE_SUBTITLES_REQUEST](e,t,{detail:n}){Rn(t,n)},[e.MEDIA_RENDITION_REQUEST](e,t,{detail:n}){let r=n;e.mediaRenditionSelected.set(r,t)},[e.MEDIA_AUDIO_TRACK_REQUEST](e,t,{detail:n}){let r=n;e.mediaAudioTrackEnabled.set(r,t)},[e.MEDIA_ENTER_PIP_REQUEST](e,t){e.mediaIsFullscreen.get(t)&&e.mediaIsFullscreen.set(!1,t),e.mediaIsPip.set(!0,t)},[e.MEDIA_EXIT_PIP_REQUEST](e,t){e.mediaIsPip.set(!1,t)},[e.MEDIA_ENTER_FULLSCREEN_REQUEST](e,t,n){e.mediaIsPip.get(t)&&e.mediaIsPip.set(!1,t),e.mediaIsFullscreen.set(!0,t,n)},[e.MEDIA_EXIT_FULLSCREEN_REQUEST](e,t){e.mediaIsFullscreen.set(!1,t)},[e.MEDIA_ENTER_CAST_REQUEST](e,t){e.mediaIsFullscreen.get(t)&&e.mediaIsFullscreen.set(!1,t),e.mediaIsCasting.set(!0,t)},[e.MEDIA_EXIT_CAST_REQUEST](e,t){e.mediaIsCasting.set(!1,t)},[e.MEDIA_AIRPLAY_REQUEST](e,t){e.mediaIsAirplaying.set(!0,t)}},Yn=({media:e,fullscreenElement:t,documentElement:n,stateMediator:r=qn,requestMap:i=Jn,options:a={},monitorStateOwnersOnlyWithSubscriptions:o=!0})=>{let s=[],c={options:{...a}},l=Object.freeze({mediaPreviewTime:void 0,mediaPreviewImage:void 0,mediaPreviewCoords:void 0,mediaPreviewChapter:void 0}),u=e=>{e!=null&&(zn(e,l)||(l=Object.freeze({...l,...e}),s.forEach(e=>e(l))))},d=()=>{let e=Object.entries(r).reduce((e,[t,{get:n}])=>(e[t]=n(c),e),{});u(e)},f={},p,m=async(e,t)=>{let n=!!p;if(p={...c,...p??{},...e},n)return;await Wn(...Object.values(e));let i=s.length>0&&t===0&&o,a=c.media!==p.media,l=c.media?.textTracks!==p.media?.textTracks,m=c.media?.videoRenditions!==p.media?.videoRenditions,h=c.media?.audioTracks!==p.media?.audioTracks,g=c.media?.remote!==p.media?.remote,_=c.documentElement!==p.documentElement,ee=!!c.media&&(a||i),te=!!c.media?.textTracks&&(l||i),ne=!!c.media?.videoRenditions&&(m||i),re=!!c.media?.audioTracks&&(h||i),v=!!c.media?.remote&&(g||i),ie=!!c.documentElement&&(_||i),ae=ee||te||ne||re||v||ie,y=s.length===0&&t===1&&o,b=!!p.media&&(a||y),x=!!p.media?.textTracks&&(l||y),S=!!p.media?.videoRenditions&&(m||y),C=!!p.media?.audioTracks&&(h||y),w=!!p.media?.remote&&(g||y),oe=!!p.documentElement&&(_||y),se=b||x||S||C||w||oe;ae||se?(Object.entries(r).forEach(([e,{get:t,mediaEvents:n=[],textTracksEvents:r=[],videoRenditionsEvents:i=[],audioTracksEvents:a=[],remoteEvents:o=[],rootEvents:s=[],stateOwnersUpdateHandlers:l=[]}])=>{f[e]||(f[e]={});let d=n=>{let r=t(c,n);u({[e]:r})},m;m=f[e].mediaEvents,n.forEach(t=>{m&&ee&&(c.media.removeEventListener(t,m),f[e].mediaEvents=void 0),b&&(p.media.addEventListener(t,d),f[e].mediaEvents=d)}),m=f[e].textTracksEvents,r.forEach(t=>{var n,r;m&&te&&((n=c.media.textTracks)==null||n.removeEventListener(t,m),f[e].textTracksEvents=void 0),x&&((r=p.media.textTracks)==null||r.addEventListener(t,d),f[e].textTracksEvents=d)}),m=f[e].videoRenditionsEvents,i.forEach(t=>{var n,r;m&&ne&&((n=c.media.videoRenditions)==null||n.removeEventListener(t,m),f[e].videoRenditionsEvents=void 0),S&&((r=p.media.videoRenditions)==null||r.addEventListener(t,d),f[e].videoRenditionsEvents=d)}),m=f[e].audioTracksEvents,a.forEach(t=>{var n,r;m&&re&&((n=c.media.audioTracks)==null||n.removeEventListener(t,m),f[e].audioTracksEvents=void 0),C&&((r=p.media.audioTracks)==null||r.addEventListener(t,d),f[e].audioTracksEvents=d)}),m=f[e].remoteEvents,o.forEach(t=>{var n,r;m&&v&&((n=c.media.remote)==null||n.removeEventListener(t,m),f[e].remoteEvents=void 0),w&&((r=p.media.remote)==null||r.addEventListener(t,d),f[e].remoteEvents=d)}),m=f[e].rootEvents,s.forEach(t=>{m&&ie&&(c.documentElement.removeEventListener(t,m),f[e].rootEvents=void 0),oe&&(p.documentElement.addEventListener(t,d),f[e].rootEvents=d)});let h=f[e].stateOwnersUpdateHandlers;if(h&&ae&&(Array.isArray(h)?h:[h]).forEach(e=>{typeof e==`function`&&e()}),se){let t=l.map(e=>e(d,p)).filter(e=>typeof e==`function`);f[e].stateOwnersUpdateHandlers=t.length===1?t[0]:t}else ae&&(f[e].stateOwnersUpdateHandlers=void 0)}),Object.entries(p).forEach(([e,t])=>{c[e]=t}),d(),p=void 0):(Object.entries(p).forEach(([e,t])=>{c[e]=t}),d(),p=void 0)};return m({media:e,fullscreenElement:t,documentElement:n,options:a}),{dispatch(e){let{type:t,detail:n}=e;i[t]&&l.mediaErrorCode==null?u(i[t](r,c,e)):t===`mediaelementchangerequest`?m({media:n}):t===`fullscreenelementchangerequest`?m({fullscreenElement:n}):t===`documentelementchangerequest`?m({documentElement:n}):t===`optionschangerequest`&&(Object.entries(n??{}).forEach(([e,t])=>{c.options[e]=t}),d())},getState(){return l},subscribe(e){return m({},s.length+1),s.push(e),e(l),()=>{let t=s.indexOf(e);t>=0&&(m({},s.length-1),s.splice(t,1))}}}},Xn=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},I=(e,t,n)=>(Xn(e,t,`read from private field`),n?n.call(e):t.get(e)),L=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},R=(e,t,n,r)=>(Xn(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Zn=(e,t,n)=>(Xn(e,t,`access private method`),n),Qn,$n,z,B,er,tr,nr,rr,ir,ar,or,sr,cr,lr,ur,dr,fr,pr=[`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`Enter`,` `,`f`,`m`,`k`,`c`,`l`,`j`,`>`,`<`,`p`],mr=10,hr=.025,gr=.25,_r=.25,vr=2,V={DEFAULT_SUBTITLES:`defaultsubtitles`,DEFAULT_STREAM_TYPE:`defaultstreamtype`,DEFAULT_DURATION:`defaultduration`,FULLSCREEN_ELEMENT:`fullscreenelement`,HOTKEYS:`hotkeys`,KEYBOARD_BACKWARD_SEEK_OFFSET:`keyboardbackwardseekoffset`,KEYBOARD_FORWARD_SEEK_OFFSET:`keyboardforwardseekoffset`,KEYBOARD_DOWN_VOLUME_STEP:`keyboarddownvolumestep`,KEYBOARD_UP_VOLUME_STEP:`keyboardupvolumestep`,KEYS_USED:`keysused`,LANG:`lang`,LOOP:`loop`,LIVE_EDGE_OFFSET:`liveedgeoffset`,NO_AUTO_SEEK_TO_LIVE:`noautoseektolive`,NO_DEFAULT_STORE:`nodefaultstore`,NO_HOTKEYS:`nohotkeys`,NO_MUTED_PREF:`nomutedpref`,NO_SUBTITLES_LANG_PREF:`nosubtitleslangpref`,NO_VOLUME_PREF:`novolumepref`,SEEK_TO_LIVE_OFFSET:`seektoliveoffset`},yr=class extends lt{constructor(){super(),L(this,ir),L(this,sr),L(this,lr),L(this,dr),this.mediaStateReceivers=[],this.associatedElementSubscriptions=new Map,L(this,Qn,new Qt(this,V.HOTKEYS)),L(this,$n,void 0),L(this,z,void 0),L(this,B,null),L(this,er,void 0),L(this,tr,void 0),L(this,nr,e=>{var t;(t=I(this,z))==null||t.dispatch(e)}),L(this,rr,void 0),L(this,or,e=>{let{key:t,shiftKey:n}=e;n&&(t===`/`||t===`?`)||pr.includes(t)?this.keyboardShortcutHandler(e):this.removeEventListener(`keyup`,I(this,or))}),this.associateElement(this);let e={};R(this,er,t=>{Object.entries(t).forEach(([t,n])=>{if(t in e&&e[t]===n)return;this.propagateMediaState(t,n);let r=t.toLowerCase(),i=new T.CustomEvent(o[r],{composed:!0,detail:n});this.dispatchEvent(i)}),e=t})}static get observedAttributes(){return super.observedAttributes.concat(V.NO_HOTKEYS,V.HOTKEYS,V.DEFAULT_STREAM_TYPE,V.DEFAULT_SUBTITLES,V.DEFAULT_DURATION,V.NO_MUTED_PREF,V.NO_VOLUME_PREF,V.LANG,V.LOOP,V.LIVE_EDGE_OFFSET,V.SEEK_TO_LIVE_OFFSET,V.NO_AUTO_SEEK_TO_LIVE)}get mediaStore(){return I(this,z)}set mediaStore(e){var t;I(this,z)&&((t=I(this,tr))==null||t.call(this),R(this,tr,void 0)),R(this,z,e),!I(this,z)&&!this.hasAttribute(V.NO_DEFAULT_STORE)?Zn(this,ir,ar).call(this):R(this,tr,I(this,z)?.subscribe(I(this,er)))}get fullscreenElement(){return I(this,$n)??this}set fullscreenElement(e){var t;this.hasAttribute(V.FULLSCREEN_ELEMENT)&&this.removeAttribute(V.FULLSCREEN_ELEMENT),R(this,$n,e),(t=I(this,z))==null||t.dispatch({type:`fullscreenelementchangerequest`,detail:this.fullscreenElement})}get defaultSubtitles(){return x(this,V.DEFAULT_SUBTITLES)}set defaultSubtitles(e){S(this,V.DEFAULT_SUBTITLES,e)}get defaultStreamType(){return C(this,V.DEFAULT_STREAM_TYPE)}set defaultStreamType(e){w(this,V.DEFAULT_STREAM_TYPE,e)}get defaultDuration(){return y(this,V.DEFAULT_DURATION)}set defaultDuration(e){b(this,V.DEFAULT_DURATION,e)}get noHotkeys(){return x(this,V.NO_HOTKEYS)}set noHotkeys(e){S(this,V.NO_HOTKEYS,e)}get keysUsed(){return C(this,V.KEYS_USED)}set keysUsed(e){w(this,V.KEYS_USED,e)}get liveEdgeOffset(){return y(this,V.LIVE_EDGE_OFFSET)}set liveEdgeOffset(e){b(this,V.LIVE_EDGE_OFFSET,e)}get noAutoSeekToLive(){return x(this,V.NO_AUTO_SEEK_TO_LIVE)}set noAutoSeekToLive(e){S(this,V.NO_AUTO_SEEK_TO_LIVE,e)}get noVolumePref(){return x(this,V.NO_VOLUME_PREF)}set noVolumePref(e){S(this,V.NO_VOLUME_PREF,e)}get noMutedPref(){return x(this,V.NO_MUTED_PREF)}set noMutedPref(e){S(this,V.NO_MUTED_PREF,e)}get noSubtitlesLangPref(){return x(this,V.NO_SUBTITLES_LANG_PREF)}set noSubtitlesLangPref(e){S(this,V.NO_SUBTITLES_LANG_PREF,e)}get noDefaultStore(){return x(this,V.NO_DEFAULT_STORE)}set noDefaultStore(e){S(this,V.NO_DEFAULT_STORE,e)}get resolvedLang(){return Fe()}attributeChangedCallback(t,n,r){var i,a,o,s,c,l,u,d,f,p;if(super.attributeChangedCallback(t,n,r),t===V.NO_HOTKEYS)r!==n&&r===``?(this.hasAttribute(V.HOTKEYS)&&console.warn("Media Chrome: Both `hotkeys` and `nohotkeys` have been set. All hotkeys will be disabled."),this.disableHotkeys()):r!==n&&r===null&&this.enableHotkeys(),Zn(this,lr,ur).call(this);else if(t===V.HOTKEYS)I(this,Qn).value=r,Zn(this,lr,ur).call(this);else if(t===V.DEFAULT_SUBTITLES&&r!==n)(i=I(this,z))==null||i.dispatch({type:`optionschangerequest`,detail:{defaultSubtitles:this.hasAttribute(V.DEFAULT_SUBTITLES)}});else if(t===V.DEFAULT_STREAM_TYPE)(a=I(this,z))==null||a.dispatch({type:`optionschangerequest`,detail:{defaultStreamType:this.getAttribute(V.DEFAULT_STREAM_TYPE)??void 0}});else if(t===V.LIVE_EDGE_OFFSET&&r!==n)(o=I(this,z))==null||o.dispatch({type:`optionschangerequest`,detail:{liveEdgeOffset:this.hasAttribute(V.LIVE_EDGE_OFFSET)?+this.getAttribute(V.LIVE_EDGE_OFFSET):void 0,seekToLiveOffset:this.hasAttribute(V.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(V.SEEK_TO_LIVE_OFFSET):this.hasAttribute(V.LIVE_EDGE_OFFSET)?+this.getAttribute(V.LIVE_EDGE_OFFSET):void 0}});else if(t===V.SEEK_TO_LIVE_OFFSET&&r!==n)(s=I(this,z))==null||s.dispatch({type:`optionschangerequest`,detail:{seekToLiveOffset:this.hasAttribute(V.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(V.SEEK_TO_LIVE_OFFSET):this.hasAttribute(V.LIVE_EDGE_OFFSET)?+this.getAttribute(V.LIVE_EDGE_OFFSET):void 0}});else if(t===V.NO_AUTO_SEEK_TO_LIVE)(c=I(this,z))==null||c.dispatch({type:`optionschangerequest`,detail:{noAutoSeekToLive:this.hasAttribute(V.NO_AUTO_SEEK_TO_LIVE)}});else if(t===V.FULLSCREEN_ELEMENT){let e=r?this.getRootNode()?.getElementById(r):void 0;R(this,$n,e),(l=I(this,z))==null||l.dispatch({type:`fullscreenelementchangerequest`,detail:this.fullscreenElement})}else t===V.LANG&&r!==n?(Ne(r),(u=I(this,z))==null||u.dispatch({type:`optionschangerequest`,detail:{mediaLang:r}})):t===V.LOOP&&r!==n?(d=I(this,z))==null||d.dispatch({type:e.MEDIA_LOOP_REQUEST,detail:r!=null}):t===V.NO_VOLUME_PREF&&r!==n?(f=I(this,z))==null||f.dispatch({type:`optionschangerequest`,detail:{noVolumePref:this.hasAttribute(V.NO_VOLUME_PREF)}}):t===V.NO_MUTED_PREF&&r!==n&&((p=I(this,z))==null||p.dispatch({type:`optionschangerequest`,detail:{noMutedPref:this.hasAttribute(V.NO_MUTED_PREF)}}))}connectedCallback(){var t,n;this.associateElement(this),!I(this,z)&&!this.hasAttribute(V.NO_DEFAULT_STORE)&&Zn(this,ir,ar).call(this),(t=I(this,z))==null||t.dispatch({type:`documentelementchangerequest`,detail:E}),(n=I(this,z))==null||n.dispatch({type:`fullscreenelementchangerequest`,detail:this.fullscreenElement}),super.connectedCallback(),I(this,z)&&!I(this,tr)&&R(this,tr,I(this,z)?.subscribe(I(this,er))),I(this,rr)!==void 0&&I(this,z)&&this.media&&setTimeout(()=>{var t;this.media?.textTracks?.length&&((t=I(this,z))==null||t.dispatch({type:e.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:I(this,rr)}))},0),this.hasAttribute(V.NO_HOTKEYS)?this.disableHotkeys():this.enableHotkeys()}disconnectedCallback(){var t,n,r,i,a;if((t=super.disconnectedCallback)==null||t.call(this),this.disableHotkeys(),I(this,z)){let t=I(this,z).getState();R(this,rr,!!t.mediaSubtitlesShowing?.length),(n=I(this,z))==null||n.dispatch({type:`fullscreenelementchangerequest`,detail:void 0}),(r=I(this,z))==null||r.dispatch({type:`documentelementchangerequest`,detail:void 0}),(i=I(this,z))==null||i.dispatch({type:e.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:!1})}I(this,tr)&&((a=I(this,tr))==null||a.call(this),R(this,tr,void 0)),this.unassociateElement(this),I(this,B)&&(I(this,B).remove(),R(this,B,null))}mediaSetCallback(e){var t;super.mediaSetCallback(e),(t=I(this,z))==null||t.dispatch({type:`mediaelementchangerequest`,detail:e}),e.hasAttribute(`tabindex`)||(e.tabIndex=-1)}mediaUnsetCallback(e){var t;super.mediaUnsetCallback(e),(t=I(this,z))==null||t.dispatch({type:`mediaelementchangerequest`,detail:void 0})}propagateMediaState(e,t){Ar(this.mediaStateReceivers,e,t)}associateElement(t){if(!t)return;let{associatedElementSubscriptions:n}=this;if(n.has(t))return;let r=jr(t,this.registerMediaStateReceiver.bind(this),this.unregisterMediaStateReceiver.bind(this));Object.values(e).forEach(e=>{t.addEventListener(e,I(this,nr))}),n.set(t,r)}unassociateElement(t){if(!t)return;let{associatedElementSubscriptions:n}=this;n.has(t)&&(n.get(t)(),n.delete(t),Object.values(e).forEach(e=>{t.removeEventListener(e,I(this,nr))}))}registerMediaStateReceiver(e){if(!e)return;let t=this.mediaStateReceivers;t.indexOf(e)>-1||(t.push(e),I(this,z)&&Object.entries(I(this,z).getState()).forEach(([t,n])=>{Ar([e],t,n)}))}unregisterMediaStateReceiver(e){let t=this.mediaStateReceivers,n=t.indexOf(e);n<0||t.splice(n,1)}enableHotkeys(){this.addEventListener(`keydown`,Zn(this,sr,cr))}disableHotkeys(){this.removeEventListener(`keydown`,Zn(this,sr,cr)),this.removeEventListener(`keyup`,I(this,or))}get hotkeys(){return I(this,Qn)}set hotkeys(e){w(this,V.HOTKEYS,e)}keyboardShortcutHandler(t){let n=t.target;if((n.getAttribute(V.KEYS_USED)?.split(` `)??n?.keysUsed??[]).map(e=>e===`Space`?` `:e).filter(Boolean).includes(t.key))return;let r,i,a;if(!I(this,Qn).contains(zt(t.key))&&(!t.shiftKey||t.key!==`/`&&t.key!==`?`||!I(this,Qn).contains(`noshift+/`)))switch(t.key){case` `:case`k`:r=I(this,z).getState().mediaPaused?e.MEDIA_PLAY_REQUEST:e.MEDIA_PAUSE_REQUEST,this.dispatchEvent(new T.CustomEvent(r,{composed:!0,bubbles:!0}));break;case`m`:r=this.mediaStore.getState().mediaVolumeLevel===`off`?e.MEDIA_UNMUTE_REQUEST:e.MEDIA_MUTE_REQUEST,this.dispatchEvent(new T.CustomEvent(r,{composed:!0,bubbles:!0}));break;case`f`:r=this.mediaStore.getState().mediaIsFullscreen?e.MEDIA_EXIT_FULLSCREEN_REQUEST:e.MEDIA_ENTER_FULLSCREEN_REQUEST,this.dispatchEvent(new T.CustomEvent(r,{composed:!0,bubbles:!0}));break;case`c`:this.dispatchEvent(new T.CustomEvent(e.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}));break;case`ArrowLeft`:case`j`:{let t=this.hasAttribute(V.KEYBOARD_BACKWARD_SEEK_OFFSET)?+this.getAttribute(V.KEYBOARD_BACKWARD_SEEK_OFFSET):mr;i=Math.max((this.mediaStore.getState().mediaCurrentTime??0)-t,0),a=new T.CustomEvent(e.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:i}),this.dispatchEvent(a);break}case`ArrowRight`:case`l`:{let t=this.hasAttribute(V.KEYBOARD_FORWARD_SEEK_OFFSET)?+this.getAttribute(V.KEYBOARD_FORWARD_SEEK_OFFSET):mr;i=Math.max((this.mediaStore.getState().mediaCurrentTime??0)+t,0),a=new T.CustomEvent(e.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:i}),this.dispatchEvent(a);break}case`ArrowUp`:{let t=this.hasAttribute(V.KEYBOARD_UP_VOLUME_STEP)?+this.getAttribute(V.KEYBOARD_UP_VOLUME_STEP):hr;i=Math.min((this.mediaStore.getState().mediaVolume??1)+t,1),a=new T.CustomEvent(e.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:i}),this.dispatchEvent(a);break}case`ArrowDown`:{let t=this.hasAttribute(V.KEYBOARD_DOWN_VOLUME_STEP)?+this.getAttribute(V.KEYBOARD_DOWN_VOLUME_STEP):hr;i=Math.max((this.mediaStore.getState().mediaVolume??1)-t,0),a=new T.CustomEvent(e.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:i}),this.dispatchEvent(a);break}case`<`:{let t=this.mediaStore.getState().mediaPlaybackRate??1;i=Math.max(t-gr,_r).toFixed(2),a=new T.CustomEvent(e.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:i}),this.dispatchEvent(a);break}case`>`:{let t=this.mediaStore.getState().mediaPlaybackRate??1;i=Math.min(t+gr,vr).toFixed(2),a=new T.CustomEvent(e.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:i}),this.dispatchEvent(a);break}case`/`:case`?`:t.shiftKey&&Zn(this,dr,fr).call(this);break;case`p`:r=this.mediaStore.getState().mediaIsPip?e.MEDIA_EXIT_PIP_REQUEST:e.MEDIA_ENTER_PIP_REQUEST,a=new T.CustomEvent(r,{composed:!0,bubbles:!0}),this.dispatchEvent(a)}}};Qn=new WeakMap,$n=new WeakMap,z=new WeakMap,B=new WeakMap,er=new WeakMap,tr=new WeakMap,nr=new WeakMap,rr=new WeakMap,ir=new WeakSet,ar=function(){this.mediaStore=Yn({media:this.media,fullscreenElement:this.fullscreenElement,options:{defaultSubtitles:this.hasAttribute(V.DEFAULT_SUBTITLES),defaultDuration:this.hasAttribute(V.DEFAULT_DURATION)?+this.getAttribute(V.DEFAULT_DURATION):void 0,defaultStreamType:this.getAttribute(V.DEFAULT_STREAM_TYPE)??void 0,liveEdgeOffset:this.hasAttribute(V.LIVE_EDGE_OFFSET)?+this.getAttribute(V.LIVE_EDGE_OFFSET):void 0,seekToLiveOffset:this.hasAttribute(V.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(V.SEEK_TO_LIVE_OFFSET):this.hasAttribute(V.LIVE_EDGE_OFFSET)?+this.getAttribute(V.LIVE_EDGE_OFFSET):void 0,noAutoSeekToLive:this.hasAttribute(V.NO_AUTO_SEEK_TO_LIVE),noVolumePref:this.hasAttribute(V.NO_VOLUME_PREF),noMutedPref:this.hasAttribute(V.NO_MUTED_PREF),noSubtitlesLangPref:this.hasAttribute(V.NO_SUBTITLES_LANG_PREF)}})},or=new WeakMap,sr=new WeakSet,cr=function(e){let{metaKey:t,altKey:n,ctrlKey:r,key:i,shiftKey:a}=e,o=a&&(i===`/`||i===`?`);if(o&&I(this,B)?.open||t||n||r||!o&&!pr.includes(i)){this.removeEventListener(`keyup`,I(this,or));return}let s=e.target,c=s instanceof HTMLElement&&(s.tagName.toLowerCase()===`media-volume-range`||s.tagName.toLowerCase()===`media-time-range`);[` `,`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`].includes(i)&&!I(this,Qn).contains(zt(i))&&!c&&e.preventDefault(),this.addEventListener(`keyup`,I(this,or),{once:!0})},lr=new WeakSet,ur=function(){I(this,B)&&(I(this,B).hotkeys=I(this,Qn).value||void 0,(this.noHotkeys||I(this,Qn).contains(`noshift+/`))&&(I(this,B).open=!1))},dr=new WeakSet,fr=function(){I(this,B)||(R(this,B,E.createElement(`media-keyboard-shortcuts-dialog`)),Zn(this,lr,ur).call(this),this.appendChild(I(this,B))),I(this,B).open=!0};var br=Object.values(i),xr=Object.values(n),Sr=e=>{var n;let{observedAttributes:r}=e.constructor;!r&&e.nodeName?.includes(`-`)&&(T.customElements.upgrade(e),{observedAttributes:r}=e.constructor);let i=((n=(e?.getAttribute)?.call(e,t.MEDIA_CHROME_ATTRIBUTES))?.split)?.call(n,/\s+/);return Array.isArray(r||i)?(r||i).filter(e=>br.includes(e)):[]},Cr=e=>(e.nodeName?.includes(`-`)&&T.customElements.get(e.nodeName?.toLowerCase())&&!(e instanceof T.customElements.get(e.nodeName.toLowerCase()))&&T.customElements.upgrade(e),xr.some(t=>t in e)),wr=e=>Cr(e)||!!Sr(e).length,Tr=e=>(e?.join)?.call(e,`:`),Er={[i.MEDIA_SUBTITLES_LIST]:dn,[i.MEDIA_SUBTITLES_SHOWING]:dn,[i.MEDIA_SEEKABLE]:Tr,[i.MEDIA_BUFFERED]:e=>e?.map(Tr).join(` `),[i.MEDIA_PREVIEW_COORDS]:e=>e?.join(` `),[i.MEDIA_RENDITION_LIST]:$t,[i.MEDIA_AUDIO_TRACK_LIST]:tn},Dr=async(e,t,n)=>{if(e.isConnected||await an(0),typeof n==`boolean`||n==null)return S(e,t,n);if(typeof n==`number`)return b(e,t,n);if(typeof n==`string`)return w(e,t,n);if(Array.isArray(n)&&!n.length)return e.removeAttribute(t);let r=Er[t]?.call(Er,n)??n;return e.setAttribute(t,r)},Or=e=>!!e.closest?.call(e,`*[slot="media"]`),kr=(e,t)=>{if(Or(e))return;let n=(e,t)=>{wr(e)&&t(e);let{children:n=[]}=e??{},r=e?.shadowRoot?.children??[];[...n,...r].forEach(e=>kr(e,t))},r=e?.nodeName.toLowerCase();r.includes(`-`)&&!wr(e)?T.customElements.whenDefined(r).then(()=>{n(e,t)}):n(e,t)},Ar=(e,t,n)=>{e.forEach(e=>{if(t in e){e[t]=n;return}let r=Sr(e),i=t.toLowerCase();r.includes(i)&&Dr(e,i,n)})},jr=(n,r,i)=>{kr(n,r);let a=e=>{r(e?.composedPath()[0]??e.target)},o=e=>{i(e?.composedPath()[0]??e.target)};n.addEventListener(e.REGISTER_MEDIA_STATE_RECEIVER,a),n.addEventListener(e.UNREGISTER_MEDIA_STATE_RECEIVER,o);let s=e=>{e.forEach(e=>{let{addedNodes:n=[],removedNodes:a=[],type:o,target:s,attributeName:c}=e;o===`childList`?(Array.prototype.forEach.call(n,e=>kr(e,r)),Array.prototype.forEach.call(a,e=>kr(e,i))):o===`attributes`&&c===t.MEDIA_CHROME_ATTRIBUTES&&(wr(s)?r(s):i(s))})},c=[],l=e=>{let t=e.target;t.name!==`media`&&(c.forEach(e=>kr(e,i)),c=[...t.assignedElements({flatten:!0})],c.forEach(e=>kr(e,r)))};n.addEventListener(`slotchange`,l);let u=new MutationObserver(s);return u.observe(n,{childList:!0,attributes:!0,subtree:!0}),()=>{kr(n,i),n.removeEventListener(`slotchange`,l),u.disconnect(),n.removeEventListener(e.REGISTER_MEDIA_STATE_RECEIVER,a),n.removeEventListener(e.UNREGISTER_MEDIA_STATE_RECEIVER,o)}};T.customElements.get(`media-controller`)||T.customElements.define(`media-controller`,yr);var Mr={PLACEMENT:`placement`,BOUNDS:`bounds`},Nr=class extends T.HTMLElement{constructor(){if(super(),this.updateXOffset=()=>{if(!ne(this,{checkOpacity:!1,checkVisibilityCSS:!1}))return;let e=this.placement;if(e===`left`||e===`right`){this.style.removeProperty(`--media-tooltip-offset-x`);return}let t=getComputedStyle(this),n=_(this,`#`+this.bounds)??m(this);if(!n)return;let{x:r,width:i}=n.getBoundingClientRect(),{x:a,width:o}=this.getBoundingClientRect(),s=a+o,c=r+i,l=t.getPropertyValue(`--media-tooltip-offset-x`),u=l?parseFloat(l.replace(`px`,``)):0,d=t.getPropertyValue(`--media-tooltip-container-margin`),f=d?parseFloat(d.replace(`px`,``)):0,p=a-r+u-f,h=s-c+u+f;p<0?this.style.setProperty(`--media-tooltip-offset-x`,`${p}px`):h>0?this.style.setProperty(`--media-tooltip-offset-x`,`${h}px`):this.style.removeProperty(`--media-tooltip-offset-x`)},!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=p(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}if(this.arrowEl=this.shadowRoot.querySelector(`#arrow`),Object.prototype.hasOwnProperty.call(this,`placement`)){let e=this.placement;delete this.placement,this.placement=e}}static get observedAttributes(){return[Mr.PLACEMENT,Mr.BOUNDS]}get placement(){return C(this,Mr.PLACEMENT)}set placement(e){w(this,Mr.PLACEMENT,e)}get bounds(){return C(this,Mr.BOUNDS)}set bounds(e){w(this,Mr.BOUNDS,e)}};Nr.shadowRootOptions={mode:`open`},Nr.getTemplateHTML=function(e){return`
    <style>
      :host {
        --_tooltip-background-color: var(--media-tooltip-background-color, var(--media-secondary-color, rgba(20, 20, 30, .7)));
        --_tooltip-background: var(--media-tooltip-background, var(--_tooltip-background-color));
        --_tooltip-arrow-half-width: calc(var(--media-tooltip-arrow-width, 12px) / 2);
        --_tooltip-arrow-height: var(--media-tooltip-arrow-height, 5px);
        --_tooltip-arrow-background: var(--media-tooltip-arrow-color, var(--_tooltip-background-color));
        position: relative;
        pointer-events: none;
        display: var(--media-tooltip-display, inline-flex);
        justify-content: center;
        align-items: center;
        box-sizing: border-box;
        z-index: var(--media-tooltip-z-index, 1);
        background: var(--_tooltip-background);
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        font: var(--media-font,
          var(--media-font-weight, 400)
          var(--media-font-size, 13px) /
          var(--media-text-content-height, var(--media-control-height, 18px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        padding: var(--media-tooltip-padding, .35em .7em);
        border: var(--media-tooltip-border, none);
        border-radius: var(--media-tooltip-border-radius, 5px);
        filter: var(--media-tooltip-filter, drop-shadow(0 0 4px rgba(0, 0, 0, .2)));
        white-space: var(--media-tooltip-white-space, nowrap);
      }

      :host([hidden]) {
        display: none;
      }

      img, svg {
        display: inline-block;
      }

      #arrow {
        position: absolute;
        width: 0px;
        height: 0px;
        border-style: solid;
        display: var(--media-tooltip-arrow-display, block);
      }

      :host(:not([placement])),
      :host([placement="top"]) {
        position: absolute;
        bottom: calc(100% + var(--media-tooltip-distance, 12px));
        left: 50%;
        transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
      }
      :host(:not([placement])) #arrow,
      :host([placement="top"]) #arrow {
        top: 100%;
        left: 50%;
        border-width: var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width);
        border-color: var(--_tooltip-arrow-background) transparent transparent transparent;
        transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
      }

      :host([placement="right"]) {
        position: absolute;
        left: calc(100% + var(--media-tooltip-distance, 12px));
        top: 50%;
        transform: translate(0, -50%);
      }
      :host([placement="right"]) #arrow {
        top: 50%;
        right: 100%;
        border-width: var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width) 0;
        border-color: transparent var(--_tooltip-arrow-background) transparent transparent;
        transform: translate(0, -50%);
      }

      :host([placement="bottom"]) {
        position: absolute;
        top: calc(100% + var(--media-tooltip-distance, 12px));
        left: 50%;
        transform: translate(calc(-50% - var(--media-tooltip-offset-x, 0px)), 0);
      }
      :host([placement="bottom"]) #arrow {
        bottom: 100%;
        left: 50%;
        border-width: 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height) var(--_tooltip-arrow-half-width);
        border-color: transparent transparent var(--_tooltip-arrow-background) transparent;
        transform: translate(calc(-50% + var(--media-tooltip-offset-x, 0px)), 0);
      }

      :host([placement="left"]) {
        position: absolute;
        right: calc(100% + var(--media-tooltip-distance, 12px));
        top: 50%;
        transform: translate(0, -50%);
      }
      :host([placement="left"]) #arrow {
        top: 50%;
        left: 100%;
        border-width: var(--_tooltip-arrow-half-width) 0 var(--_tooltip-arrow-half-width) var(--_tooltip-arrow-height);
        border-color: transparent transparent transparent var(--_tooltip-arrow-background);
        transform: translate(0, -50%);
      }
      
      :host([placement="none"]) #arrow {
        display: none;
      }
    </style>
    <slot></slot>
    <div id="arrow"></div>
  `},T.customElements.get(`media-tooltip`)||T.customElements.define(`media-tooltip`,Nr);var Pr=Nr,Fr=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},H=(e,t,n)=>(Fr(e,t,`read from private field`),n?n.call(e):t.get(e)),Ir=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Lr=(e,t,n,r)=>(Fr(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Rr=(e,t,n)=>(Fr(e,t,`access private method`),n),zr,Br,Vr,Hr,Ur,Wr,Gr,Kr,qr,Jr={TOOLTIP_PLACEMENT:`tooltipplacement`,DISABLED:`disabled`,NO_TOOLTIP:`notooltip`},Yr=class extends T.HTMLElement{constructor(){if(super(),Ir(this,Vr),Ir(this,Kr),Ir(this,zr,void 0),this.preventClick=!1,this.tooltipEl=null,Ir(this,Br,e=>{this.preventClick||this.handleClick(e),setTimeout(H(this,Ur),0)}),Ir(this,Ur,()=>{var e,t;(t=(e=this.tooltipEl)?.updateXOffset)==null||t.call(e)}),Ir(this,Wr,e=>{let{key:t}=e;this.keysUsed.includes(t)?this.preventClick||this.handleClick(e):this.removeEventListener(`keyup`,H(this,Wr))}),Ir(this,Gr,e=>{let{metaKey:t,altKey:n,key:r}=e;t||n||!this.keysUsed.includes(r)?this.removeEventListener(`keyup`,H(this,Wr)):this.addEventListener(`keyup`,H(this,Wr),{once:!0})}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=p(this.attributes),t=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(t):this.shadowRoot.innerHTML=t}this.tooltipEl=this.shadowRoot.querySelector(`media-tooltip`)}static get observedAttributes(){return[`disabled`,Jr.TOOLTIP_PLACEMENT,t.MEDIA_CONTROLLER,i.MEDIA_LANG]}enable(){this.addEventListener(`click`,H(this,Br)),this.addEventListener(`keydown`,H(this,Gr)),this.tabIndex=0}disable(){this.removeEventListener(`click`,H(this,Br)),this.removeEventListener(`keydown`,H(this,Gr)),this.removeEventListener(`keyup`,H(this,Wr)),this.tabIndex=-1}attributeChangedCallback(e,n,r){var a,o,s,c;e===t.MEDIA_CONTROLLER?(n&&((o=(a=H(this,zr))?.unassociateElement)==null||o.call(a,this),Lr(this,zr,null)),r&&this.isConnected&&(Lr(this,zr,this.getRootNode()?.getElementById(r)),(c=(s=H(this,zr))?.associateElement)==null||c.call(s,this))):e===`disabled`&&r!==n?r==null?this.enable():this.disable():e===Jr.TOOLTIP_PLACEMENT&&this.tooltipEl&&r!==n?this.tooltipEl.placement=r:e===i.MEDIA_LANG&&(this.shadowRoot.querySelector(`slot[name="tooltip-content"]`).innerHTML=this.constructor.getTooltipContentHTML()),Rr(this,Vr,Hr).call(this)&&H(this,Ur).call(this)}connectedCallback(){var e,n;let{style:r}=v(this.shadowRoot,`:host`);r.setProperty(`display`,`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),this.hasAttribute(`disabled`)?this.disable():this.enable(),this.setAttribute(`role`,`button`);let i=this.getAttribute(t.MEDIA_CONTROLLER);i&&(Lr(this,zr,this.getRootNode()?.getElementById(i)),(n=(e=H(this,zr))?.associateElement)==null||n.call(e,this)),T.customElements.whenDefined(`media-tooltip`).then(()=>Rr(this,Kr,qr).call(this))}disconnectedCallback(){var e,t;this.disable(),(t=(e=H(this,zr))?.unassociateElement)==null||t.call(e,this),Lr(this,zr,null),this.removeEventListener(`mouseenter`,H(this,Ur)),this.removeEventListener(`focus`,H(this,Ur)),this.removeEventListener(`click`,H(this,Br))}get keysUsed(){return[`Enter`,` `]}get tooltipPlacement(){return C(this,Jr.TOOLTIP_PLACEMENT)}set tooltipPlacement(e){w(this,Jr.TOOLTIP_PLACEMENT,e)}get mediaController(){return C(this,t.MEDIA_CONTROLLER)}set mediaController(e){w(this,t.MEDIA_CONTROLLER,e)}get disabled(){return x(this,Jr.DISABLED)}set disabled(e){S(this,Jr.DISABLED,e)}get noTooltip(){return x(this,Jr.NO_TOOLTIP)}set noTooltip(e){S(this,Jr.NO_TOOLTIP,e)}handleClick(e){}};zr=new WeakMap,Br=new WeakMap,Vr=new WeakSet,Hr=function(){try{return this.matches(`:hover, :focus-visible`)}catch{return this.matches(`:hover, :focus`)}},Ur=new WeakMap,Wr=new WeakMap,Gr=new WeakMap,Kr=new WeakSet,qr=function(){this.addEventListener(`mouseenter`,H(this,Ur)),this.addEventListener(`focus`,H(this,Ur)),this.addEventListener(`click`,H(this,Br));let e=this.tooltipPlacement;e&&this.tooltipEl&&(this.tooltipEl.placement=e)},Yr.shadowRootOptions={mode:`open`},Yr.getTemplateHTML=function(e,t={}){return`
    <style>
      :host {
        position: relative;
        font: var(--media-font,
          var(--media-font-weight, bold)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        padding: var(--media-button-padding, var(--media-control-padding, 10px));
        justify-content: var(--media-button-justify-content, center);
        display: inline-flex;
        align-items: center;
        vertical-align: middle;
        box-sizing: border-box;
        transition: background .15s linear;
        pointer-events: auto;
        cursor: var(--media-cursor, pointer);
        -webkit-tap-highlight-color: transparent;
      }

      
      :host(:focus-visible) {
        box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: 0;
      }
      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgba(50 50 70 / .7));
      }

      slot[name="icon"] {
        display: inline-flex;
        align-items: center;
      }

      svg, img, ::slotted(svg), ::slotted(img) {
        width: var(--media-button-icon-width);
        height: var(--media-button-icon-height, var(--media-control-height, 24px));
        transform: var(--media-button-icon-transform);
        transition: var(--media-button-icon-transition);
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        vertical-align: middle;
        max-width: 100%;
        max-height: 100%;
        min-width: 100%;
      }

      media-tooltip {
        
        max-width: 0;
        overflow-x: clip;
        opacity: 0;
        transition: opacity .3s, max-width 0s 9s;
      }

      :host(:hover) media-tooltip,
      :host(:focus-visible) media-tooltip {
        max-width: 100vw;
        opacity: 1;
        transition: opacity .3s;
      }

      :host([notooltip]) slot[name="tooltip"] {
        display: none;
      }
    </style>

    ${this.getSlotTemplateHTML(e,t)}

    <slot name="tooltip">
      <media-tooltip part="tooltip" aria-hidden="true">
        <template shadowrootmode="${Pr.shadowRootOptions.mode}">
          ${Pr.getTemplateHTML({})}
        </template>
        <slot name="tooltip-content">
          ${this.getTooltipContentHTML(e)}
        </slot>
      </media-tooltip>
    </slot>
  `},Yr.getSlotTemplateHTML=function(e,t){return`
    <slot></slot>
  `},Yr.getTooltipContentHTML=function(){return``},T.customElements.get(`media-chrome-button`)||T.customElements.define(`media-chrome-button`,Yr);var Xr=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Zr=(e,t,n)=>(Xr(e,t,`read from private field`),n?n.call(e):t.get(e)),Qr=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},$r=(e,t,n,r)=>(Xr(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),ei,ti=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M16 3v2.5h3.5V9H22V3h-6ZM4 9h2.5V5.5H10V3H4v6Zm15.5 9.5H16V21h6v-6h-2.5v3.5ZM6.5 15H4v6h6v-2.5H6.5V15Z"/>
</svg>`,ni=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M18.5 6.5V3H16v6h6V6.5h-3.5ZM16 21h2.5v-3.5H22V15h-6v6ZM4 17.5h3.5V21H10v-6H4v2.5Zm3.5-11H4V9h6V3H7.5v3.5Z"/>
</svg>`,ri=e=>{let t=e.mediaIsFullscreen?k(`exit fullscreen mode`):k(`enter fullscreen mode`);e.setAttribute(`aria-label`,t)},ii=class extends Yr{constructor(){super(...arguments),Qr(this,ei,null)}static get observedAttributes(){return[...super.observedAttributes,i.MEDIA_IS_FULLSCREEN,i.MEDIA_FULLSCREEN_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),ri(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===i.MEDIA_IS_FULLSCREEN&&ri(this)}get mediaFullscreenUnavailable(){return C(this,i.MEDIA_FULLSCREEN_UNAVAILABLE)}set mediaFullscreenUnavailable(e){w(this,i.MEDIA_FULLSCREEN_UNAVAILABLE,e)}get mediaIsFullscreen(){return x(this,i.MEDIA_IS_FULLSCREEN)}set mediaIsFullscreen(e){S(this,i.MEDIA_IS_FULLSCREEN,e)}handleClick(t){$r(this,ei,t);let n=Zr(this,ei)instanceof PointerEvent,r=this.mediaIsFullscreen?new T.CustomEvent(e.MEDIA_EXIT_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0}):new T.CustomEvent(e.MEDIA_ENTER_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0,detail:n});this.dispatchEvent(r)}};ei=new WeakMap,ii.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${i.MEDIA_IS_FULLSCREEN}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      
      :host(:not([${i.MEDIA_IS_FULLSCREEN}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${i.MEDIA_IS_FULLSCREEN}]) slot[name=tooltip-enter],
      :host(:not([${i.MEDIA_IS_FULLSCREEN}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${ti}</slot>
      <slot name="exit">${ni}</slot>
    </slot>
  `},ii.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${k(`Enter fullscreen mode`)}</slot>
    <slot name="tooltip-exit">${k(`Exit fullscreen mode`)}</slot>
  `},T.customElements.get(`media-fullscreen-button`)||T.customElements.define(`media-fullscreen-button`,ii);var ai=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},oi=(e,t,n)=>(ai(e,t,`read from private field`),n?n.call(e):t.get(e)),si=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},ci=(e,t,n,r)=>(ai(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),li,ui,di={LOADING_DELAY:`loadingdelay`,NO_AUTOHIDE:`noautohide`},fi=500,pi=`
<svg aria-hidden="true" viewBox="0 0 100 100">
  <path d="M73,50c0-12.7-10.3-23-23-23S27,37.3,27,50 M30.9,50c0-10.5,8.5-19.1,19.1-19.1S69.1,39.5,69.1,50">
    <animateTransform
       attributeName="transform"
       attributeType="XML"
       type="rotate"
       dur="1s"
       from="0 50 50"
       to="360 50 50"
       repeatCount="indefinite" />
  </path>
</svg>
`,mi=class extends T.HTMLElement{constructor(){if(super(),si(this,li,void 0),si(this,ui,fi),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=p(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[t.MEDIA_CONTROLLER,i.MEDIA_PAUSED,i.MEDIA_LOADING,di.LOADING_DELAY]}attributeChangedCallback(e,n,r){var i,a,o,s;e===di.LOADING_DELAY&&n!==r?this.loadingDelay=Number(r):e===t.MEDIA_CONTROLLER&&(n&&((a=(i=oi(this,li))?.unassociateElement)==null||a.call(i,this),ci(this,li,null)),r&&this.isConnected&&(ci(this,li,this.getRootNode()?.getElementById(r)),(s=(o=oi(this,li))?.associateElement)==null||s.call(o,this)))}connectedCallback(){var e,n;let r=this.getAttribute(t.MEDIA_CONTROLLER);r&&(ci(this,li,this.getRootNode()?.getElementById(r)),(n=(e=oi(this,li))?.associateElement)==null||n.call(e,this))}disconnectedCallback(){var e,t;(t=(e=oi(this,li))?.unassociateElement)==null||t.call(e,this),ci(this,li,null)}get loadingDelay(){return oi(this,ui)}set loadingDelay(e){ci(this,ui,e);let{style:t}=v(this.shadowRoot,`:host`);t.setProperty(`--_loading-indicator-delay`,`var(--media-loading-indicator-transition-delay, ${e}ms)`)}get mediaPaused(){return x(this,i.MEDIA_PAUSED)}set mediaPaused(e){S(this,i.MEDIA_PAUSED,e)}get mediaLoading(){return x(this,i.MEDIA_LOADING)}set mediaLoading(e){S(this,i.MEDIA_LOADING,e)}get mediaController(){return C(this,t.MEDIA_CONTROLLER)}set mediaController(e){w(this,t.MEDIA_CONTROLLER,e)}get noAutohide(){return x(this,di.NO_AUTOHIDE)}set noAutohide(e){S(this,di.NO_AUTOHIDE,e)}};li=new WeakMap,ui=new WeakMap,mi.shadowRootOptions={mode:`open`},mi.getTemplateHTML=function(e){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-loading-indicator-display, inline-block));
        vertical-align: middle;
        box-sizing: border-box;
        --_loading-indicator-delay: var(--media-loading-indicator-transition-delay, ${fi}ms);
      }

      #status {
        color: rgba(0,0,0,0);
        width: 0px;
        height: 0px;
      }

      :host slot[name=icon] > *,
      :host ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 0);
        transition: opacity 0.15s;
      }

      :host([${i.MEDIA_LOADING}]:not([${i.MEDIA_PAUSED}])) slot[name=icon] > *,
      :host([${i.MEDIA_LOADING}]:not([${i.MEDIA_PAUSED}])) ::slotted([slot=icon]) {
        opacity: var(--media-loading-indicator-opacity, 1);
        transition: opacity 0.15s var(--_loading-indicator-delay);
      }

      :host #status {
        visibility: var(--media-loading-indicator-opacity, hidden);
        transition: visibility 0.15s;
      }

      :host([${i.MEDIA_LOADING}]:not([${i.MEDIA_PAUSED}])) #status {
        visibility: var(--media-loading-indicator-opacity, visible);
        transition: visibility 0.15s var(--_loading-indicator-delay);
      }

      svg, img, ::slotted(svg), ::slotted(img) {
        width: var(--media-loading-indicator-icon-width);
        height: var(--media-loading-indicator-icon-height, 100px);
        fill: var(--media-icon-color, var(--media-primary-color, rgb(238 238 238)));
        vertical-align: middle;
      }
    </style>

    <slot name="icon">${pi}</slot>
    <div id="status" role="status" aria-live="polite">${k(`media loading`)}</div>
  `},T.customElements.get(`media-loading-indicator`)||T.customElements.define(`media-loading-indicator`,mi);var hi=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M16.5 12A4.5 4.5 0 0 0 14 8v2.18l2.45 2.45a4.22 4.22 0 0 0 .05-.63Zm2.5 0a6.84 6.84 0 0 1-.54 2.64L20 16.15A8.8 8.8 0 0 0 21 12a9 9 0 0 0-7-8.77v2.06A7 7 0 0 1 19 12ZM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25A6.92 6.92 0 0 1 14 18.7v2.06A9 9 0 0 0 17.69 19l2 2.05L21 19.73l-9-9L4.27 3ZM12 4 9.91 6.09 12 8.18V4Z"/>
</svg>`,gi=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4Z"/>
</svg>`,_i=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4ZM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54Z"/>
</svg>`,vi=e=>{let t=e.mediaVolumeLevel===`off`?k(`unmute`):k(`mute`);e.setAttribute(`aria-label`,t)},yi=class extends Yr{static get observedAttributes(){return[...super.observedAttributes,i.MEDIA_VOLUME_LEVEL]}connectedCallback(){super.connectedCallback(),vi(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===i.MEDIA_VOLUME_LEVEL&&vi(this)}get mediaVolumeLevel(){return C(this,i.MEDIA_VOLUME_LEVEL)}set mediaVolumeLevel(e){w(this,i.MEDIA_VOLUME_LEVEL,e)}handleClick(){let t=this.mediaVolumeLevel===`off`?e.MEDIA_UNMUTE_REQUEST:e.MEDIA_MUTE_REQUEST;this.dispatchEvent(new T.CustomEvent(t,{composed:!0,bubbles:!0}))}};yi.getSlotTemplateHTML=function(e){return`
    <style>
      :host(:not([${i.MEDIA_VOLUME_LEVEL}])) slot[name=icon] slot:not([name=high]),
      :host([${i.MEDIA_VOLUME_LEVEL}=high]) slot[name=icon] slot:not([name=high]) {
        display: none !important;
      }

      :host([${i.MEDIA_VOLUME_LEVEL}=off]) slot[name=icon] slot:not([name=off]) {
        display: none !important;
      }

      :host([${i.MEDIA_VOLUME_LEVEL}=low]) slot[name=icon] slot:not([name=low]) {
        display: none !important;
      }

      :host([${i.MEDIA_VOLUME_LEVEL}=medium]) slot[name=icon] slot:not([name=medium]) {
        display: none !important;
      }

      :host(:not([${i.MEDIA_VOLUME_LEVEL}=off])) slot[name=tooltip-unmute],
      :host([${i.MEDIA_VOLUME_LEVEL}=off]) slot[name=tooltip-mute] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="off">${hi}</slot>
      <slot name="low">${gi}</slot>
      <slot name="medium">${gi}</slot>
      <slot name="high">${_i}</slot>
    </slot>
  `},yi.getTooltipContentHTML=function(){return`
    <slot name="tooltip-mute">${k(`Mute`)}</slot>
    <slot name="tooltip-unmute">${k(`Unmute`)}</slot>
  `},T.customElements.get(`media-mute-button`)||T.customElements.define(`media-mute-button`,yi);var bi=`<svg aria-hidden="true" viewBox="0 0 28 24">
  <path d="M24 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h20a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1Zm-1 16H5V5h18v14Zm-3-8h-7v5h7v-5Z"/>
</svg>`,xi=e=>{let t=e.mediaIsPip?k(`exit picture in picture mode`):k(`enter picture in picture mode`);e.setAttribute(`aria-label`,t)},Si=class extends Yr{static get observedAttributes(){return[...super.observedAttributes,i.MEDIA_IS_PIP,i.MEDIA_PIP_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),xi(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===i.MEDIA_IS_PIP&&xi(this)}get mediaPipUnavailable(){return C(this,i.MEDIA_PIP_UNAVAILABLE)}set mediaPipUnavailable(e){w(this,i.MEDIA_PIP_UNAVAILABLE,e)}get mediaIsPip(){return x(this,i.MEDIA_IS_PIP)}set mediaIsPip(e){S(this,i.MEDIA_IS_PIP,e)}handleClick(){let t=this.mediaIsPip?e.MEDIA_EXIT_PIP_REQUEST:e.MEDIA_ENTER_PIP_REQUEST;this.dispatchEvent(new T.CustomEvent(t,{composed:!0,bubbles:!0}))}};Si.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${i.MEDIA_IS_PIP}]) slot[name=icon] slot:not([name=exit]) {
        display: none !important;
      }

      :host(:not([${i.MEDIA_IS_PIP}])) slot[name=icon] slot:not([name=enter]) {
        display: none !important;
      }

      :host([${i.MEDIA_IS_PIP}]) slot[name=tooltip-enter],
      :host(:not([${i.MEDIA_IS_PIP}])) slot[name=tooltip-exit] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="enter">${bi}</slot>
      <slot name="exit">${bi}</slot>
    </slot>
  `},Si.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${k(`Enter picture in picture mode`)}</slot>
    <slot name="tooltip-exit">${k(`Exit picture in picture mode`)}</slot>
  `},T.customElements.get(`media-pip-button`)||T.customElements.define(`media-pip-button`,Si);var Ci=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="m6 21 15-9L6 3v18Z"/>
</svg>`,wi=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M6 20h4V4H6v16Zm8-16v16h4V4h-4Z"/>
</svg>`,Ti=e=>{let t=e.mediaPaused?k(`play`):k(`pause`);e.setAttribute(`aria-label`,t)},Ei=class extends Yr{static get observedAttributes(){return[...super.observedAttributes,i.MEDIA_PAUSED,i.MEDIA_ENDED]}connectedCallback(){super.connectedCallback(),Ti(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),(e===i.MEDIA_PAUSED||e===i.MEDIA_LANG)&&Ti(this)}get mediaPaused(){return x(this,i.MEDIA_PAUSED)}set mediaPaused(e){S(this,i.MEDIA_PAUSED,e)}handleClick(){let t=this.mediaPaused?e.MEDIA_PLAY_REQUEST:e.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new T.CustomEvent(t,{composed:!0,bubbles:!0}))}};Ei.getSlotTemplateHTML=function(e){return`
    <style>
      :host([${i.MEDIA_PAUSED}]) slot[name=pause],
      :host(:not([${i.MEDIA_PAUSED}])) slot[name=play] {
        display: none !important;
      }

      :host([${i.MEDIA_PAUSED}]) slot[name=tooltip-pause],
      :host(:not([${i.MEDIA_PAUSED}])) slot[name=tooltip-play] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="play">${Ci}</slot>
      <slot name="pause">${wi}</slot>
    </slot>
  `},Ei.getTooltipContentHTML=function(){return`
    <slot name="tooltip-play">${k(`Play`)}</slot>
    <slot name="tooltip-pause">${k(`Pause`)}</slot>
  `},T.customElements.get(`media-play-button`)||T.customElements.define(`media-play-button`,Ei);var Di=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Oi=(e,t,n)=>(Di(e,t,`read from private field`),n?n.call(e):t.get(e)),ki=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Ai=(e,t,n,r)=>(Di(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),ji,Mi=class extends T.HTMLElement{constructor(){if(super(),ki(this,ji,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=p(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[t.MEDIA_CONTROLLER]}attributeChangedCallback(e,n,r){var i,a,o,s;e===t.MEDIA_CONTROLLER&&(n&&((a=(i=Oi(this,ji))?.unassociateElement)==null||a.call(i,this),Ai(this,ji,null)),r&&this.isConnected&&(Ai(this,ji,this.getRootNode()?.getElementById(r)),(s=(o=Oi(this,ji))?.associateElement)==null||s.call(o,this)))}connectedCallback(){var e,n;let{style:r}=v(this.shadowRoot,`:host`);r.setProperty(`display`,`var(--media-control-display, var(--${this.localName}-display, inline-flex))`);let i=this.getAttribute(t.MEDIA_CONTROLLER);i&&(Ai(this,ji,this.getRootNode()?.getElementById(i)),(n=(e=Oi(this,ji))?.associateElement)==null||n.call(e,this))}disconnectedCallback(){var e,t;(t=(e=Oi(this,ji))?.unassociateElement)==null||t.call(e,this),Ai(this,ji,null)}};ji=new WeakMap,Mi.shadowRootOptions={mode:`open`},Mi.getTemplateHTML=function(e,t={}){return`
    <style>
      :host {
        font: var(--media-font,
          var(--media-font-weight, normal)
          var(--media-font-size, 14px) /
          var(--media-text-content-height, var(--media-control-height, 24px))
          var(--media-font-family, helvetica neue, segoe ui, roboto, arial, sans-serif));
        color: var(--media-text-color, var(--media-primary-color, rgb(238 238 238)));
        background: var(--media-text-background, var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7))));
        padding: var(--media-control-padding, 10px);
        display: inline-flex;
        justify-content: center;
        align-items: center;
        vertical-align: middle;
        box-sizing: border-box;
        text-align: center;
        pointer-events: auto;
      }

      
      :host(:focus-visible) {
        box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        outline: 0;
      }

      
      :host(:where(:focus)) {
        box-shadow: none;
        outline: 0;
      }
    </style>

    ${this.getSlotTemplateHTML(e,t)}
  `},Mi.getSlotTemplateHTML=function(e,t){return`
    <slot></slot>
  `},T.customElements.get(`media-text-display`)||T.customElements.define(`media-text-display`,Mi);var Ni=[{singular:`hour`,plural:`hours`},{singular:`minute`,plural:`minutes`},{singular:`second`,plural:`seconds`}],Pi=(e,t)=>`${e} ${k(e===1?Ni[t].singular:Ni[t].plural)}`,Fi=e=>{if(!rn(e))return``;let t=Math.abs(e),n=t!==e,r=[Math.floor(t/3600),Math.floor(t/60%60),Math.floor(t%60)].map((e,t)=>e&&Pi(e,t)).filter(e=>e).join(`, `)||Pi(0,2);return n?k(`{time} remaining`,{time:r}):r};function Ii(e,t){let n=!1;e<0&&(n=!0,e=0-e),e=e<0?0:e;let r=Math.floor(e%60),i=Math.floor(e/60%60),a=Math.floor(e/3600),o=Math.floor(t/60%60),s=Math.floor(t/3600);return(isNaN(e)||e===1/0)&&(a=i=r=`0`),a=a>0||s>0?a+`:`:``,i=((a||o>=10)&&i<10?`0`+i:i)+`:`,r=r<10?`0`+r:r,(n?`-`:``)+a+i+r}Object.freeze({length:0,start(e){let t=e>>>0;if(t>=this.length)throw new DOMException(`Failed to execute 'start' on 'TimeRanges': The index provided (${t}) is greater than or equal to the maximum bound (${this.length}).`);return 0},end(e){let t=e>>>0;if(t>=this.length)throw new DOMException(`Failed to execute 'end' on 'TimeRanges': The index provided (${t}) is greater than or equal to the maximum bound (${this.length}).`);return 0}});var Li=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},U=(e,t,n)=>(Li(e,t,`read from private field`),n?n.call(e):t.get(e)),Ri=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},zi=(e,t,n,r)=>(Li(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Bi=(e,t,n)=>(Li(e,t,`access private method`),n),Vi,Hi,Ui,Wi,Gi,Ki,qi,Ji,Yi,Xi,Zi,Qi={REMAINING:`remaining`,SHOW_DURATION:`showduration`,NO_TOGGLE:`notoggle`},$i=[...Object.values(Qi),i.MEDIA_CURRENT_TIME,i.MEDIA_DURATION,i.MEDIA_SEEKABLE],ea=[`Enter`,` `],ta=`&nbsp;/&nbsp;`,na=(e,{timesSep:t=ta}={})=>{let n=e.mediaCurrentTime??0,[,r]=e.mediaSeekable??[],i=0;Number.isFinite(e.mediaDuration)?i=e.mediaDuration:Number.isFinite(r)&&(i=r);let a=e.remaining?Ii(0-(i-n)):Ii(n);return e.showDuration?`${a}${t}${Ii(i)}`:a},ra=e=>{let t=e.mediaCurrentTime,[,n]=e.mediaSeekable??[],r=null;if(Number.isFinite(e.mediaDuration)?r=e.mediaDuration:Number.isFinite(n)&&(r=n),t==null||r===null){e.setAttribute(`aria-description`,k(`video not loaded, unknown time.`));return}let i=e.remaining?Fi(0-(r-t)):Fi(t);if(!e.showDuration){e.setAttribute(`aria-description`,i);return}let a=k(`{currentTime} of {totalTime}`,{currentTime:i,totalTime:Fi(r)});e.setAttribute(`aria-description`,a)},ia=e=>{e.setAttribute(`aria-label`,k(`playback time`))},aa=class extends Mi{constructor(){super(),Ri(this,Wi),Ri(this,Ki),Ri(this,Ji),Ri(this,Xi),Ri(this,Vi,void 0),Ri(this,Hi,null),Ri(this,Ui,e=>{let{metaKey:t,altKey:n,key:r}=e;t||n||!ea.includes(r)?this.removeEventListener(`keyup`,U(this,Hi)):this.addEventListener(`keyup`,U(this,Hi))}),zi(this,Vi,this.shadowRoot.querySelector(`slot`)),U(this,Vi).innerHTML=`${na(this)}`}static get observedAttributes(){return[...super.observedAttributes,...$i,`disabled`]}connectedCallback(){let{style:e}=v(this.shadowRoot,`:host(:hover:not([notoggle]))`);e.setProperty(`cursor`,`var(--media-cursor, pointer)`),e.setProperty(`background`,`var(--media-control-hover-background, rgba(50 50 70 / .7))`),this.setAttribute(`aria-label`,k(`playback time`)),Bi(this,Ji,Yi).call(this),super.connectedCallback()}toggleTimeDisplay(){this.noToggle||(this.hasAttribute(`remaining`)?this.removeAttribute(`remaining`):this.setAttribute(`remaining`,``))}disconnectedCallback(){this.disable(),Bi(this,Ki,qi).call(this),super.disconnectedCallback()}attributeChangedCallback(e,t,n){ia(this),$i.includes(e)?this.update():e===`disabled`&&n!==t?n==null?Bi(this,Ji,Yi).call(this):Bi(this,Xi,Zi).call(this):e===Qi.NO_TOGGLE&&n!==t&&(this.noToggle?Bi(this,Xi,Zi).call(this):Bi(this,Ji,Yi).call(this)),super.attributeChangedCallback(e,t,n)}enable(){this.noToggle||(this.tabIndex=0)}disable(){this.tabIndex=-1}get remaining(){return x(this,Qi.REMAINING)}set remaining(e){S(this,Qi.REMAINING,e)}get showDuration(){return x(this,Qi.SHOW_DURATION)}set showDuration(e){S(this,Qi.SHOW_DURATION,e)}get noToggle(){return x(this,Qi.NO_TOGGLE)}set noToggle(e){S(this,Qi.NO_TOGGLE,e)}get mediaDuration(){return y(this,i.MEDIA_DURATION)}set mediaDuration(e){b(this,i.MEDIA_DURATION,e)}get mediaCurrentTime(){return y(this,i.MEDIA_CURRENT_TIME)}set mediaCurrentTime(e){b(this,i.MEDIA_CURRENT_TIME,e)}get mediaSeekable(){let e=this.getAttribute(i.MEDIA_SEEKABLE);if(e)return e.split(`:`).map(e=>+e)}set mediaSeekable(e){e==null?this.removeAttribute(i.MEDIA_SEEKABLE):this.setAttribute(i.MEDIA_SEEKABLE,e.join(`:`))}update(){let e=na(this);ra(this),e!==U(this,Vi).innerHTML&&(U(this,Vi).innerHTML=e)}};Vi=new WeakMap,Hi=new WeakMap,Ui=new WeakMap,Wi=new WeakSet,Gi=function(){U(this,Hi)||(zi(this,Hi,e=>{let{key:t}=e;ea.includes(t)?this.toggleTimeDisplay():this.removeEventListener(`keyup`,U(this,Hi))}),this.addEventListener(`keydown`,U(this,Ui)),this.addEventListener(`click`,this.toggleTimeDisplay))},Ki=new WeakSet,qi=function(){U(this,Hi)&&(this.removeEventListener(`keyup`,U(this,Hi)),this.removeEventListener(`keydown`,U(this,Ui)),this.removeEventListener(`click`,this.toggleTimeDisplay),zi(this,Hi,null))},Ji=new WeakSet,Yi=function(){!this.noToggle&&!this.hasAttribute(`disabled`)&&(this.setAttribute(`role`,`button`),this.enable(),Bi(this,Wi,Gi).call(this))},Xi=new WeakSet,Zi=function(){this.removeAttribute(`role`),this.disable(),Bi(this,Ki,qi).call(this)},aa.getSlotTemplateHTML=function(e,t){return`
    <slot>${na(t)}</slot>
  `},T.customElements.get(`media-time-display`)||T.customElements.define(`media-time-display`,aa);var oa=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},W=(e,t,n)=>(oa(e,t,`read from private field`),n?n.call(e):t.get(e)),G=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},sa=(e,t,n,r)=>(oa(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),K=(e,t,n)=>(oa(e,t,`access private method`),n),ca,la,ua,da,q,fa,pa,ma,ha,ga,_a,va,ya,ba,xa,Sa,Ca,wa,Ta,Ea,Da,Oa,ka,Aa,ja,Ma=class extends T.HTMLElement{constructor(){if(super(),G(this,ga),G(this,va),G(this,ba),G(this,Sa),G(this,wa),G(this,Ea),G(this,Oa),G(this,Aa),G(this,ca,void 0),G(this,la,void 0),G(this,ua,void 0),G(this,da,void 0),G(this,q,{}),G(this,fa,[]),G(this,pa,()=>{if(this.range.matches(`:focus-visible`)){let{style:e}=v(this.shadowRoot,`:host`);e.setProperty(`--_focus-visible-box-shadow`,`var(--_focus-box-shadow)`)}}),G(this,ma,()=>{let{style:e}=v(this.shadowRoot,`:host`);e.removeProperty(`--_focus-visible-box-shadow`)}),G(this,ha,()=>{let e=this.shadowRoot.querySelector(`#segments-clipping`);e&&e.parentNode.append(e)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=p(this.attributes),t=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(t):this.shadowRoot.innerHTML=t}this.container=this.shadowRoot.querySelector(`#container`),sa(this,ua,this.shadowRoot.querySelector(`#startpoint`)),sa(this,da,this.shadowRoot.querySelector(`#endpoint`)),this.range=this.shadowRoot.querySelector(`#range`),this.appearance=this.shadowRoot.querySelector(`#appearance`)}static get observedAttributes(){return[`disabled`,`aria-disabled`,t.MEDIA_CONTROLLER]}attributeChangedCallback(e,n,r){var i,a,o,s;e===t.MEDIA_CONTROLLER?(n&&((a=(i=W(this,ca))?.unassociateElement)==null||a.call(i,this),sa(this,ca,null)),r&&this.isConnected&&(sa(this,ca,this.getRootNode()?.getElementById(r)),(s=(o=W(this,ca))?.associateElement)==null||s.call(o,this))):(e===`disabled`||e===`aria-disabled`&&n!==r)&&(r==null?(this.range.removeAttribute(e),K(this,va,ya).call(this)):(this.range.setAttribute(e,r),K(this,ba,xa).call(this)))}connectedCallback(){var e,n;let{style:r}=v(this.shadowRoot,`:host`);r.setProperty(`display`,`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),W(this,q).pointer=v(this.shadowRoot,`#pointer`),W(this,q).progress=v(this.shadowRoot,`#progress`),W(this,q).thumb=v(this.shadowRoot,`#thumb, ::slotted([slot="thumb"])`),W(this,q).activeSegment=v(this.shadowRoot,`#segments-clipping rect:nth-child(0)`);let i=this.getAttribute(t.MEDIA_CONTROLLER);i&&(sa(this,ca,this.getRootNode()?.getElementById(i)),(n=(e=W(this,ca))?.associateElement)==null||n.call(e,this)),this.updateBar(),this.shadowRoot.addEventListener(`focusin`,W(this,pa)),this.shadowRoot.addEventListener(`focusout`,W(this,ma)),K(this,va,ya).call(this),Ce(this.container,W(this,ha))}disconnectedCallback(){var e,t;K(this,ba,xa).call(this),(t=(e=W(this,ca))?.unassociateElement)==null||t.call(e,this),sa(this,ca,null),this.shadowRoot.removeEventListener(`focusin`,W(this,pa)),this.shadowRoot.removeEventListener(`focusout`,W(this,ma)),we(this.container,W(this,ha))}updatePointerBar(e){var t;(t=W(this,q).pointer)==null||t.style.setProperty(`width`,`${this.getPointerRatio(e)*100}%`)}updateBar(){var e,t;let n=this.range.valueAsNumber*100;(e=W(this,q).progress)==null||e.style.setProperty(`width`,`${n}%`),(t=W(this,q).thumb)==null||t.style.setProperty(`left`,`${n}%`)}updateSegments(e){let t=this.shadowRoot.querySelector(`#segments-clipping`);if(t.textContent=``,this.container.classList.toggle(`segments`,!!e?.length),!e?.length)return;let n=[...new Set([+this.range.min,...e.flatMap(e=>[e.start,e.end]),+this.range.max])];sa(this,fa,[...n]);let r=n.pop();for(let[e,i]of n.entries()){let[a,o]=[e===0,e===n.length-1],s=a?`calc(var(--segments-gap) / -1)`:`${i*100}%`,c=`calc(${((o?r:n[e+1])-i)*100}%${a||o?``:` - var(--segments-gap)`})`,l=E.createElementNS(`http://www.w3.org/2000/svg`,`rect`),u=ae(this.shadowRoot,`#segments-clipping rect:nth-child(${e+1})`);u.style.setProperty(`x`,s),u.style.setProperty(`width`,c),t.append(l)}}getPointerRatio(e){return re(e.clientX,e.clientY,W(this,ua).getBoundingClientRect(),W(this,da).getBoundingClientRect())}get dragging(){return this.hasAttribute(`dragging`)}handleEvent(e){switch(e.type){case`pointermove`:K(this,Aa,ja).call(this,e);break;case`input`:this.updateBar();break;case`pointerenter`:K(this,wa,Ta).call(this,e);break;case`pointerdown`:K(this,Sa,Ca).call(this,e);break;case`pointerup`:K(this,Ea,Da).call(this);break;case`pointerleave`:K(this,Oa,ka).call(this)}}get keysUsed(){return[`ArrowUp`,`ArrowRight`,`ArrowDown`,`ArrowLeft`]}};ca=new WeakMap,la=new WeakMap,ua=new WeakMap,da=new WeakMap,q=new WeakMap,fa=new WeakMap,pa=new WeakMap,ma=new WeakMap,ha=new WeakMap,ga=new WeakSet,_a=function(e){let t=W(this,q).activeSegment;if(!t)return;let n=this.getPointerRatio(e),r=`#segments-clipping rect:nth-child(${W(this,fa).findIndex((e,t,r)=>{let i=r[t+1];return i!=null&&n>=e&&n<=i})+1})`;t.selectorText==r&&t.style.transform||(t.selectorText=r,t.style.setProperty(`transform`,`var(--media-range-segment-hover-transform, scaleY(2))`))},va=new WeakSet,ya=function(){!this.hasAttribute(`disabled`)&&this.isConnected&&(this.addEventListener(`input`,this),this.addEventListener(`pointerdown`,this),this.addEventListener(`pointerenter`,this))},ba=new WeakSet,xa=function(){var e,t;this.removeEventListener(`input`,this),this.removeEventListener(`pointerdown`,this),this.removeEventListener(`pointerenter`,this),this.removeEventListener(`pointerleave`,this),(e=T.window)==null||e.removeEventListener(`pointerup`,this),(t=T.window)==null||t.removeEventListener(`pointermove`,this)},Sa=new WeakSet,Ca=function(e){var t;sa(this,la,e.composedPath().includes(this.range)),(t=T.window)==null||t.addEventListener(`pointerup`,this,{once:!0})},wa=new WeakSet,Ta=function(e){var t;e.pointerType!==`mouse`&&K(this,Sa,Ca).call(this,e),this.addEventListener(`pointerleave`,this,{once:!0}),(t=T.window)==null||t.addEventListener(`pointermove`,this)},Ea=new WeakSet,Da=function(){var e;(e=T.window)==null||e.removeEventListener(`pointerup`,this),this.toggleAttribute(`dragging`,!1),this.range.disabled=this.hasAttribute(`disabled`)},Oa=new WeakSet,ka=function(){var e,t;this.removeEventListener(`pointerleave`,this),(e=T.window)==null||e.removeEventListener(`pointermove`,this),this.toggleAttribute(`dragging`,!1),this.range.disabled=this.hasAttribute(`disabled`),(t=W(this,q).activeSegment)==null||t.style.removeProperty(`transform`)},Aa=new WeakSet,ja=function(e){(e.pointerType!==`pen`||e.buttons!==0)&&(this.toggleAttribute(`dragging`,e.buttons===1||e.pointerType!==`mouse`),this.updatePointerBar(e),K(this,ga,_a).call(this,e),this.dragging&&(e.pointerType!==`mouse`||!W(this,la))&&(this.range.disabled=!0,this.range.valueAsNumber=this.getPointerRatio(e),this.range.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0}))))},Ma.shadowRootOptions={mode:`open`},Ma.getTemplateHTML=function(e){return`
    <style>
      :host {
        --_focus-box-shadow: var(--media-focus-box-shadow, inset 0 0 0 2px rgb(27 127 204 / .9));
        --_media-range-padding: var(--media-range-padding, var(--media-control-padding, 10px));

        box-shadow: var(--_focus-visible-box-shadow, none);
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        height: calc(var(--media-control-height, 24px) + 2 * var(--_media-range-padding));
        display: inline-flex;
        align-items: center;
        
        vertical-align: middle;
        box-sizing: border-box;
        position: relative;
        width: 100px;
        transition: background .15s linear;
        cursor: var(--media-cursor, pointer);
        pointer-events: auto;
        touch-action: none; 
      }

      
      input[type=range]:focus {
        outline: 0;
      }
      input[type=range]:focus::-webkit-slider-runnable-track {
        outline: 0;
      }

      :host(:hover) {
        background: var(--media-control-hover-background, rgb(50 50 70 / .7));
      }

      #leftgap {
        padding-left: var(--media-range-padding-left, var(--_media-range-padding));
      }

      #rightgap {
        padding-right: var(--media-range-padding-right, var(--_media-range-padding));
      }

      #startpoint,
      #endpoint {
        position: absolute;
      }

      #endpoint {
        right: 0;
      }

      #container {
        
        width: var(--media-range-track-width, 100%);
        transform: translate(var(--media-range-track-translate-x, 0px), var(--media-range-track-translate-y, 0px));
        position: relative;
        height: 100%;
        display: flex;
        align-items: center;
        min-width: 40px;
      }

      #range {
        
        display: var(--media-time-range-hover-display, block);
        bottom: var(--media-time-range-hover-bottom, 0);
        height: var(--media-time-range-hover-height, max(100% , 25px));
        width: 100%;
        position: absolute;
        cursor: var(--media-cursor, pointer);

        -webkit-appearance: none; 
        -webkit-tap-highlight-color: transparent;
        background: transparent; 
        margin: 0;
        z-index: 1;
      }

      @media (hover: hover) {
        #range {
          bottom: var(--media-time-range-hover-bottom, 0);
          height: var(--media-time-range-hover-height, max(100%, 20px));
        }
      }

      
      
      #range::-webkit-slider-thumb {
        -webkit-appearance: none;
        background: transparent;
        width: .1px;
        height: .1px;
      }

      
      #range::-moz-range-thumb {
        background: transparent;
        border: transparent;
        width: .1px;
        height: .1px;
      }

      #appearance {
        height: var(--media-range-track-height, 4px);
        display: flex;
        flex-direction: column;
        justify-content: center;
        width: 100%;
        position: absolute;
        
        will-change: transform;
      }

      #track {
        background: var(--media-range-track-background, rgb(255 255 255 / .2));
        border-radius: var(--media-range-track-border-radius, 1px);
        border: var(--media-range-track-border, none);
        outline: var(--media-range-track-outline);
        outline-offset: var(--media-range-track-outline-offset);
        backdrop-filter: var(--media-range-track-backdrop-filter);
        -webkit-backdrop-filter: var(--media-range-track-backdrop-filter);
        box-shadow: var(--media-range-track-box-shadow, none);
        position: absolute;
        width: 100%;
        height: 100%;
        overflow: hidden;
      }

      #progress,
      #pointer {
        position: absolute;
        height: 100%;
        will-change: width;
      }

      #progress {
        background: var(--media-range-bar-color, var(--media-primary-color, rgb(238 238 238)));
        transition: var(--media-range-track-transition);
      }

      #pointer {
        background: var(--media-range-track-pointer-background);
        border-right: var(--media-range-track-pointer-border-right);
        transition: visibility .25s, opacity .25s;
        visibility: hidden;
        opacity: 0;
      }

      @media (hover: hover) {
        :host(:hover) #pointer {
          transition: visibility .5s, opacity .5s;
          visibility: visible;
          opacity: 1;
        }
      }

      #thumb,
      ::slotted([slot=thumb]) {
        width: var(--media-range-thumb-width, 10px);
        height: var(--media-range-thumb-height, 10px);
        transition: var(--media-range-thumb-transition);
        transform: var(--media-range-thumb-transform, none);
        opacity: var(--media-range-thumb-opacity, 1);
        translate: -50%;
        position: absolute;
        left: 0;
        cursor: var(--media-cursor, pointer);
      }

      #thumb {
        border-radius: var(--media-range-thumb-border-radius, 10px);
        background: var(--media-range-thumb-background, var(--media-primary-color, rgb(238 238 238)));
        box-shadow: var(--media-range-thumb-box-shadow, 1px 1px 1px transparent);
        border: var(--media-range-thumb-border, none);
      }

      :host([disabled]) #thumb {
        background-color: #777;
      }

      .segments #appearance {
        height: var(--media-range-segment-hover-height, 7px);
      }

      #track {
        clip-path: url(#segments-clipping);
      }

      #segments {
        --segments-gap: var(--media-range-segments-gap, 2px);
        position: absolute;
        width: 100%;
        height: 100%;
      }

      #segments-clipping {
        transform: translateX(calc(var(--segments-gap) / 2));
      }

      #segments-clipping:empty {
        display: none;
      }

      #segments-clipping rect {
        height: var(--media-range-track-height, 4px);
        y: calc((var(--media-range-segment-hover-height, 7px) - var(--media-range-track-height, 4px)) / 2);
        transition: var(--media-range-segment-transition, transform .1s ease-in-out);
        transform: var(--media-range-segment-transform, scaleY(1));
        transform-origin: center;
      }

      /* Visible label for accessibility - positioned off-screen but technically visible (Firefox requires visible labels) */
      #range-label {
        position: absolute;
        left: -10000px;
        background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        pointer-events: none;
      }
    </style>
    <div id="leftgap"></div>
    <div id="container">
      <div id="startpoint"></div>
      <div id="endpoint"></div>
      <div id="appearance">
        <div id="track" part="track">
          <div id="pointer"></div>
          <div id="progress" part="progress"></div>
        </div>
        <slot name="thumb">
          <div id="thumb" part="thumb"></div>
        </slot>
        <svg id="segments" aria-hidden="true"><clipPath id="segments-clipping"></clipPath></svg>
      </div>
        <input id="range" type="range" min="0" max="1" step="any" value="0">
        <label for="range" id="range-label"></label>

      ${this.getContainerTemplateHTML(e)}
    </div>
    <div id="rightgap"></div>
  `},Ma.getContainerTemplateHTML=function(e){return``},T.customElements.get(`media-chrome-range`)||T.customElements.define(`media-chrome-range`,Ma);var Na=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Pa=(e,t,n)=>(Na(e,t,`read from private field`),n?n.call(e):t.get(e)),Fa=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Ia=(e,t,n,r)=>(Na(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),La,Ra=class extends T.HTMLElement{constructor(){if(super(),Fa(this,La,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=p(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[t.MEDIA_CONTROLLER,i.MEDIA_PREVIEW_IMAGE,i.MEDIA_PREVIEW_COORDS]}connectedCallback(){var e,n;let r=this.getAttribute(t.MEDIA_CONTROLLER);r&&(Ia(this,La,this.getRootNode()?.getElementById(r)),(n=(e=Pa(this,La))?.associateElement)==null||n.call(e,this))}disconnectedCallback(){var e,t;(t=(e=Pa(this,La))?.unassociateElement)==null||t.call(e,this),Ia(this,La,null)}attributeChangedCallback(e,n,r){var a,o,s,c;[i.MEDIA_PREVIEW_IMAGE,i.MEDIA_PREVIEW_COORDS].includes(e)&&this.update(),e===t.MEDIA_CONTROLLER&&(n&&((o=(a=Pa(this,La))?.unassociateElement)==null||o.call(a,this),Ia(this,La,null)),r&&this.isConnected&&(Ia(this,La,this.getRootNode()?.getElementById(r)),(c=(s=Pa(this,La))?.associateElement)==null||c.call(s,this)))}get mediaPreviewImage(){return C(this,i.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(e){w(this,i.MEDIA_PREVIEW_IMAGE,e)}get mediaPreviewCoords(){let e=this.getAttribute(i.MEDIA_PREVIEW_COORDS);if(e)return e.split(/\s+/).map(e=>+e)}set mediaPreviewCoords(e){e?this.setAttribute(i.MEDIA_PREVIEW_COORDS,e.join(` `)):this.removeAttribute(i.MEDIA_PREVIEW_COORDS)}update(){let e=this.mediaPreviewCoords,t=this.mediaPreviewImage;if(!(e&&t))return;let[n,r,i,a]=e,o=t.split(`#`)[0],s=getComputedStyle(this),{maxWidth:c,maxHeight:l,minWidth:u,minHeight:d}=s,f=s.getPropertyValue(`--media-preview-thumbnail-object-fit`).trim()||`contain`,p,m;if(f===`fill`){let e=parseInt(c)/i,t=parseInt(l)/a,n=parseInt(u)/i,r=parseInt(d)/a;p=e<1?e:Math.max(e,n),m=t<1?t:Math.max(t,r)}else{let e=Math.min(parseInt(c)/i,parseInt(l)/a),t=Math.max(parseInt(u)/i,parseInt(d)/a),n=e<1?e:t>1?t:1;p=n,m=n}let{style:h}=v(this.shadowRoot,`:host`),g=v(this.shadowRoot,`img`).style,_=this.shadowRoot.querySelector(`img`),ee=Math.min(p,m)<1?`min`:`max`;h.setProperty(`${ee}-width`,`initial`,`important`),h.setProperty(`${ee}-height`,`initial`,`important`),h.width=`${i*p}px`,h.height=`${a*m}px`;let te=()=>{g.width=`${this.imgWidth*p}px`,g.height=`${this.imgHeight*m}px`,g.display=`block`};_.src!==o&&(_.onload=()=>{this.imgWidth=_.naturalWidth,this.imgHeight=_.naturalHeight,te(),_.onload=null},_.src=o,te()),te(),g.transform=`translate(-${n*p}px, -${r*m}px)`}};La=new WeakMap,Ra.shadowRootOptions={mode:`open`},Ra.getTemplateHTML=function(e){return`
    <style>
      :host {
        box-sizing: border-box;
        display: var(--media-control-display, var(--media-preview-thumbnail-display, inline-block));
        overflow: hidden;
      }

      img {
        display: none;
        position: relative;
      }
    </style>
    <img crossorigin loading="eager" decoding="async">
  `},T.customElements.get(`media-preview-thumbnail`)||T.customElements.define(`media-preview-thumbnail`,Ra);var za=Ra,Ba=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Va=(e,t,n)=>(Ba(e,t,`read from private field`),n?n.call(e):t.get(e)),Ha=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Ua=(e,t,n,r)=>(Ba(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Wa,Ga=class extends Mi{constructor(){super(),Ha(this,Wa,void 0),Ua(this,Wa,this.shadowRoot.querySelector(`slot`)),Va(this,Wa).textContent=Ii(0)}static get observedAttributes(){return[...super.observedAttributes,i.MEDIA_PREVIEW_TIME]}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===i.MEDIA_PREVIEW_TIME&&n!=null&&(Va(this,Wa).textContent=Ii(parseFloat(n)))}get mediaPreviewTime(){return y(this,i.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(e){b(this,i.MEDIA_PREVIEW_TIME,e)}};Wa=new WeakMap,T.customElements.get(`media-preview-time-display`)||T.customElements.define(`media-preview-time-display`,Ga);var Ka=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},qa=(e,t,n)=>(Ka(e,t,`read from private field`),n?n.call(e):t.get(e)),Ja=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Ya=(e,t,n,r)=>(Ka(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Xa,Za=class extends Mi{constructor(){super(),Ja(this,Xa,void 0),Ya(this,Xa,this.shadowRoot.querySelector(`slot`))}static get observedAttributes(){return[...super.observedAttributes,i.MEDIA_PREVIEW_CHAPTER,i.MEDIA_LANG]}attributeChangedCallback(e,t,n){if(super.attributeChangedCallback(e,t,n),(e===i.MEDIA_PREVIEW_CHAPTER||e===i.MEDIA_LANG)&&n!==t&&n!=null){if(qa(this,Xa).textContent=n,n!==``){let e=k(`chapter: {chapterName}`,{chapterName:n});this.setAttribute(`aria-valuetext`,e)}else this.removeAttribute(`aria-valuetext`)}}get mediaPreviewChapter(){return C(this,i.MEDIA_PREVIEW_CHAPTER)}set mediaPreviewChapter(e){w(this,i.MEDIA_PREVIEW_CHAPTER,e)}};Xa=new WeakMap,T.customElements.get(`media-preview-chapter-display`)||T.customElements.define(`media-preview-chapter-display`,Za);var Qa=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},J=(e,t,n)=>(Qa(e,t,`read from private field`),n?n.call(e):t.get(e)),$a=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Y=(e,t,n,r)=>(Qa(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),eo=(e,t,n,r)=>({set _(r){Y(e,t,r,n)},get _(){return J(e,t,r)}}),to,no,ro,io,ao,oo,so,co,lo,uo,fo=class{constructor(e,t,n){$a(this,to,void 0),$a(this,no,void 0),$a(this,ro,void 0),$a(this,io,void 0),$a(this,ao,void 0),$a(this,oo,void 0),$a(this,so,void 0),$a(this,co,void 0),$a(this,lo,0),$a(this,uo,(e=performance.now())=>{Y(this,lo,requestAnimationFrame(J(this,uo))),Y(this,io,performance.now()-J(this,ro));let t=1e3/this.fps;if(J(this,io)>t){Y(this,ro,e-J(this,io)%t);let n=1e3/((e-J(this,no))/++eo(this,ao)._),r=(e-J(this,oo))/1e3/this.duration,i=J(this,so)+r*this.playbackRate;i-J(this,to).valueAsNumber>0?Y(this,co,this.playbackRate/this.duration/n):(Y(this,co,.995*J(this,co)),i=J(this,to).valueAsNumber+J(this,co)),this.callback(i)}}),Y(this,to,e),this.callback=t,this.fps=n}start(){J(this,lo)===0&&(Y(this,ro,performance.now()),Y(this,no,J(this,ro)),Y(this,ao,0),J(this,uo).call(this))}stop(){J(this,lo)!==0&&(cancelAnimationFrame(J(this,lo)),Y(this,lo,0))}update({start:e,duration:t,playbackRate:n}){let r=e-J(this,to).valueAsNumber,i=Math.abs(t-this.duration);(r>0||r<-.5/t||i>=.5)&&this.callback(e),Y(this,so,e),Y(this,oo,performance.now()),this.duration=t,this.playbackRate=n}};to=new WeakMap,no=new WeakMap,ro=new WeakMap,io=new WeakMap,ao=new WeakMap,oo=new WeakMap,so=new WeakMap,co=new WeakMap,lo=new WeakMap,uo=new WeakMap;var po=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},X=(e,t,n)=>(po(e,t,`read from private field`),n?n.call(e):t.get(e)),Z=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Q=(e,t,n,r)=>(po(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),$=(e,t,n)=>(po(e,t,`access private method`),n),mo,ho,go,_o,vo,yo,bo,xo,So,Co,wo,To,Eo,Do,Oo,ko,Ao,jo,Mo,No,Po,Fo,Io,Lo,Ro,zo,Bo=e=>{let t=e.range,n=Fi(+Ho(e)),r=Fi(+e.mediaSeekableEnd),i=n&&r?k(`{currentTime} of {totalTime}`,{currentTime:n,totalTime:r}):k(`video not loaded, unknown time.`);t.setAttribute(`aria-valuetext`,i)},Vo=(e,t=e.mediaCurrentTime)=>{let n=Number.isFinite(e.mediaSeekableStart)?e.mediaSeekableStart:0,r=Number.isFinite(e.mediaDuration)?e.mediaDuration:e.mediaSeekableEnd;if(Number.isNaN(r))return 0;let i=(t-n)/(r-n);return Math.max(0,Math.min(i,1))},Ho=(e,t=e.range.valueAsNumber)=>{let n=Number.isFinite(e.mediaSeekableStart)?e.mediaSeekableStart:0,r=Number.isFinite(e.mediaDuration)?e.mediaDuration:e.mediaSeekableEnd;return Number.isNaN(r)?0:t*(r-n)+n},Uo=class extends Ma{constructor(){super(),Z(this,To),Z(this,Oo),Z(this,Ao),Z(this,Mo),Z(this,Po),Z(this,Io),Z(this,Ro),Z(this,mo,null),Z(this,ho,void 0),Z(this,go,void 0),Z(this,_o,void 0),Z(this,vo,void 0),Z(this,yo,void 0),Z(this,bo,void 0),Z(this,xo,void 0),Z(this,So,void 0),Z(this,Co,void 0),Z(this,wo,()=>{$(this,To,Eo).call(this)?X(this,ho).start():X(this,ho).stop()}),Z(this,Do,e=>{this.dragging||(rn(e)&&(this.range.valueAsNumber=e),X(this,Co)||this.updateBar())}),this.shadowRoot.querySelector(`#track`).insertAdjacentHTML(`afterbegin`,`<div id="buffered" part="buffered"></div>`),Q(this,go,this.shadowRoot.querySelectorAll(`[part~="box"]`)),Q(this,vo,this.shadowRoot.querySelector(`[part~="preview-box"]`)),Q(this,yo,this.shadowRoot.querySelector(`[part~="current-box"]`));let e=getComputedStyle(this);Q(this,bo,parseInt(e.getPropertyValue(`--media-box-padding-left`))),Q(this,xo,parseInt(e.getPropertyValue(`--media-box-padding-right`))),Q(this,ho,new fo(this.range,X(this,Do),60))}static get observedAttributes(){return[...super.observedAttributes,i.MEDIA_PAUSED,i.MEDIA_DURATION,i.MEDIA_SEEKABLE,i.MEDIA_CURRENT_TIME,i.MEDIA_PREVIEW_IMAGE,i.MEDIA_PREVIEW_TIME,i.MEDIA_PREVIEW_CHAPTER,i.MEDIA_BUFFERED,i.MEDIA_PLAYBACK_RATE,i.MEDIA_LOADING,i.MEDIA_ENDED]}connectedCallback(){var e;super.connectedCallback(),this.range.setAttribute(`aria-label`,k(`seek`)),X(this,wo).call(this),Q(this,mo,this.getRootNode()),(e=X(this,mo))==null||e.addEventListener(`transitionstart`,this)}disconnectedCallback(){var e;super.disconnectedCallback(),X(this,ho).stop(),(e=X(this,mo))==null||e.removeEventListener(`transitionstart`,this),Q(this,mo,null)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),t!=n&&(e===i.MEDIA_CURRENT_TIME||e===i.MEDIA_PAUSED||e===i.MEDIA_ENDED||e===i.MEDIA_LOADING||e===i.MEDIA_DURATION||e===i.MEDIA_SEEKABLE?(X(this,ho).update({start:Vo(this),duration:this.mediaSeekableEnd-this.mediaSeekableStart,playbackRate:this.mediaPlaybackRate}),X(this,wo).call(this),Bo(this)):e===i.MEDIA_BUFFERED&&this.updateBufferedBar(),(e===i.MEDIA_DURATION||e===i.MEDIA_SEEKABLE)&&(this.mediaChaptersCues=X(this,So),this.updateBar()))}get mediaChaptersCues(){return X(this,So)}set mediaChaptersCues(e){Q(this,So,e),this.updateSegments(X(this,So)?.map(e=>({start:Vo(this,e.startTime),end:Vo(this,e.endTime)})))}get mediaPaused(){return x(this,i.MEDIA_PAUSED)}set mediaPaused(e){S(this,i.MEDIA_PAUSED,e)}get mediaLoading(){return x(this,i.MEDIA_LOADING)}set mediaLoading(e){S(this,i.MEDIA_LOADING,e)}get mediaDuration(){return y(this,i.MEDIA_DURATION)}set mediaDuration(e){b(this,i.MEDIA_DURATION,e)}get mediaCurrentTime(){return y(this,i.MEDIA_CURRENT_TIME)}set mediaCurrentTime(e){b(this,i.MEDIA_CURRENT_TIME,e)}get mediaPlaybackRate(){return y(this,i.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(e){b(this,i.MEDIA_PLAYBACK_RATE,e)}get mediaBuffered(){let e=this.getAttribute(i.MEDIA_BUFFERED);return e?e.split(` `).map(e=>e.split(`:`).map(e=>+e)):[]}set mediaBuffered(e){if(!e){this.removeAttribute(i.MEDIA_BUFFERED);return}let t=e.map(e=>e.join(`:`)).join(` `);this.setAttribute(i.MEDIA_BUFFERED,t)}get mediaSeekable(){let e=this.getAttribute(i.MEDIA_SEEKABLE);if(e)return e.split(`:`).map(e=>+e)}set mediaSeekable(e){e==null?this.removeAttribute(i.MEDIA_SEEKABLE):this.setAttribute(i.MEDIA_SEEKABLE,e.join(`:`))}get mediaSeekableEnd(){let[,e=this.mediaDuration]=this.mediaSeekable??[];return e}get mediaSeekableStart(){let[e=0]=this.mediaSeekable??[];return e}get mediaPreviewImage(){return C(this,i.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(e){w(this,i.MEDIA_PREVIEW_IMAGE,e)}get mediaPreviewTime(){return y(this,i.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(e){b(this,i.MEDIA_PREVIEW_TIME,e)}get mediaEnded(){return x(this,i.MEDIA_ENDED)}set mediaEnded(e){S(this,i.MEDIA_ENDED,e)}updateBar(){super.updateBar(),this.updateBufferedBar(),this.updateCurrentBox()}updateBufferedBar(){let e=this.mediaBuffered;if(!e.length)return;let t;if(this.mediaEnded)t=1;else{let n=this.mediaCurrentTime,[,r=this.mediaSeekableStart]=e.find(([e,t])=>e<=n&&n<=t)??[];t=Vo(this,r)}let{style:n}=v(this.shadowRoot,`#buffered`);n.setProperty(`width`,`${t*100}%`)}updateCurrentBox(){if(!this.shadowRoot.querySelector(`slot[name="current"]`).assignedElements().length)return;let e=v(this.shadowRoot,`#current-rail`),t=v(this.shadowRoot,`[part~="current-box"]`),n=$(this,Oo,ko).call(this,X(this,yo)),r=$(this,Ao,jo).call(this,n,this.range.valueAsNumber),i=$(this,Mo,No).call(this,n,this.range.valueAsNumber);e.style.transform=`translateX(${r})`,e.style.setProperty(`--_range-width`,`${n.range.width}`),t.style.setProperty(`--_box-shift`,`${i}`),t.style.setProperty(`--_box-width`,`${n.box.width}px`),t.style.setProperty(`visibility`,`initial`)}handleEvent(e){switch(super.handleEvent(e),e.type){case`input`:$(this,Ro,zo).call(this);break;case`pointermove`:$(this,Po,Fo).call(this,e);break;case`pointerup`:X(this,Co)&&Q(this,Co,!1);break;case`pointerdown`:Q(this,Co,!0);break;case`pointerleave`:$(this,Io,Lo).call(this,null);break;case`transitionstart`:g(e.target,this)&&setTimeout(()=>X(this,wo).call(this),0)}}};mo=new WeakMap,ho=new WeakMap,go=new WeakMap,_o=new WeakMap,vo=new WeakMap,yo=new WeakMap,bo=new WeakMap,xo=new WeakMap,So=new WeakMap,Co=new WeakMap,wo=new WeakMap,To=new WeakSet,Eo=function(){return this.isConnected&&!this.mediaPaused&&!this.mediaLoading&&!this.mediaEnded&&this.mediaSeekableEnd>0&&ne(this)},Do=new WeakMap,Oo=new WeakSet,ko=function(e){let t=((this.getAttribute(`bounds`)?_(this,`#${this.getAttribute(`bounds`)}`):this.parentElement)??this).getBoundingClientRect(),n=this.range.getBoundingClientRect(),r=e.offsetWidth;return{box:{width:r,min:-(n.left-t.left-r/2),max:t.right-n.left-r/2},bounds:t,range:n}},Ao=new WeakSet,jo=function(e,t){let n=`${t*100}%`,{width:r,min:i,max:a}=e.box;if(!r)return n;if(Number.isNaN(i)||(n=`max(calc(1 / var(--_range-width) * 100 * ${i}% + var(--media-box-padding-left)), ${n})`),!Number.isNaN(a)){let e=`calc(1 / var(--_range-width) * 100 * ${a}% - var(--media-box-padding-right))`;n=`min(${n}, ${e})`}return n},Mo=new WeakSet,No=function(e,t){let{width:n,min:r,max:i}=e.box,a=t*e.range.width;if(a<r+X(this,bo)){let t=e.range.left-e.bounds.left-X(this,bo);return`${a-n/2+t}px`}if(a>i-X(this,xo)){let t=e.bounds.right-e.range.right-X(this,xo);return`${a+n/2-t-e.range.width}px`}return 0},Po=new WeakSet,Fo=function(e){let t=[...X(this,go)].some(t=>e.composedPath().includes(t));if(!this.dragging&&(t||!e.composedPath().includes(this))){$(this,Io,Lo).call(this,null);return}let n=this.mediaSeekableEnd;if(!n)return;let r=v(this.shadowRoot,`#preview-rail`),i=v(this.shadowRoot,`[part~="preview-box"]`),a=$(this,Oo,ko).call(this,X(this,vo)),o=(e.clientX-a.range.left)/a.range.width;o=Math.max(0,Math.min(1,o));let s=$(this,Ao,jo).call(this,a,o),c=$(this,Mo,No).call(this,a,o);r.style.transform=`translateX(${s})`,r.style.setProperty(`--_range-width`,`${a.range.width}`),i.style.setProperty(`--_box-shift`,`${c}`),i.style.setProperty(`--_box-width`,`${a.box.width}px`);let l=Math.round(X(this,_o))-Math.round(o*n);Math.abs(l)<1&&o>.01&&o<.99||(Q(this,_o,o*n),$(this,Io,Lo).call(this,X(this,_o)))},Io=new WeakSet,Lo=function(t){this.dispatchEvent(new T.CustomEvent(e.MEDIA_PREVIEW_REQUEST,{composed:!0,bubbles:!0,detail:t}))},Ro=new WeakSet,zo=function(){X(this,ho).stop();let t=Ho(this);this.dispatchEvent(new T.CustomEvent(e.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:t}))},Uo.shadowRootOptions={mode:`open`},Uo.getContainerTemplateHTML=function(e){return`
    <style>
      :host {
        --media-box-border-radius: 4px;
        --media-box-padding-left: 10px;
        --media-box-padding-right: 10px;
        --media-preview-border-radius: var(--media-box-border-radius);
        --media-box-arrow-offset: var(--media-box-border-radius);
        --_control-background: var(--media-control-background, var(--media-secondary-color, rgb(20 20 30 / .7)));
        --_preview-background: var(--media-preview-background, var(--_control-background));

        
        contain: layout;
      }

      #buffered {
        background: var(--media-time-range-buffered-color, rgb(255 255 255 / .4));
        position: absolute;
        height: 100%;
        will-change: width;
      }

      #preview-rail,
      #current-rail {
        width: 100%;
        position: absolute;
        left: 0;
        bottom: 100%;
        pointer-events: none;
        will-change: transform;
      }

      [part~="box"] {
        width: min-content;
        
        position: absolute;
        bottom: 100%;
        flex-direction: column;
        align-items: center;
        transform: translateX(-50%);
      }

      [part~="current-box"] {
        display: var(--media-current-box-display, var(--media-box-display, flex));
        margin: var(--media-current-box-margin, var(--media-box-margin, 0 0 5px));
        visibility: hidden;
      }

      [part~="preview-box"] {
        display: var(--media-preview-box-display, var(--media-box-display, flex));
        margin: var(--media-preview-box-margin, var(--media-box-margin, 0 0 5px));
        transition-property: var(--media-preview-transition-property, visibility, opacity);
        transition-duration: var(--media-preview-transition-duration-out, .25s);
        transition-delay: var(--media-preview-transition-delay-out, 0s);
        visibility: hidden;
        opacity: 0;
      }

      :host(:is([${i.MEDIA_PREVIEW_IMAGE}], [${i.MEDIA_PREVIEW_TIME}])[dragging]) [part~="preview-box"] {
        transition-duration: var(--media-preview-transition-duration-in, .5s);
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
        opacity: 1;
      }

      @media (hover: hover) {
        :host(:is([${i.MEDIA_PREVIEW_IMAGE}], [${i.MEDIA_PREVIEW_TIME}]):hover) [part~="preview-box"] {
          transition-duration: var(--media-preview-transition-duration-in, .5s);
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
          opacity: 1;
        }
      }

      media-preview-thumbnail,
      ::slotted(media-preview-thumbnail) {
        visibility: hidden;
        
        transition: visibility 0s .25s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-thumbnail-background, var(--_preview-background));
        box-shadow: var(--media-preview-thumbnail-box-shadow, 0 0 4px rgb(0 0 0 / .2));
        max-width: var(--media-preview-thumbnail-max-width, 180px);
        max-height: var(--media-preview-thumbnail-max-height, 160px);
        min-width: var(--media-preview-thumbnail-min-width, 120px);
        min-height: var(--media-preview-thumbnail-min-height, 80px);
        border: var(--media-preview-thumbnail-border);
        border-radius: var(--media-preview-thumbnail-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius) 0 0);
      }

      :host([${i.MEDIA_PREVIEW_IMAGE}][dragging]) media-preview-thumbnail,
      :host([${i.MEDIA_PREVIEW_IMAGE}][dragging]) ::slotted(media-preview-thumbnail) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        visibility: visible;
      }

      @media (hover: hover) {
        :host([${i.MEDIA_PREVIEW_IMAGE}]:hover) media-preview-thumbnail,
        :host([${i.MEDIA_PREVIEW_IMAGE}]:hover) ::slotted(media-preview-thumbnail) {
          transition-delay: var(--media-preview-transition-delay-in, .25s);
          visibility: visible;
        }

        :host([${i.MEDIA_PREVIEW_TIME}]:hover) {
          --media-time-range-hover-display: block;
        }
      }

      media-preview-chapter-display,
      ::slotted(media-preview-chapter-display) {
        font-size: var(--media-font-size, 13px);
        line-height: 17px;
        min-width: 0;
        visibility: hidden;
        
        transition: min-width 0s, border-radius 0s, margin 0s, padding 0s, visibility 0s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-chapter-background, var(--_preview-background));
        border-radius: var(--media-preview-chapter-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius)
          var(--media-preview-border-radius) var(--media-preview-border-radius));
        padding: var(--media-preview-chapter-padding, 3.5px 9px);
        margin: var(--media-preview-chapter-margin, 0 0 5px);
        text-shadow: var(--media-preview-chapter-text-shadow, 0 0 4px rgb(0 0 0 / .75));
      }

      :host([${i.MEDIA_PREVIEW_IMAGE}]) media-preview-chapter-display,
      :host([${i.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-chapter-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-chapter-border-radius, 0);
        padding: var(--media-preview-chapter-padding, 3.5px 9px 0);
        margin: var(--media-preview-chapter-margin, 0);
        min-width: 100%;
      }

      media-preview-chapter-display[${i.MEDIA_PREVIEW_CHAPTER}],
      ::slotted(media-preview-chapter-display[${i.MEDIA_PREVIEW_CHAPTER}]) {
        visibility: visible;
      }

      media-preview-chapter-display:not([aria-valuetext]),
      ::slotted(media-preview-chapter-display:not([aria-valuetext])) {
        display: none;
      }

      media-preview-time-display,
      ::slotted(media-preview-time-display),
      media-time-display,
      ::slotted(media-time-display) {
        font-size: var(--media-font-size, 13px);
        line-height: 17px;
        min-width: 0;
        
        transition: min-width 0s, border-radius 0s;
        transition-delay: calc(var(--media-preview-transition-delay-out, 0s) + var(--media-preview-transition-duration-out, .25s));
        background: var(--media-preview-time-background, var(--_preview-background));
        border-radius: var(--media-preview-time-border-radius,
          var(--media-preview-border-radius) var(--media-preview-border-radius)
          var(--media-preview-border-radius) var(--media-preview-border-radius));
        padding: var(--media-preview-time-padding, 3.5px 9px);
        margin: var(--media-preview-time-margin, 0);
        text-shadow: var(--media-preview-time-text-shadow, 0 0 4px rgb(0 0 0 / .75));
        transform: translateX(min(
          max(calc(50% - var(--_box-width) / 2),
          calc(var(--_box-shift, 0))),
          calc(var(--_box-width) / 2 - 50%)
        ));
      }

      :host([${i.MEDIA_PREVIEW_IMAGE}]) media-preview-time-display,
      :host([${i.MEDIA_PREVIEW_IMAGE}]) ::slotted(media-preview-time-display) {
        transition-delay: var(--media-preview-transition-delay-in, .25s);
        border-radius: var(--media-preview-time-border-radius,
          0 0 var(--media-preview-border-radius) var(--media-preview-border-radius));
        min-width: 100%;
      }

      :host([${i.MEDIA_PREVIEW_TIME}]:hover) {
        --media-time-range-hover-display: block;
      }

      [part~="arrow"],
      ::slotted([part~="arrow"]) {
        display: var(--media-box-arrow-display, inline-block);
        transform: translateX(min(
          max(calc(50% - var(--_box-width) / 2 + var(--media-box-arrow-offset)),
          calc(var(--_box-shift, 0))),
          calc(var(--_box-width) / 2 - 50% - var(--media-box-arrow-offset))
        ));
        
        border-color: transparent;
        border-top-color: var(--media-box-arrow-background, var(--_control-background));
        border-width: var(--media-box-arrow-border-width,
          var(--media-box-arrow-height, 5px) var(--media-box-arrow-width, 6px) 0);
        border-style: solid;
        justify-content: center;
        height: 0;
      }
    </style>
    <div id="preview-rail">
      <slot name="preview" part="box preview-box">
        <media-preview-thumbnail>
          <template shadowrootmode="${za.shadowRootOptions.mode}">
            ${za.getTemplateHTML({})}
          </template>
        </media-preview-thumbnail>
        <media-preview-chapter-display></media-preview-chapter-display>
        <media-preview-time-display></media-preview-time-display>
        <slot name="preview-arrow"><div part="arrow"></div></slot>
      </slot>
    </div>
    <div id="current-rail">
      <slot name="current" part="box current-box">
        
      </slot>
    </div>
  `},T.customElements.get(`media-time-range`)||T.customElements.define(`media-time-range`,Uo);var Wo=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Go=(e,t,n)=>(Wo(e,t,`read from private field`),n?n.call(e):t.get(e)),Ko=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},qo,Jo=1,Yo=e=>e.mediaMuted?0:e.mediaVolume,Xo=e=>`${Math.round(e*100)}%`,Zo=class extends Ma{constructor(){super(...arguments),Ko(this,qo,()=>{let t=this.range.value,n=new T.CustomEvent(e.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:t});this.dispatchEvent(n)})}static get observedAttributes(){return[...super.observedAttributes,i.MEDIA_VOLUME,i.MEDIA_MUTED,i.MEDIA_VOLUME_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),this.range.setAttribute(`aria-label`,k(`volume`)),this.range.addEventListener(`input`,Go(this,qo))}disconnectedCallback(){this.range.removeEventListener(`input`,Go(this,qo)),super.disconnectedCallback()}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),(e===i.MEDIA_VOLUME||e===i.MEDIA_MUTED)&&(this.range.valueAsNumber=Yo(this),this.range.setAttribute(`aria-valuetext`,Xo(this.range.valueAsNumber)),this.updateBar())}get mediaVolume(){return y(this,i.MEDIA_VOLUME,Jo)}set mediaVolume(e){b(this,i.MEDIA_VOLUME,e)}get mediaMuted(){return x(this,i.MEDIA_MUTED)}set mediaMuted(e){S(this,i.MEDIA_MUTED,e)}get mediaVolumeUnavailable(){return C(this,i.MEDIA_VOLUME_UNAVAILABLE)}set mediaVolumeUnavailable(e){w(this,i.MEDIA_VOLUME_UNAVAILABLE,e)}};qo=new WeakMap,T.customElements.get(`media-volume-range`)||T.customElements.define(`media-volume-range`,Zo);
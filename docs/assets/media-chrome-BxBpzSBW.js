var e={MEDIA_PLAY_REQUEST:`mediaplayrequest`,MEDIA_PAUSE_REQUEST:`mediapauserequest`,MEDIA_MUTE_REQUEST:`mediamuterequest`,MEDIA_UNMUTE_REQUEST:`mediaunmuterequest`,MEDIA_LOOP_REQUEST:`medialooprequest`,MEDIA_VOLUME_REQUEST:`mediavolumerequest`,MEDIA_SEEK_REQUEST:`mediaseekrequest`,MEDIA_AIRPLAY_REQUEST:`mediaairplayrequest`,MEDIA_ENTER_FULLSCREEN_REQUEST:`mediaenterfullscreenrequest`,MEDIA_EXIT_FULLSCREEN_REQUEST:`mediaexitfullscreenrequest`,MEDIA_PREVIEW_REQUEST:`mediapreviewrequest`,MEDIA_ENTER_PIP_REQUEST:`mediaenterpiprequest`,MEDIA_EXIT_PIP_REQUEST:`mediaexitpiprequest`,MEDIA_ENTER_CAST_REQUEST:`mediaentercastrequest`,MEDIA_EXIT_CAST_REQUEST:`mediaexitcastrequest`,MEDIA_SHOW_TEXT_TRACKS_REQUEST:`mediashowtexttracksrequest`,MEDIA_HIDE_TEXT_TRACKS_REQUEST:`mediahidetexttracksrequest`,MEDIA_SHOW_SUBTITLES_REQUEST:`mediashowsubtitlesrequest`,MEDIA_DISABLE_SUBTITLES_REQUEST:`mediadisablesubtitlesrequest`,MEDIA_TOGGLE_SUBTITLES_REQUEST:`mediatogglesubtitlesrequest`,MEDIA_PLAYBACK_RATE_REQUEST:`mediaplaybackraterequest`,MEDIA_RENDITION_REQUEST:`mediarenditionrequest`,MEDIA_AUDIO_TRACK_REQUEST:`mediaaudiotrackrequest`,MEDIA_SEEK_TO_LIVE_REQUEST:`mediaseektoliverequest`,REGISTER_MEDIA_STATE_RECEIVER:`registermediastatereceiver`,UNREGISTER_MEDIA_STATE_RECEIVER:`unregistermediastatereceiver`},t={MEDIA_CHROME_ATTRIBUTES:`mediachromeattributes`,MEDIA_CONTROLLER:`mediacontroller`},n={MEDIA_AIRPLAY_UNAVAILABLE:`mediaAirplayUnavailable`,MEDIA_AUDIO_TRACK_ENABLED:`mediaAudioTrackEnabled`,MEDIA_AUDIO_TRACK_LIST:`mediaAudioTrackList`,MEDIA_AUDIO_TRACK_UNAVAILABLE:`mediaAudioTrackUnavailable`,MEDIA_BUFFERED:`mediaBuffered`,MEDIA_CAST_UNAVAILABLE:`mediaCastUnavailable`,MEDIA_CHAPTERS_CUES:`mediaChaptersCues`,MEDIA_CURRENT_TIME:`mediaCurrentTime`,MEDIA_DURATION:`mediaDuration`,MEDIA_ENDED:`mediaEnded`,MEDIA_ERROR:`mediaError`,MEDIA_ERROR_CODE:`mediaErrorCode`,MEDIA_ERROR_MESSAGE:`mediaErrorMessage`,MEDIA_FULLSCREEN_UNAVAILABLE:`mediaFullscreenUnavailable`,MEDIA_HAS_PLAYED:`mediaHasPlayed`,MEDIA_HAS_SEEKED:`mediaHasSeeked`,MEDIA_HEIGHT:`mediaHeight`,MEDIA_IS_AIRPLAYING:`mediaIsAirplaying`,MEDIA_IS_CASTING:`mediaIsCasting`,MEDIA_IS_FULLSCREEN:`mediaIsFullscreen`,MEDIA_IS_PIP:`mediaIsPip`,MEDIA_LOADING:`mediaLoading`,MEDIA_MUTED:`mediaMuted`,MEDIA_LOOP:`mediaLoop`,MEDIA_PAUSED:`mediaPaused`,MEDIA_PIP_UNAVAILABLE:`mediaPipUnavailable`,MEDIA_PLAYBACK_RATE:`mediaPlaybackRate`,MEDIA_PREVIEW_CHAPTER:`mediaPreviewChapter`,MEDIA_PREVIEW_COORDS:`mediaPreviewCoords`,MEDIA_PREVIEW_IMAGE:`mediaPreviewImage`,MEDIA_PREVIEW_TIME:`mediaPreviewTime`,MEDIA_RENDITION_LIST:`mediaRenditionList`,MEDIA_RENDITION_SELECTED:`mediaRenditionSelected`,MEDIA_RENDITION_UNAVAILABLE:`mediaRenditionUnavailable`,MEDIA_SEEKABLE:`mediaSeekable`,MEDIA_STREAM_TYPE:`mediaStreamType`,MEDIA_SUBTITLES_LIST:`mediaSubtitlesList`,MEDIA_SUBTITLES_SHOWING:`mediaSubtitlesShowing`,MEDIA_TARGET_LIVE_WINDOW:`mediaTargetLiveWindow`,MEDIA_TIME_IS_LIVE:`mediaTimeIsLive`,MEDIA_VOLUME:`mediaVolume`,MEDIA_VOLUME_LEVEL:`mediaVolumeLevel`,MEDIA_VOLUME_UNAVAILABLE:`mediaVolumeUnavailable`,MEDIA_LANG:`mediaLang`,MEDIA_WIDTH:`mediaWidth`},r=Object.entries(n),i=r.reduce((e,[t,n])=>(e[t]=n.toLowerCase(),e),{}),a=r.reduce((e,[t,n])=>(e[t]=n.toLowerCase(),e),{USER_INACTIVE_CHANGE:`userinactivechange`,BREAKPOINTS_CHANGE:`breakpointchange`,BREAKPOINTS_COMPUTED:`breakpointscomputed`});Object.entries(a).reduce((e,[t,n])=>{let r=i[t];return r&&(e[n]=r),e},{userinactivechange:`userinactive`});var o=Object.entries(i).reduce((e,[t,n])=>{let r=a[t];return r&&(e[n]=r),e},{userinactive:`userinactivechange`}),s={SUBTITLES:`subtitles`,CAPTIONS:`captions`,DESCRIPTIONS:`descriptions`,CHAPTERS:`chapters`,METADATA:`metadata`},c={DISABLED:`disabled`,HIDDEN:`hidden`,SHOWING:`showing`},l={MOUSE:`mouse`,PEN:`pen`,TOUCH:`touch`},u={UNAVAILABLE:`unavailable`,UNSUPPORTED:`unsupported`},d={LIVE:`live`,ON_DEMAND:`on-demand`,UNKNOWN:`unknown`},f={INLINE:`inline`,FULLSCREEN:`fullscreen`,PICTURE_IN_PICTURE:`picture-in-picture`};function p(e){let t={};for(let n of e)t[n.name]=n.value;return t}function m(e){return h(e)??_(e,`media-controller`)}function h(e){let{MEDIA_CONTROLLER:n}=t,r=e.getAttribute(n);if(r)return te(e)?.getElementById(r)}var g=(e,t)=>!e||!t?!1:e?.contains(t)?!0:g(e,t.getRootNode().host),_=(e,t)=>e?e.closest(t)||_(e.getRootNode().host,t):null;function ee(e=document){let t=e?.activeElement;return t?ee(t.shadowRoot)??t:null}function te(e){let t=(e?.getRootNode)?.call(e);return t instanceof ShadowRoot||t instanceof Document?t:null}function ne(e,{depth:t=3,checkOpacity:n=!0,checkVisibilityCSS:r=!0}={}){if(e.checkVisibility)return e.checkVisibility({checkOpacity:n,checkVisibilityCSS:r});let i=e;for(;i&&t>0;){let e=getComputedStyle(i);if(n&&e.opacity===`0`||r&&e.visibility===`hidden`||e.display===`none`)return!1;i=i.parentElement,t--}return!0}function re(e,t,n,r){let i=r.x-n.x,a=r.y-n.y,o=i*i+a*a;if(o===0)return 0;let s=((e-n.x)*i+(t-n.y)*a)/o;return Math.max(0,Math.min(1,s))}function v(e,t){return ie(e,e=>e===t)||ae(e,t)}function ie(e,t){let n;for(n of e.querySelectorAll(`style:not([media])`)??[]){let e;try{e=n.sheet?.cssRules}catch{continue}for(let n of e??[])if(t(n.selectorText))return n}}function ae(e,t){let n=e.querySelectorAll(`style:not([media])`)??[],r=n?.[n.length-1];if(!r?.sheet)return console.warn(`Media Chrome: No style sheet found on style tag of`,e),{style:{setProperty:()=>{},removeProperty:()=>``,getPropertyValue:()=>``}};let i=r?.sheet.insertRule(`${t}{}`,r.sheet.cssRules.length);return r.sheet.cssRules?.[i]}function y(e,t,n=NaN){let r=e.getAttribute(t);return r==null?n:+r}function b(e,t,n){let r=+n;n==null||Number.isNaN(r)?e.hasAttribute(t)&&e.removeAttribute(t):y(e,t,void 0)!==r&&e.setAttribute(t,`${r}`)}function x(e,t){return e.hasAttribute(t)}function S(e,t,n){n==null?e.hasAttribute(t)&&e.removeAttribute(t):x(e,t)!=n&&e.toggleAttribute(t,n)}function C(e,t,n=null){return e.getAttribute(t)??n}function w(e,t,n){if(n==null){e.hasAttribute(t)&&e.removeAttribute(t);return}let r=`${n}`;C(e,t,void 0)!==r&&e.setAttribute(t,r)}var oe=class{addEventListener(){}removeEventListener(){}dispatchEvent(){return!0}},se=class extends oe{},ce=class extends se{constructor(){super(...arguments),this.role=null}},le=class{observe(){}unobserve(){}disconnect(){}},ue={createElement:function(){return new de.HTMLElement},createElementNS:function(){return new de.HTMLElement},addEventListener(){},removeEventListener(){},dispatchEvent(e){return!1}},de={ResizeObserver:le,document:ue,Node:se,Element:ce,HTMLElement:class extends ce{constructor(){super(...arguments),this.innerHTML=``}get content(){return new de.DocumentFragment}},DocumentFragment:class extends oe{},customElements:{get:function(){},define:function(){},whenDefined:function(){}},localStorage:{getItem(e){return null},setItem(e,t){},removeItem(e){}},CustomEvent:function(){},getComputedStyle:function(){},navigator:{languages:[],get userAgent(){return``}},matchMedia(e){return{matches:!1,media:e}},DOMParser:class{parseFromString(e,t){return{body:{textContent:e}}}}},fe=`global`in globalThis&&(globalThis==null?void 0:globalThis.global)===globalThis||typeof window>`u`||window.customElements===void 0,pe=Object.keys(de).every(e=>e in globalThis),T=fe&&!pe?de:globalThis,E=fe&&!pe?ue:globalThis.document,me={PLACEMENT:`placement`,BOUNDS:`bounds`},he=class extends T.HTMLElement{constructor(){if(super(),this.updateXOffset=()=>{if(!ne(this,{checkOpacity:!1,checkVisibilityCSS:!1}))return;let e=this.placement;if(e===`left`||e===`right`){this.style.removeProperty(`--media-tooltip-offset-x`);return}let t=getComputedStyle(this),n=_(this,`#`+this.bounds)??m(this);if(!n)return;let{x:r,width:i}=n.getBoundingClientRect(),{x:a,width:o}=this.getBoundingClientRect(),s=a+o,c=r+i,l=t.getPropertyValue(`--media-tooltip-offset-x`),u=l?parseFloat(l.replace(`px`,``)):0,d=t.getPropertyValue(`--media-tooltip-container-margin`),f=d?parseFloat(d.replace(`px`,``)):0,p=a-r+u-f,h=s-c+u+f;p<0?this.style.setProperty(`--media-tooltip-offset-x`,`${p}px`):h>0?this.style.setProperty(`--media-tooltip-offset-x`,`${h}px`):this.style.removeProperty(`--media-tooltip-offset-x`)},!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=p(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}if(this.arrowEl=this.shadowRoot.querySelector(`#arrow`),Object.prototype.hasOwnProperty.call(this,`placement`)){let e=this.placement;delete this.placement,this.placement=e}}static get observedAttributes(){return[me.PLACEMENT,me.BOUNDS]}get placement(){return C(this,me.PLACEMENT)}set placement(e){w(this,me.PLACEMENT,e)}get bounds(){return C(this,me.BOUNDS)}set bounds(e){w(this,me.BOUNDS,e)}};he.shadowRootOptions={mode:`open`},he.getTemplateHTML=function(e){return`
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
  `},T.customElements.get(`media-tooltip`)||T.customElements.define(`media-tooltip`,he);var ge=he,_e=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},D=(e,t,n)=>(_e(e,t,`read from private field`),n?n.call(e):t.get(e)),ve=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},ye=(e,t,n,r)=>(_e(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),be=(e,t,n)=>(_e(e,t,`access private method`),n),xe,Se,Ce,we,Te,Ee,De,Oe,ke,Ae={TOOLTIP_PLACEMENT:`tooltipplacement`,DISABLED:`disabled`,NO_TOOLTIP:`notooltip`},je=class extends T.HTMLElement{constructor(){if(super(),ve(this,Ce),ve(this,Oe),ve(this,xe,void 0),this.preventClick=!1,this.tooltipEl=null,ve(this,Se,e=>{this.preventClick||this.handleClick(e),setTimeout(D(this,Te),0)}),ve(this,Te,()=>{var e,t;(t=(e=this.tooltipEl)?.updateXOffset)==null||t.call(e)}),ve(this,Ee,e=>{let{key:t}=e;this.keysUsed.includes(t)?this.preventClick||this.handleClick(e):this.removeEventListener(`keyup`,D(this,Ee))}),ve(this,De,e=>{let{metaKey:t,altKey:n,key:r}=e;t||n||!this.keysUsed.includes(r)?this.removeEventListener(`keyup`,D(this,Ee)):this.addEventListener(`keyup`,D(this,Ee),{once:!0})}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=p(this.attributes),t=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(t):this.shadowRoot.innerHTML=t}this.tooltipEl=this.shadowRoot.querySelector(`media-tooltip`)}static get observedAttributes(){return[`disabled`,Ae.TOOLTIP_PLACEMENT,t.MEDIA_CONTROLLER,i.MEDIA_LANG]}enable(){this.addEventListener(`click`,D(this,Se)),this.addEventListener(`keydown`,D(this,De)),this.tabIndex=0}disable(){this.removeEventListener(`click`,D(this,Se)),this.removeEventListener(`keydown`,D(this,De)),this.removeEventListener(`keyup`,D(this,Ee)),this.tabIndex=-1}attributeChangedCallback(e,n,r){var a,o,s,c;e===t.MEDIA_CONTROLLER?(n&&((o=(a=D(this,xe))?.unassociateElement)==null||o.call(a,this),ye(this,xe,null)),r&&this.isConnected&&(ye(this,xe,this.getRootNode()?.getElementById(r)),(c=(s=D(this,xe))?.associateElement)==null||c.call(s,this))):e===`disabled`&&r!==n?r==null?this.enable():this.disable():e===Ae.TOOLTIP_PLACEMENT&&this.tooltipEl&&r!==n?this.tooltipEl.placement=r:e===i.MEDIA_LANG&&(this.shadowRoot.querySelector(`slot[name="tooltip-content"]`).innerHTML=this.constructor.getTooltipContentHTML()),be(this,Ce,we).call(this)&&D(this,Te).call(this)}connectedCallback(){var e,n;let{style:r}=v(this.shadowRoot,`:host`);r.setProperty(`display`,`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),this.hasAttribute(`disabled`)?this.disable():this.enable(),this.setAttribute(`role`,`button`);let i=this.getAttribute(t.MEDIA_CONTROLLER);i&&(ye(this,xe,this.getRootNode()?.getElementById(i)),(n=(e=D(this,xe))?.associateElement)==null||n.call(e,this)),T.customElements.whenDefined(`media-tooltip`).then(()=>be(this,Oe,ke).call(this))}disconnectedCallback(){var e,t;this.disable(),(t=(e=D(this,xe))?.unassociateElement)==null||t.call(e,this),ye(this,xe,null),this.removeEventListener(`mouseenter`,D(this,Te)),this.removeEventListener(`focus`,D(this,Te)),this.removeEventListener(`click`,D(this,Se))}get keysUsed(){return[`Enter`,` `]}get tooltipPlacement(){return C(this,Ae.TOOLTIP_PLACEMENT)}set tooltipPlacement(e){w(this,Ae.TOOLTIP_PLACEMENT,e)}get mediaController(){return C(this,t.MEDIA_CONTROLLER)}set mediaController(e){w(this,t.MEDIA_CONTROLLER,e)}get disabled(){return x(this,Ae.DISABLED)}set disabled(e){S(this,Ae.DISABLED,e)}get noTooltip(){return x(this,Ae.NO_TOOLTIP)}set noTooltip(e){S(this,Ae.NO_TOOLTIP,e)}handleClick(e){}};xe=new WeakMap,Se=new WeakMap,Ce=new WeakSet,we=function(){try{return this.matches(`:hover, :focus-visible`)}catch{return this.matches(`:hover, :focus`)}},Te=new WeakMap,Ee=new WeakMap,De=new WeakMap,Oe=new WeakSet,ke=function(){this.addEventListener(`mouseenter`,D(this,Te)),this.addEventListener(`focus`,D(this,Te)),this.addEventListener(`click`,D(this,Se));let e=this.tooltipPlacement;e&&this.tooltipEl&&(this.tooltipEl.placement=e)},je.shadowRootOptions={mode:`open`},je.getTemplateHTML=function(e,t={}){return`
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
        <template shadowrootmode="${ge.shadowRootOptions.mode}">
          ${ge.getTemplateHTML({})}
        </template>
        <slot name="tooltip-content">
          ${this.getTooltipContentHTML(e)}
        </slot>
      </media-tooltip>
    </slot>
  `},je.getSlotTemplateHTML=function(e,t){return`
    <slot></slot>
  `},je.getTooltipContentHTML=function(){return``},T.customElements.get(`media-chrome-button`)||T.customElements.define(`media-chrome-button`,je);var Me=(e=``)=>e.split(/\s+/),Ne=(e=``)=>{let[t,n,r]=e.split(`:`),i=r===void 0?void 0:decodeURIComponent(r);return{kind:t===`cc`?s.CAPTIONS:s.SUBTITLES,language:n,label:i}},Pe=(e=``,t={})=>Me(e).map(e=>{let n=Ne(e);return{...t,...n}}),Fe=e=>e?Array.isArray(e)?e.map(e=>typeof e==`string`?Ne(e):e):typeof e==`string`?Pe(e):[e]:[],Ie=({kind:e,label:t,language:n}={kind:`subtitles`})=>`${e===`captions`?`cc`:`sb`}:${n}:${encodeURIComponent(t??``)}`,Le=(e=[])=>Array.prototype.map.call(e,Ie).join(` `),Re=(e,t)=>n=>n[e]===t,ze=e=>{let t=Object.entries(e).map(([e,t])=>Re(e,t));return e=>t.every(t=>t(e))},Be=(e,t=[],n=[])=>{let r=Fe(n).map(ze);Array.from(t).filter(e=>r.some(t=>t(e))).forEach(t=>{t.mode=e})},Ve=(e,t=()=>!0)=>{if(!e?.textTracks)return[];let n=typeof t==`function`?t:ze(t);return Array.from(e.textTracks).filter(n)},He=e=>!!e.mediaSubtitlesShowing?.length||e.hasAttribute(i.MEDIA_SUBTITLES_SHOWING),Ue={en:{"Start airplay":`Start airplay`,"Stop airplay":`Stop airplay`,Audio:`Audio`,Captions:`Captions`,"Enable captions":`Enable captions`,"Disable captions":`Disable captions`,"Start casting":`Start casting`,"Stop casting":`Stop casting`,"Enter fullscreen mode":`Enter fullscreen mode`,"Exit fullscreen mode":`Exit fullscreen mode`,Mute:`Mute`,Unmute:`Unmute`,Loop:`Loop`,"Enter picture in picture mode":`Enter picture in picture mode`,"Exit picture in picture mode":`Exit picture in picture mode`,Play:`Play`,Pause:`Pause`,"Playback rate":`Playback rate`,"Playback rate {playbackRate}":`Playback rate {playbackRate}`,Quality:`Quality`,"Seek backward":`Seek backward`,"Seek forward":`Seek forward`,Settings:`Settings`,Auto:`Auto`,"audio player":`audio player`,"video player":`video player`,volume:`volume`,seek:`seek`,"closed captions":`closed captions`,"current playback rate":`current playback rate`,"playback time":`playback time`,"media loading":`media loading`,settings:`settings`,"audio tracks":`audio tracks`,quality:`quality`,play:`play`,pause:`pause`,mute:`mute`,unmute:`unmute`,"chapter: {chapterName}":`chapter: {chapterName}`,live:`live`,Off:`Off`,"start airplay":`start airplay`,"stop airplay":`stop airplay`,"start casting":`start casting`,"stop casting":`stop casting`,"enter fullscreen mode":`enter fullscreen mode`,"exit fullscreen mode":`exit fullscreen mode`,"enter picture in picture mode":`enter picture in picture mode`,"exit picture in picture mode":`exit picture in picture mode`,"seek to live":`seek to live`,"playing live":`playing live`,"seek back {seekOffset} seconds":`seek back {seekOffset} seconds`,"seek forward {seekOffset} seconds":`seek forward {seekOffset} seconds`,"Network Error":`Network Error`,"Decode Error":`Decode Error`,"Source Not Supported":`Source Not Supported`,"Encryption Error":`Encryption Error`,"A network error caused the media download to fail.":`A network error caused the media download to fail.`,"A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.":`A media error caused playback to be aborted. The media could be corrupt or your browser does not support this format.`,"An unsupported error occurred. The server or network failed, or your browser does not support this format.":`An unsupported error occurred. The server or network failed, or your browser does not support this format.`,"The media is encrypted and there are no keys to decrypt it.":`The media is encrypted and there are no keys to decrypt it.`,hour:`hour`,hours:`hours`,minute:`minute`,minutes:`minutes`,second:`second`,seconds:`seconds`,"{time} remaining":`{time} remaining`,"{currentTime} of {totalTime}":`{currentTime} of {totalTime}`,"video not loaded, unknown time.":`video not loaded, unknown time.`}},We=globalThis.navigator?.language||`en`,Ge=e=>{We=e},Ke=e=>{let[t]=We.split(`-`);return Ue[We]?.[e]||Ue[t]?.[e]||Ue.en?.[e]||e},qe=()=>{let[e]=We.split(`-`);return Ue[We]?We:Ue[e]?e:`en`},O=(e,t={})=>Ke(e).replace(/\{(\w+)\}/g,(e,n)=>n in t?String(t[n]):`{${n}}`),Je=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M22.83 5.68a2.58 2.58 0 0 0-2.3-2.5c-3.62-.24-11.44-.24-15.06 0a2.58 2.58 0 0 0-2.3 2.5c-.23 4.21-.23 8.43 0 12.64a2.58 2.58 0 0 0 2.3 2.5c3.62.24 11.44.24 15.06 0a2.58 2.58 0 0 0 2.3-2.5c.23-4.21.23-8.43 0-12.64Zm-11.39 9.45a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.92 3.92 0 0 1 .92-2.77 3.18 3.18 0 0 1 2.43-1 2.94 2.94 0 0 1 2.13.78c.364.359.62.813.74 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.17 1.61 1.61 0 0 0-1.29.58 2.79 2.79 0 0 0-.5 1.89 3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.48 1.48 0 0 0 1-.37 2.1 2.1 0 0 0 .59-1.14l1.4.44a3.23 3.23 0 0 1-1.07 1.69Zm7.22 0a3.07 3.07 0 0 1-1.91.57 3.06 3.06 0 0 1-2.34-1 3.75 3.75 0 0 1-.92-2.67 3.88 3.88 0 0 1 .93-2.77 3.14 3.14 0 0 1 2.42-1 3 3 0 0 1 2.16.82 2.8 2.8 0 0 1 .73 1.31l-1.43.35a1.49 1.49 0 0 0-1.51-1.21 1.61 1.61 0 0 0-1.29.58A2.79 2.79 0 0 0 15 12a3 3 0 0 0 .49 1.93 1.61 1.61 0 0 0 1.27.58 1.44 1.44 0 0 0 1-.37 2.1 2.1 0 0 0 .6-1.15l1.4.44a3.17 3.17 0 0 1-1.1 1.7Z"/>
</svg>`,Ye=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M17.73 14.09a1.4 1.4 0 0 1-1 .37 1.579 1.579 0 0 1-1.27-.58A3 3 0 0 1 15 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34A2.89 2.89 0 0 0 19 9.07a3 3 0 0 0-2.14-.78 3.14 3.14 0 0 0-2.42 1 3.91 3.91 0 0 0-.93 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.17 3.17 0 0 0 1.07-1.74l-1.4-.45c-.083.43-.3.822-.62 1.12Zm-7.22 0a1.43 1.43 0 0 1-1 .37 1.58 1.58 0 0 1-1.27-.58A3 3 0 0 1 7.76 12a2.8 2.8 0 0 1 .5-1.85 1.63 1.63 0 0 1 1.29-.57 1.47 1.47 0 0 1 1.51 1.2l1.43-.34a2.81 2.81 0 0 0-.74-1.32 2.94 2.94 0 0 0-2.13-.78 3.18 3.18 0 0 0-2.43 1 4 4 0 0 0-.92 2.78 3.74 3.74 0 0 0 .92 2.66 3.07 3.07 0 0 0 2.34 1 3.07 3.07 0 0 0 1.91-.57 3.23 3.23 0 0 0 1.07-1.74l-1.4-.45a2.06 2.06 0 0 1-.6 1.07Zm12.32-8.41a2.59 2.59 0 0 0-2.3-2.51C18.72 3.05 15.86 3 13 3c-2.86 0-5.72.05-7.53.17a2.59 2.59 0 0 0-2.3 2.51c-.23 4.207-.23 8.423 0 12.63a2.57 2.57 0 0 0 2.3 2.5c1.81.13 4.67.19 7.53.19 2.86 0 5.72-.06 7.53-.19a2.57 2.57 0 0 0 2.3-2.5c.23-4.207.23-8.423 0-12.63Zm-1.49 12.53a1.11 1.11 0 0 1-.91 1.11c-1.67.11-4.45.18-7.43.18-2.98 0-5.76-.07-7.43-.18a1.11 1.11 0 0 1-.91-1.11c-.21-4.14-.21-8.29 0-12.43a1.11 1.11 0 0 1 .91-1.11C7.24 4.56 10 4.49 13 4.49s5.76.07 7.43.18a1.11 1.11 0 0 1 .91 1.11c.21 4.14.21 8.29 0 12.43Z"/>
</svg>`,Xe=e=>{e.setAttribute(`aria-checked`,He(e).toString())},Ze=class extends je{static get observedAttributes(){return[...super.observedAttributes,i.MEDIA_SUBTITLES_LIST,i.MEDIA_SUBTITLES_SHOWING]}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`switch`),this.setAttribute(`aria-label`,O(`closed captions`)),Xe(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===i.MEDIA_SUBTITLES_SHOWING&&Xe(this)}get mediaSubtitlesList(){return Qe(this,i.MEDIA_SUBTITLES_LIST)}set mediaSubtitlesList(e){$e(this,i.MEDIA_SUBTITLES_LIST,e)}get mediaSubtitlesShowing(){return Qe(this,i.MEDIA_SUBTITLES_SHOWING)}set mediaSubtitlesShowing(e){$e(this,i.MEDIA_SUBTITLES_SHOWING,e)}handleClick(){this.dispatchEvent(new T.CustomEvent(e.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}))}};Ze.getSlotTemplateHTML=function(e){return`
    <style>
      :host([aria-checked="true"]) slot[name=off] {
        display: none !important;
      }

      
      :host(:not([aria-checked="true"])) slot[name=on] {
        display: none !important;
      }

      :host([aria-checked="true"]) slot[name=tooltip-enable],
      :host(:not([aria-checked="true"])) slot[name=tooltip-disable] {
        display: none;
      }
    </style>

    <slot name="icon">
      <slot name="on">${Je}</slot>
      <slot name="off">${Ye}</slot>
    </slot>
  `},Ze.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enable">${O(`Enable captions`)}</slot>
    <slot name="tooltip-disable">${O(`Disable captions`)}</slot>
  `};var Qe=(e,t)=>{let n=e.getAttribute(t);return n?Pe(n):[]},$e=(e,t,n)=>{if(!n?.length){e.removeAttribute(t);return}let r=Le(n);e.getAttribute(t)!==r&&e.setAttribute(t,r)};T.customElements.get(`media-captions-button`)||T.customElements.define(`media-captions-button`,Ze);var et=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},tt=(e,t,n)=>(et(e,t,`read from private field`),n?n.call(e):t.get(e)),nt=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},rt=(e,t,n,r)=>(et(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),it,at=class extends T.HTMLElement{constructor(){if(super(),nt(this,it,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=p(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[t.MEDIA_CONTROLLER]}attributeChangedCallback(e,n,r){var i,a,o,s;e===t.MEDIA_CONTROLLER&&(n&&((a=(i=tt(this,it))?.unassociateElement)==null||a.call(i,this),rt(this,it,null)),r&&this.isConnected&&(rt(this,it,this.getRootNode()?.getElementById(r)),(s=(o=tt(this,it))?.associateElement)==null||s.call(o,this)))}connectedCallback(){var e,n;let r=this.getAttribute(t.MEDIA_CONTROLLER);r&&(rt(this,it,this.getRootNode()?.getElementById(r)),(n=(e=tt(this,it))?.associateElement)==null||n.call(e,this))}disconnectedCallback(){var e,t;(t=(e=tt(this,it))?.unassociateElement)==null||t.call(e,this),rt(this,it,null)}};it=new WeakMap,at.shadowRootOptions={mode:`open`},at.getTemplateHTML=function(e){return`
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
  `},T.customElements.get(`media-control-bar`)||T.customElements.define(`media-control-bar`,at);var ot=new WeakMap,st=e=>{let t=ot.get(e);return t||ot.set(e,t=new Set),t},ct=new T.ResizeObserver(e=>{for(let t of e)for(let e of st(t.target))e(t)});function lt(e,t){st(e).add(t),ct.observe(e)}function ut(e,t){let n=st(e);n.delete(t),n.size||ct.unobserve(e)}var dt=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},k=(e,t,n)=>(dt(e,t,`read from private field`),n?n.call(e):t.get(e)),ft=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},pt=(e,t,n,r)=>(dt(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),A,mt=class extends T.HTMLElement{constructor(){if(super(),ft(this,A,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=p(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[t.MEDIA_CONTROLLER,i.MEDIA_PAUSED]}attributeChangedCallback(e,n,r){var i,a,o,s;e===t.MEDIA_CONTROLLER&&(n&&((a=(i=k(this,A))?.unassociateElement)==null||a.call(i,this),pt(this,A,null)),r&&this.isConnected&&(pt(this,A,this.getRootNode()?.getElementById(r)),(s=(o=k(this,A))?.associateElement)==null||s.call(o,this)))}connectedCallback(){var e,n;this.tabIndex=-1,this.setAttribute(`aria-hidden`,`true`),pt(this,A,ht(this)),this.getAttribute(t.MEDIA_CONTROLLER)&&((n=(e=k(this,A))?.associateElement)==null||n.call(e,this)),k(this,A)&&(k(this,A).addEventListener(`pointerdown`,this),k(this,A).addEventListener(`click`,this),k(this,A).hasAttribute(`tabindex`)||(k(this,A).tabIndex=0))}disconnectedCallback(){var e,n,r,i;this.getAttribute(t.MEDIA_CONTROLLER)&&((n=(e=k(this,A))?.unassociateElement)==null||n.call(e,this)),(r=k(this,A))==null||r.removeEventListener(`pointerdown`,this),(i=k(this,A))==null||i.removeEventListener(`click`,this),pt(this,A,null)}handleEvent(e){let t=e.composedPath()?.[0];if([`video`,`media-controller`].includes(t?.localName)){if(e.type===`pointerdown`)this._pointerType=e.pointerType;else if(e.type===`click`){let{clientX:t,clientY:n}=e,{left:r,top:i,width:a,height:o}=this.getBoundingClientRect(),s=t-r,c=n-i;if(s<0||c<0||s>a||c>o||a===0&&o===0)return;let u=this._pointerType||`mouse`;if(this._pointerType=void 0,u===l.TOUCH){this.handleTap(e);return}if(u===l.MOUSE||u===l.PEN){this.handleMouseClick(e);return}}}}get mediaPaused(){return x(this,i.MEDIA_PAUSED)}set mediaPaused(e){S(this,i.MEDIA_PAUSED,e)}handleTap(e){}handleMouseClick(t){let n=this.mediaPaused?e.MEDIA_PLAY_REQUEST:e.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new T.CustomEvent(n,{composed:!0,bubbles:!0}))}};A=new WeakMap,mt.shadowRootOptions={mode:`open`},mt.getTemplateHTML=function(e){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-gesture-receiver-display, inline-block));
        box-sizing: border-box;
      }
    </style>
  `};function ht(e){let n=e.getAttribute(t.MEDIA_CONTROLLER);return n?e.getRootNode()?.getElementById(n):_(e,`media-controller`)}T.customElements.get(`media-gesture-receiver`)||T.customElements.define(`media-gesture-receiver`,mt);var gt=mt,_t=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},j=(e,t,n)=>(_t(e,t,`read from private field`),n?n.call(e):t.get(e)),M=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},N=(e,t,n,r)=>(_t(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),P=(e,t,n)=>(_t(e,t,`access private method`),n),vt,yt,bt,xt,St,Ct,wt,Tt,Et,Dt,Ot,kt,At,jt,Mt,Nt,Pt,Ft,It,Lt,F={AUDIO:`audio`,AUTOHIDE:`autohide`,BREAKPOINTS:`breakpoints`,GESTURES_DISABLED:`gesturesdisabled`,KEYBOARD_CONTROL:`keyboardcontrol`,NO_AUTOHIDE:`noautohide`,USER_INACTIVE:`userinactive`,AUTOHIDE_OVER_CONTROLS:`autohideovercontrols`},Rt=Object.values(i),zt=`sm:384 md:576 lg:768 xl:960`;function Bt(e){Vt(e.target,e.contentRect.width)}function Vt(e,t){if(!e.isConnected)return;let n=Ht(e.getAttribute(F.BREAKPOINTS)??zt),r=Ut(n,t),i=!1;if(Object.keys(n).forEach(t=>{r.includes(t)?e.hasAttribute(`breakpoint${t}`)||(e.setAttribute(`breakpoint${t}`,``),i=!0):e.hasAttribute(`breakpoint${t}`)&&(e.removeAttribute(`breakpoint${t}`),i=!0)}),i){let t=new CustomEvent(a.BREAKPOINTS_CHANGE,{detail:r});e.dispatchEvent(t)}e.breakpointsComputed||(e.breakpointsComputed=!0,e.dispatchEvent(new CustomEvent(a.BREAKPOINTS_COMPUTED,{bubbles:!0,composed:!0})))}function Ht(e){let t=e.split(/\s+/);return Object.fromEntries(t.map(e=>e.split(`:`)))}function Ut(e,t){return Object.keys(e).filter(n=>t>=parseInt(e[n]))}var Wt=class extends T.HTMLElement{constructor(){if(super(),M(this,Et),M(this,Ot),M(this,At),M(this,Mt),M(this,Pt),M(this,vt,void 0),M(this,yt,0),M(this,bt,null),M(this,xt,null),M(this,St,void 0),this.breakpointsComputed=!1,M(this,Ct,e=>{let t=this.media;for(let n of e){if(n.type!==`childList`)continue;let e=n.removedNodes;for(let r of e){if(r.slot!=`media`||n.target!=this)continue;let e=n.previousSibling&&n.previousSibling.previousElementSibling;if(!e||!t)this.mediaUnsetCallback(r);else{let t=e.slot!==`media`;for(;(e=e.previousSibling)!==null;)e.slot==`media`&&(t=!1);t&&this.mediaUnsetCallback(r)}}if(t)for(let e of n.addedNodes)e===t&&this.handleMediaUpdated(t)}}),M(this,wt,!1),M(this,Tt,e=>{j(this,wt)||(setTimeout(()=>{Bt(e),N(this,wt,!1)},0),N(this,wt,!0))}),M(this,It,void 0),M(this,Lt,()=>{j(this,It).assignedElements({flatten:!0}).length?this.handleMediaUpdated(this.media):j(this,bt)&&this.mediaUnsetCallback(j(this,bt))}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=p(this.attributes),t=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(t):this.shadowRoot.innerHTML=t}N(this,vt,new MutationObserver(j(this,Ct)))}static get observedAttributes(){return[F.AUTOHIDE,F.GESTURES_DISABLED].concat(Rt).filter(e=>![i.MEDIA_RENDITION_LIST,i.MEDIA_AUDIO_TRACK_LIST,i.MEDIA_CHAPTERS_CUES,i.MEDIA_WIDTH,i.MEDIA_HEIGHT,i.MEDIA_ERROR,i.MEDIA_ERROR_MESSAGE].includes(e))}attributeChangedCallback(e,t,n){e.toLowerCase()==F.AUTOHIDE&&(this.autohide=n)}get media(){let e=this.querySelector(`:scope > [slot=media]`);return e?.nodeName==`SLOT`&&(e=e.assignedElements({flatten:!0})[0]),e}async handleMediaUpdated(e){e&&(N(this,bt,e),e.localName.includes(`-`)&&await T.customElements.whenDefined(e.localName),this.mediaSetCallback(e))}connectedCallback(){var e;j(this,vt).observe(this,{childList:!0,subtree:!0}),lt(this,j(this,Tt));let t=this.getAttribute(F.AUDIO)==null?O(`video player`):O(`audio player`);this.setAttribute(`role`,`region`),this.setAttribute(`aria-label`,t),this.handleMediaUpdated(this.media),this.setAttribute(F.USER_INACTIVE,``),Vt(this,this.getBoundingClientRect().width);let n=this.querySelector(`:scope > slot[slot=media]`);n&&(N(this,It,n),j(this,It).addEventListener(`slotchange`,j(this,Lt))),this.addEventListener(`pointerdown`,this),this.addEventListener(`pointermove`,this),this.addEventListener(`pointerup`,this),this.addEventListener(`mouseleave`,this),this.addEventListener(`keyup`,this),(e=T.window)==null||e.addEventListener(`mouseup`,this)}disconnectedCallback(){var e;ut(this,j(this,Tt)),clearTimeout(j(this,xt)),j(this,vt).disconnect(),this.media&&this.mediaUnsetCallback(this.media),(e=T.window)==null||e.removeEventListener(`mouseup`,this),this.removeEventListener(`pointerdown`,this),this.removeEventListener(`pointermove`,this),this.removeEventListener(`pointerup`,this),this.removeEventListener(`mouseleave`,this),this.removeEventListener(`keyup`,this),j(this,It)&&(j(this,It).removeEventListener(`slotchange`,j(this,Lt)),N(this,It,null)),N(this,wt,!1)}mediaSetCallback(e){}mediaUnsetCallback(e){N(this,bt,null)}handleEvent(e){switch(e.type){case`pointerdown`:N(this,yt,e.timeStamp);break;case`pointermove`:P(this,Et,Dt).call(this,e);break;case`pointerup`:P(this,Ot,kt).call(this,e);break;case`mouseleave`:P(this,At,jt).call(this);break;case`mouseup`:this.removeAttribute(F.KEYBOARD_CONTROL);break;case`keyup`:P(this,Pt,Ft).call(this),this.setAttribute(F.KEYBOARD_CONTROL,``)}}set autohide(e){let t=Number(e);N(this,St,isNaN(t)?0:t)}get autohide(){return(j(this,St)===void 0?2:j(this,St)).toString()}get breakpoints(){return C(this,F.BREAKPOINTS)}set breakpoints(e){w(this,F.BREAKPOINTS,e)}get audio(){return x(this,F.AUDIO)}set audio(e){S(this,F.AUDIO,e)}get gesturesDisabled(){return x(this,F.GESTURES_DISABLED)}set gesturesDisabled(e){S(this,F.GESTURES_DISABLED,e)}get keyboardControl(){return x(this,F.KEYBOARD_CONTROL)}set keyboardControl(e){S(this,F.KEYBOARD_CONTROL,e)}get noAutohide(){return x(this,F.NO_AUTOHIDE)}set noAutohide(e){S(this,F.NO_AUTOHIDE,e)}get autohideOverControls(){return x(this,F.AUTOHIDE_OVER_CONTROLS)}set autohideOverControls(e){S(this,F.AUTOHIDE_OVER_CONTROLS,e)}get userInteractive(){return x(this,F.USER_INACTIVE)}set userInteractive(e){S(this,F.USER_INACTIVE,e)}};vt=new WeakMap,yt=new WeakMap,bt=new WeakMap,xt=new WeakMap,St=new WeakMap,Ct=new WeakMap,wt=new WeakMap,Tt=new WeakMap,Et=new WeakSet,Dt=function(e){if(e.pointerType!==`mouse`&&e.timeStamp-j(this,yt)<250)return;P(this,Mt,Nt).call(this),clearTimeout(j(this,xt));let t=this.hasAttribute(F.AUTOHIDE_OVER_CONTROLS);([this,this.media].includes(e.target)||t)&&P(this,Pt,Ft).call(this)},Ot=new WeakSet,kt=function(e){if(e.pointerType===`touch`){let t=!this.hasAttribute(F.USER_INACTIVE);[this,this.media].includes(e.target)&&t?P(this,At,jt).call(this):P(this,Pt,Ft).call(this)}else e.composedPath().some(e=>[`media-play-button`,`media-fullscreen-button`].includes(e?.localName))&&P(this,Pt,Ft).call(this)},At=new WeakSet,jt=function(){if(j(this,St)<0||this.hasAttribute(F.USER_INACTIVE))return;this.setAttribute(F.USER_INACTIVE,``);let e=new T.CustomEvent(a.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!0});this.dispatchEvent(e)},Mt=new WeakSet,Nt=function(){if(!this.hasAttribute(F.USER_INACTIVE))return;this.removeAttribute(F.USER_INACTIVE);let e=new T.CustomEvent(a.USER_INACTIVE_CHANGE,{composed:!0,bubbles:!0,detail:!1});this.dispatchEvent(e)},Pt=new WeakSet,Ft=function(){P(this,Mt,Nt).call(this),clearTimeout(j(this,xt));let e=parseInt(this.autohide);e<0||N(this,xt,setTimeout(()=>{P(this,At,jt).call(this)},e*1e3))},It=new WeakMap,Lt=new WeakMap,Wt.shadowRootOptions={mode:`open`},Wt.getTemplateHTML=function(e){return`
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

      :host(:not([${F.AUDIO}])) [part~=layer]:not([part~=media-layer]) {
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

      
      :host([${F.AUDIO}]) slot[name=media] {
        display: var(--media-slot-display, none);
      }

      
      :host([${F.AUDIO}]) [part~=layer][part~=gesture-layer] {
        height: 0;
        display: block;
      }

      
      :host(:not([${F.AUDIO}])[${F.GESTURES_DISABLED}]) ::slotted([slot=gestures-chrome]),
          :host(:not([${F.AUDIO}])[${F.GESTURES_DISABLED}]) media-gesture-receiver[slot=gestures-chrome] {
        display: none;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not(media-loading-indicator):not([role=dialog]):not([hidden])) {
        pointer-events: auto;
      }

      :host(:not([${F.AUDIO}])) *[part~=layer][part~=centered-layer] {
        align-items: center;
        justify-content: center;
      }

      :host(:not([${F.AUDIO}])) ::slotted(media-gesture-receiver[slot=gestures-chrome]),
      :host(:not([${F.AUDIO}])) media-gesture-receiver[slot=gestures-chrome] {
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

      
      :host(:not([${F.AUDIO}])) .spacer {
        flex-grow: 1;
      }

      
      :host(:-webkit-full-screen) {
        
        width: 100% !important;
        height: 100% !important;
      }

      
      ::slotted(:not([slot=media]):not([slot=poster]):not([${F.NO_AUTOHIDE}]):not([hidden]):not([role=dialog])) {
        opacity: 1;
        transition: var(--media-control-transition-in, opacity 0.25s);
      }

      
      :host([${F.USER_INACTIVE}]:not([${i.MEDIA_PAUSED}]):not([${i.MEDIA_IS_AIRPLAYING}]):not([${i.MEDIA_IS_CASTING}]):not([${F.AUDIO}])) ::slotted(:not([slot=media]):not([slot=poster]):not([${F.NO_AUTOHIDE}]):not([role=dialog])) {
        opacity: 0;
        transition: var(--media-control-transition-out, opacity 1s);
      }

      :host([${F.USER_INACTIVE}]:not([${F.NO_AUTOHIDE}]):not([${i.MEDIA_PAUSED}]):not([${i.MEDIA_IS_CASTING}]):not([${F.AUDIO}])) ::slotted([slot=media]) {
        cursor: none;
      }

      :host([${F.USER_INACTIVE}][${F.AUTOHIDE_OVER_CONTROLS}]:not([${F.NO_AUTOHIDE}]):not([${i.MEDIA_PAUSED}]):not([${i.MEDIA_IS_CASTING}]):not([${F.AUDIO}])) * {
        --media-cursor: none;
        cursor: none;
      }


      ::slotted(media-control-bar)  {
        align-self: stretch;
      }

      
      
      :host(:not([${F.AUDIO}])[${i.MEDIA_HAS_PLAYED}]) slot[name=poster],
      :host(:not([${F.AUDIO}])[${i.MEDIA_STREAM_TYPE}="${d.ON_DEMAND}"][${i.MEDIA_HAS_SEEKED}]) slot[name=poster] {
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
        <template shadowrootmode="${gt.shadowRootOptions.mode}">
          ${gt.getTemplateHTML({})}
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
  `},T.customElements.get(`media-container`)||T.customElements.define(`media-container`,Wt);var Gt=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Kt=(e,t,n)=>(Gt(e,t,`read from private field`),n?n.call(e):t.get(e)),qt=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Jt=(e,t,n,r)=>(Gt(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Yt=(e,t,n)=>(Gt(e,t,`access private method`),n),Xt,Zt,Qt,$t,en,tn,nn,rn,an,on,sn,cn,ln,un,dn,fn={OPEN:`open`,ANCHOR:`anchor`},pn=class extends T.HTMLElement{constructor(){super(),qt(this,$t),qt(this,tn),qt(this,rn),qt(this,on),qt(this,cn),qt(this,un),qt(this,Xt,!1),qt(this,Zt,null),qt(this,Qt,null)}static get observedAttributes(){return[fn.OPEN,fn.ANCHOR]}get open(){return x(this,fn.OPEN)}set open(e){S(this,fn.OPEN,e)}handleEvent(e){switch(e.type){case`invoke`:Yt(this,on,sn).call(this,e);break;case`focusout`:Yt(this,cn,ln).call(this,e);break;case`keydown`:Yt(this,un,dn).call(this,e)}}connectedCallback(){Yt(this,$t,en).call(this),this.role||=`dialog`,this.addEventListener(`invoke`,this),this.addEventListener(`focusout`,this),this.addEventListener(`keydown`,this)}disconnectedCallback(){this.removeEventListener(`invoke`,this),this.removeEventListener(`focusout`,this),this.removeEventListener(`keydown`,this)}attributeChangedCallback(e,t,n){Yt(this,$t,en).call(this),e===fn.OPEN&&n!==t&&(this.open?Yt(this,tn,nn).call(this):Yt(this,rn,an).call(this))}focus(){Jt(this,Zt,ee());let e=!this.dispatchEvent(new Event(`focus`,{composed:!0,cancelable:!0})),t=!this.dispatchEvent(new Event(`focusin`,{composed:!0,bubbles:!0,cancelable:!0}));e||t||this.querySelector(`[autofocus], [tabindex]:not([tabindex="-1"]), [role="menu"]`)?.focus()}get keysUsed(){return[`Escape`,`Tab`]}};Xt=new WeakMap,Zt=new WeakMap,Qt=new WeakMap,$t=new WeakSet,en=function(){if(!Kt(this,Xt)&&(Jt(this,Xt,!0),!this.shadowRoot)){this.attachShadow(this.constructor.shadowRootOptions);let e=p(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e),queueMicrotask(()=>{let{style:e}=v(this.shadowRoot,`:host`);e.setProperty(`transition`,`display .15s, visibility .15s, opacity .15s ease-in, transform .15s ease-in`)})}},tn=new WeakSet,nn=function(){var e;(e=Kt(this,Qt))==null||e.setAttribute(`aria-expanded`,`true`),this.dispatchEvent(new Event(`open`,{composed:!0,bubbles:!0})),this.addEventListener(`transitionend`,()=>this.focus(),{once:!0})},rn=new WeakSet,an=function(){var e;(e=Kt(this,Qt))==null||e.setAttribute(`aria-expanded`,`false`),this.dispatchEvent(new Event(`close`,{composed:!0,bubbles:!0}))},on=new WeakSet,sn=function(e){Jt(this,Qt,e.relatedTarget),g(this,e.relatedTarget)||(this.open=!this.open)},cn=new WeakSet,ln=function(e){var t;g(this,e.relatedTarget)||((t=Kt(this,Zt))==null||t.focus(),Kt(this,Qt)&&Kt(this,Qt)!==e.relatedTarget&&this.open&&(this.open=!1))},un=new WeakSet,dn=function(e){var t,n,r,i,a;let{key:o,ctrlKey:s,altKey:c,metaKey:l}=e;s||c||l||this.keysUsed.includes(o)&&(e.preventDefault(),e.stopPropagation(),o===`Tab`?(e.shiftKey?(n=(t=this.previousElementSibling)?.focus)==null||n.call(t):(i=(r=this.nextElementSibling)?.focus)==null||i.call(r),this.blur()):o===`Escape`&&((a=Kt(this,Zt))==null||a.focus(),this.open=!1))},pn.shadowRootOptions={mode:`open`},pn.getTemplateHTML=function(e){return`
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
  `},pn.getSlotTemplateHTML=function(e){return`
    <slot id="content"></slot>
  `},T.customElements.get(`media-chrome-dialog`)||T.customElements.define(`media-chrome-dialog`,pn);var mn=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},hn=(e,t,n)=>(mn(e,t,`read from private field`),n?n.call(e):t.get(e)),gn=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},_n,vn,yn={HOTKEYS:`hotkeys`},bn=[{keys:[{key:` `,label:`Space`},{key:`k`}],description:`Toggle Playback`},{keys:[{key:`m`}],description:`Toggle mute`},{keys:[{key:`f`}],description:`Toggle fullscreen`},{keys:[{key:`c`}],description:`Toggle captions or subtitles, if available`},{keys:[{key:`p`}],description:`Toggle Picture in Picture`},{keys:[{key:`ArrowLeft`,label:`←`},{key:`j`}],description:`Seek back 10s`},{keys:[{key:`ArrowRight`,label:`→`},{key:`l`}],description:`Seek forward 10s`},{keys:[{key:`ArrowUp`,label:`↑`}],description:`Turn volume up`},{keys:[{key:`ArrowDown`,label:`↓`}],description:`Turn volume down`},{keys:[{key:`<`,label:`< (SHIFT+,)`}],description:`Decrease playback rate`},{keys:[{key:`>`,label:`> (SHIFT+.)`}],description:`Increase playback rate`},{keys:[{key:`shift+/`,label:`SHIFT+/`}],description:`Show keyboard shortcuts`}];function xn(e){return e===` `?`nospace`:`no${e.toLowerCase()}`}function Sn(e){let t=new Set(e?.split(/\s+/));return bn.map(({keys:e,description:n})=>({keys:e.filter(({key:e})=>!t.has(xn(e))),description:n})).filter(({keys:e})=>e.length)}function Cn(e){return`
    <h2>Keyboard Shortcuts</h2>
    <table class="shortcuts-table">${Sn(e).map(({keys:e,description:t})=>`
        <tr>
          <td>
            <div class="key-combo">${e.map(({key:e,label:t=e},n)=>n>0?`<span class="key-separator">or</span><span class="key">${t}</span>`:`<span class="key">${t}</span>`).join(``)}</div>
          </td>
          <td class="description">${t}</td>
        </tr>
      `).join(``)}</table>
  `}var wn=class extends pn{constructor(){super(...arguments),gn(this,_n,e=>{if(!this.open)return;let t=this.shadowRoot?.querySelector(`#content`);if(!t)return;let n=e.composedPath(),r=n[0]===this||n.includes(this),i=n.includes(t);r&&!i&&(this.open=!1)}),gn(this,vn,e=>{if(!this.open)return;let t=e.shiftKey&&(e.key===`/`||e.key===`?`);e.key!==`Escape`&&!t||e.ctrlKey||e.altKey||e.metaKey||(this.open=!1,e.preventDefault(),e.stopPropagation())})}static get observedAttributes(){return[...super.observedAttributes,yn.HOTKEYS]}get hotkeys(){return C(this,yn.HOTKEYS)??void 0}set hotkeys(e){w(this,yn.HOTKEYS,e)}connectedCallback(){super.connectedCallback(),this.open&&(this.addEventListener(`click`,hn(this,_n)),document.addEventListener(`keydown`,hn(this,vn)))}disconnectedCallback(){this.removeEventListener(`click`,hn(this,_n)),document.removeEventListener(`keydown`,hn(this,vn))}attributeChangedCallback(e,t,n){if(super.attributeChangedCallback(e,t,n),e===`open`)this.open?(this.addEventListener(`click`,hn(this,_n)),document.addEventListener(`keydown`,hn(this,vn))):(this.removeEventListener(`click`,hn(this,_n)),document.removeEventListener(`keydown`,hn(this,vn)));else if(e===yn.HOTKEYS&&n!==t){let e=this.shadowRoot?.querySelector(`#content`);e&&(e.innerHTML=Cn(n))}}};_n=new WeakMap,vn=new WeakMap,wn.getSlotTemplateHTML=function(e){return`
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
      ${Cn(e[yn.HOTKEYS])}
    </slot>
  `},T.customElements.get(`media-keyboard-shortcuts-dialog`)||T.customElements.define(`media-keyboard-shortcuts-dialog`,wn);var Tn=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},I=(e,t,n)=>(Tn(e,t,`read from private field`),n?n.call(e):t.get(e)),En=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Dn=(e,t,n,r)=>(Tn(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),On,kn,An,jn,Mn,Nn,Pn=class{constructor(e,t,{defaultValue:n}={defaultValue:void 0}){En(this,Mn),En(this,On,void 0),En(this,kn,void 0),En(this,An,void 0),En(this,jn,new Set),Dn(this,On,e),Dn(this,kn,t),Dn(this,An,new Set(n))}[Symbol.iterator](){return I(this,Mn,Nn).values()}get length(){return I(this,Mn,Nn).size}get value(){return[...I(this,Mn,Nn)].join(` `)??``}set value(e){e!==this.value&&(Dn(this,jn,new Set),this.add(...e?.split(` `)??[]))}toString(){return this.value}item(e){return[...I(this,Mn,Nn)][e]}values(){return I(this,Mn,Nn).values()}forEach(e,t){I(this,Mn,Nn).forEach(e,t)}add(...e){var t;e.forEach(e=>I(this,jn).add(e)),this.value===``&&!I(this,On)?.hasAttribute(`${I(this,kn)}`)||(t=I(this,On))==null||t.setAttribute(`${I(this,kn)}`,`${this.value}`)}remove(...e){var t;e.forEach(e=>I(this,jn).delete(e)),(t=I(this,On))==null||t.setAttribute(`${I(this,kn)}`,`${this.value}`)}contains(e){return I(this,Mn,Nn).has(e)}toggle(e,t){return t===void 0?this.contains(e)?(this.remove(e),!1):(this.add(e),!0):t?(this.add(e),!0):(this.remove(e),!1)}replace(e,t){return this.remove(e),this.add(t),e===t}};On=new WeakMap,kn=new WeakMap,An=new WeakMap,jn=new WeakMap,Mn=new WeakSet,Nn=function(){return I(this,jn).size?I(this,jn):I(this,An)};function Fn(e){return e?.map(In).join(` `)}function In(e){if(e){let{id:t,width:n,height:r}=e;return[t,n,r].filter(e=>e!=null).join(`:`)}}function Ln(e){return e?.map(Rn).join(` `)}function Rn(e){if(e){let{id:t,kind:n,language:r,label:i}=e;return[t,n,r,i].filter(e=>e!=null).join(`:`)}}function zn(e){return typeof e==`number`&&!Number.isNaN(e)&&Number.isFinite(e)}var Bn=e=>new Promise(t=>setTimeout(t,e)),Vn=e=>{let{media:t,fullscreenElement:n}=e;try{let e=n&&`requestFullscreen`in n?`requestFullscreen`:n&&`webkitRequestFullScreen`in n?`webkitRequestFullScreen`:void 0;if(e){let t=n[e]?.call(n);if(t instanceof Promise)return t.catch(()=>{})}else t?.webkitEnterFullscreen?t.webkitEnterFullscreen():t?.requestFullscreen&&t.requestFullscreen()}catch(e){console.error(e)}},Hn=`exitFullscreen`in E?`exitFullscreen`:`webkitExitFullscreen`in E?`webkitExitFullscreen`:`webkitCancelFullScreen`in E?`webkitCancelFullScreen`:void 0,Un=e=>{let{documentElement:t}=e;if(Hn){let e=(t?.[Hn])?.call(t);if(e instanceof Promise)return e.catch(()=>{})}},Wn=`fullscreenElement`in E?`fullscreenElement`:`webkitFullscreenElement`in E?`webkitFullscreenElement`:void 0,Gn=e=>{let{documentElement:t,media:n}=e,r=t?.[Wn];return!r&&`webkitDisplayingFullscreen`in n&&`webkitPresentationMode`in n&&n.webkitDisplayingFullscreen&&n.webkitPresentationMode===f.FULLSCREEN?n:r},Kn=e=>{let{media:t,documentElement:n,fullscreenElement:r=t}=e;if(!t||!n)return!1;let i=Gn(e);if(!i)return!1;if(i===r||i===t)return!0;if(i.localName.includes(`-`)){let e=i.shadowRoot;if(!(Wn in e))return g(i,r);for(;e?.[Wn];){if(e[Wn]===r)return!0;e=e[Wn]?.shadowRoot}}return!1},qn=`fullscreenEnabled`in E?`fullscreenEnabled`:`webkitFullscreenEnabled`in E?`webkitFullscreenEnabled`:void 0,Jn=e=>{let{documentElement:t,media:n}=e;return!!t?.[qn]||n&&`webkitSupportsFullscreen`in n},Yn,Xn=()=>{var e;return Yn||(Yn=((e=E)?.createElement)?.call(e,`video`),Yn)},Zn=async(e=Xn())=>{if(!e)return!1;let t=e.volume;e.volume=t/2+.1;let n=new AbortController,r=await Promise.race([Qn(e,n.signal),$n(e,t)]);return n.abort(),r},Qn=(e,t)=>new Promise(n=>{e.addEventListener(`volumechange`,()=>n(!0),{signal:t})}),$n=async(e,t)=>{for(let n=0;n<10;n++){if(e.volume===t)return!1;await Bn(10)}return e.volume!==t},er=/.*Version\/.*Safari\/.*/.test(T.navigator.userAgent),tr=(e=Xn())=>T.matchMedia(`(display-mode: standalone)`).matches&&er?!1:typeof e?.requestPictureInPicture==`function`,nr=(e=Xn())=>Jn({documentElement:E,media:e}),rr=nr(),ir=tr(),ar=!!T.WebKitPlaybackTargetAvailabilityEvent,or=!!T.chrome,sr=e=>Ve(e.media,e=>[s.SUBTITLES,s.CAPTIONS].includes(e.kind)).sort((e,t)=>e.kind>=t.kind?1:-1),cr=e=>Ve(e.media,e=>e.mode===c.SHOWING&&[s.SUBTITLES,s.CAPTIONS].includes(e.kind)),lr=(e,t)=>{let n=sr(e),r=cr(e),i=!!r.length;if(n.length){if(t===!1||i&&t!==!0)Be(c.DISABLED,n,r);else if(t===!0||!i&&t!==!1){let t=n[0],{options:i}=e;if(!i?.noSubtitlesLangPref){let e=T.localStorage.getItem(`media-chrome-pref-subtitles-lang`),r=e?[e,...T.navigator.languages]:T.navigator.languages,i=n.filter(e=>r.some(t=>e.language.toLowerCase().startsWith(t.split(`-`)[0]))).sort((e,t)=>r.findIndex(t=>e.language.toLowerCase().startsWith(t.split(`-`)[0]))-r.findIndex(e=>t.language.toLowerCase().startsWith(e.split(`-`)[0])));i[0]&&(t=i[0])}let{language:a,label:o,kind:s}=t;Be(c.DISABLED,n,r),Be(c.SHOWING,n,[{language:a,label:o,kind:s}])}}},ur=(e,t)=>e===t?!0:e==null||t==null||typeof e!=typeof t?!1:typeof e==`number`&&Number.isNaN(e)&&Number.isNaN(t)?!0:typeof e==`object`?Array.isArray(e)?dr(e,t):Object.entries(e).every(([e,n])=>e in t&&ur(n,t[e])):!1,dr=(e,t)=>{let n=Array.isArray(e),r=Array.isArray(t);return n===r?n||r?e.length===t.length&&e.every((e,n)=>ur(e,t[n])):!0:!1},fr=Object.values(d),pr,mr=Zn().then(e=>(pr=e,pr)),hr=async(...e)=>{await Promise.all(e.filter(e=>e).map(async e=>{if(!(`localName`in e&&e instanceof T.HTMLElement))return;let t=e.localName;if(!t.includes(`-`))return;let n=T.customElements.get(t);n&&e instanceof n||(await T.customElements.whenDefined(t),T.customElements.upgrade(e))}))},gr=new T.DOMParser,_r=e=>e&&(gr.parseFromString(e,`text/html`).body.textContent||e),vr={mediaError:{get(e,t){let{media:n}=e;if(t?.type!==`playing`)return n?.error},mediaEvents:[`emptied`,`error`,`playing`]},mediaErrorCode:{get(e,t){let{media:n}=e;if(t?.type!==`playing`)return n?.error?.code},mediaEvents:[`emptied`,`error`,`playing`]},mediaErrorMessage:{get(e,t){let{media:n}=e;if(t?.type!==`playing`)return n?.error?.message??``},mediaEvents:[`emptied`,`error`,`playing`]},mediaWidth:{get(e){let{media:t}=e;return t?.videoWidth??0},mediaEvents:[`resize`]},mediaHeight:{get(e){let{media:t}=e;return t?.videoHeight??0},mediaEvents:[`resize`]},mediaPaused:{get(e){let{media:t}=e;return t?.paused??!0},set(e,t){var n;let{media:r}=t;r&&(e?r.pause():(n=r.play())==null||n.catch(()=>{}))},mediaEvents:[`play`,`playing`,`pause`,`emptied`]},mediaHasPlayed:{get(e,t){let{media:n}=e;return n?t?t.type===`playing`:!n.paused:!1},mediaEvents:[`playing`,`emptied`]},mediaHasSeeked:{get(e,t){let{media:n}=e;return n?t?t.type===`seeking`:!!n.seeking:!1},mediaEvents:[`seeking`,`emptied`]},mediaEnded:{get(e){let{media:t}=e;return t?.ended??!1},mediaEvents:[`seeked`,`ended`,`emptied`]},mediaPlaybackRate:{get(e){let{media:t}=e;return t?.playbackRate??1},set(e,t){let{media:n}=t;n&&Number.isFinite(+e)&&(n.playbackRate=+e)},mediaEvents:[`ratechange`,`loadstart`]},mediaMuted:{get(e){let{media:t}=e;return t?.muted??!1},set(e,t){let{media:n,options:{noMutedPref:r}={}}=t;if(n){n.muted=e;try{let t=T.localStorage.getItem(`media-chrome-pref-muted`)!==null,i=n.hasAttribute(`muted`);if(r){t&&T.localStorage.removeItem(`media-chrome-pref-muted`);return}if(i&&!t)return;T.localStorage.setItem(`media-chrome-pref-muted`,e?`true`:`false`)}catch(e){console.debug(`Error setting muted pref`,e)}}},mediaEvents:[`volumechange`],stateOwnersUpdateHandlers:[(e,t)=>{let{options:{noMutedPref:n}}=t,{media:r}=t;if(!(!r||r.muted||n))try{let n=T.localStorage.getItem(`media-chrome-pref-muted`)===`true`;vr.mediaMuted.set(n,t),e(n)}catch(e){console.debug(`Error getting muted pref`,e)}}]},mediaLoop:{get(e){let{media:t}=e;return t?.loop},set(e,t){let{media:n}=t;n&&(n.loop=e)},mediaEvents:[`medialooprequest`]},mediaVolume:{get(e){let{media:t}=e;return t?.volume??1},set(e,t){let{media:n,options:{noVolumePref:r}={}}=t;if(n){try{e==null?T.localStorage.removeItem(`media-chrome-pref-volume`):!n.hasAttribute(`muted`)&&!r&&T.localStorage.setItem(`media-chrome-pref-volume`,e.toString())}catch(e){console.debug(`Error setting volume pref`,e)}Number.isFinite(+e)&&(n.volume=+e)}},mediaEvents:[`volumechange`],stateOwnersUpdateHandlers:[(e,t)=>{let{options:{noVolumePref:n}}=t;if(!n)try{let{media:n}=t;if(!n)return;let r=T.localStorage.getItem(`media-chrome-pref-volume`);if(r==null)return;vr.mediaVolume.set(+r,t),e(+r)}catch(e){console.debug(`Error getting volume pref`,e)}}]},mediaVolumeLevel:{get(e){let{media:t}=e;return t?.volume===void 0?`high`:t.muted||t.volume===0?`off`:t.volume<.5?`low`:t.volume<.75?`medium`:`high`},mediaEvents:[`volumechange`]},mediaCurrentTime:{get(e){let{media:t}=e;return t?.currentTime??0},set(e,t){let{media:n}=t;n&&zn(e)&&(n.currentTime=e)},mediaEvents:[`timeupdate`,`loadedmetadata`,`seeking`]},mediaDuration:{get(e){let{media:t,options:{defaultDuration:n}={}}=e;return n&&(!t||!t.duration||Number.isNaN(t.duration)||!Number.isFinite(t.duration))?n:Number.isFinite(t?.duration)?t.duration:NaN},mediaEvents:[`durationchange`,`loadedmetadata`,`emptied`]},mediaLoading:{get(e){let{media:t}=e;return t?.readyState<3},mediaEvents:[`waiting`,`playing`,`emptied`]},mediaSeekable:{get(e){let{media:t}=e;if(!t?.seekable?.length)return;let n=t.seekable.start(0),r=t.seekable.end(t.seekable.length-1);if(n||r)return[Number(n.toFixed(3)),Number(r.toFixed(3))]},mediaEvents:[`loadedmetadata`,`emptied`,`progress`,`seekablechange`]},mediaBuffered:{get(e){let{media:t}=e,n=t?.buffered??[];return Array.from(n).map((e,t)=>[Number(n.start(t).toFixed(3)),Number(n.end(t).toFixed(3))])},mediaEvents:[`progress`,`emptied`]},mediaStreamType:{get(e){let{media:t,options:{defaultStreamType:n}={}}=e,r=[d.LIVE,d.ON_DEMAND].includes(n)?n:void 0;if(!t)return r;let{streamType:i}=t;if(fr.includes(i))return i===d.UNKNOWN?r:i;let a=t.duration;return a===1/0?d.LIVE:Number.isFinite(a)?d.ON_DEMAND:r},mediaEvents:[`emptied`,`durationchange`,`loadedmetadata`,`streamtypechange`]},mediaTargetLiveWindow:{get(e){let{media:t}=e;if(!t)return NaN;let{targetLiveWindow:n}=t,r=vr.mediaStreamType.get(e);return(n==null||Number.isNaN(n))&&r===d.LIVE?0:n},mediaEvents:[`emptied`,`durationchange`,`loadedmetadata`,`streamtypechange`,`targetlivewindowchange`]},mediaTimeIsLive:{get(e){let{media:t,options:{liveEdgeOffset:n=10}={}}=e;if(!t)return!1;if(typeof t.liveEdgeStart==`number`)return!Number.isNaN(t.liveEdgeStart)&&t.currentTime>=t.liveEdgeStart;if(vr.mediaStreamType.get(e)!==d.LIVE)return!1;let r=t.seekable;if(!r)return!0;if(!r.length)return!1;let i=r.end(r.length-1)-n;return t.currentTime>=i},mediaEvents:[`playing`,`timeupdate`,`progress`,`waiting`,`emptied`]},mediaSubtitlesList:{get(e){return sr(e).map(({kind:e,label:t,language:n})=>({kind:e,label:t,language:n}))},mediaEvents:[`loadstart`],textTracksEvents:[`addtrack`,`removetrack`]},mediaSubtitlesShowing:{get(e){return cr(e).map(({kind:e,label:t,language:n})=>({kind:e,label:t,language:n}))},mediaEvents:[`loadstart`],textTracksEvents:[`addtrack`,`removetrack`,`change`],stateOwnersUpdateHandlers:[(e,t)=>{var n,r;let{media:i,options:a}=t;if(!i)return;let o=e=>{a.defaultSubtitles&&(!e||[s.CAPTIONS,s.SUBTITLES].includes(e?.track?.kind))&&lr(t,!0)};return i.addEventListener(`loadstart`,o),(n=i.textTracks)==null||n.addEventListener(`addtrack`,o),(r=i.textTracks)==null||r.addEventListener(`removetrack`,o),()=>{var e,t;i.removeEventListener(`loadstart`,o),(e=i.textTracks)==null||e.removeEventListener(`addtrack`,o),(t=i.textTracks)==null||t.removeEventListener(`removetrack`,o)}}]},mediaChaptersCues:{get(e){let{media:t}=e;if(!t)return[];let[n]=Ve(t,{kind:s.CHAPTERS});return Array.from(n?.cues??[]).map(({text:e,startTime:t,endTime:n})=>({text:_r(e),startTime:t,endTime:n}))},mediaEvents:[`loadstart`,`loadedmetadata`],textTracksEvents:[`addtrack`,`removetrack`,`change`],stateOwnersUpdateHandlers:[(e,t)=>{let{media:n}=t;if(!n)return;let r=n.querySelector(`track[kind="chapters"][default][src]`),i=n.shadowRoot?.querySelector(`:is(video,audio) > track[kind="chapters"][default][src]`);return r?.addEventListener(`load`,e),i?.addEventListener(`load`,e),()=>{r?.removeEventListener(`load`,e),i?.removeEventListener(`load`,e)}}]},mediaIsPip:{get(e){let{media:t,documentElement:n}=e;if(!t||!n||!n.pictureInPictureElement)return!1;if(n.pictureInPictureElement===t)return!0;if(n.pictureInPictureElement instanceof HTMLMediaElement)return t.localName?.includes(`-`)?g(t,n.pictureInPictureElement):!1;if(n.pictureInPictureElement.localName.includes(`-`)){let e=n.pictureInPictureElement.shadowRoot;for(;e?.pictureInPictureElement;){if(e.pictureInPictureElement===t)return!0;e=e.pictureInPictureElement?.shadowRoot}}return!1},set(e,t){let{media:n}=t;if(n){if(e){if(!E.pictureInPictureEnabled){console.warn(`MediaChrome: Picture-in-picture is not enabled`);return}if(!n.requestPictureInPicture){console.warn(`MediaChrome: The current media does not support picture-in-picture`);return}let e=()=>{console.warn(`MediaChrome: The media is not ready for picture-in-picture. It must have a readyState > 0.`)};n.requestPictureInPicture().catch(t=>{if(t.code===11){if(!n.src){console.warn(`MediaChrome: The media is not ready for picture-in-picture. It must have a src set.`);return}if(n.readyState===0&&n.preload===`none`){let t=()=>{n.removeEventListener(`loadedmetadata`,r),n.preload=`none`},r=()=>{n.requestPictureInPicture().catch(e),t()};n.addEventListener(`loadedmetadata`,r),n.preload=`metadata`,setTimeout(()=>{n.readyState===0&&e(),t()},1e3)}else throw t}else throw t})}else E.pictureInPictureElement&&E.exitPictureInPicture()}},mediaEvents:[`enterpictureinpicture`,`leavepictureinpicture`]},mediaRenditionList:{get(e){let{media:t}=e;return[...t?.videoRenditions??[]].map(e=>({...e}))},mediaEvents:[`emptied`,`loadstart`],videoRenditionsEvents:[`addrendition`,`removerendition`]},mediaRenditionSelected:{get(e){let{media:t}=e;return t?.videoRenditions?.[t.videoRenditions?.selectedIndex]?.id},set(e,t){let{media:n}=t;if(!n?.videoRenditions){console.warn(`MediaController: Rendition selection not supported by this media.`);return}let r=e,i=Array.prototype.findIndex.call(n.videoRenditions,e=>e.id==r);n.videoRenditions.selectedIndex!=i&&(n.videoRenditions.selectedIndex=i)},mediaEvents:[`emptied`],videoRenditionsEvents:[`addrendition`,`removerendition`,`change`]},mediaAudioTrackList:{get(e){let{media:t}=e;return[...t?.audioTracks??[]]},mediaEvents:[`emptied`,`loadstart`],audioTracksEvents:[`addtrack`,`removetrack`]},mediaAudioTrackEnabled:{get(e){let{media:t}=e;return[...t?.audioTracks??[]].find(e=>e.enabled)?.id},set(e,t){let{media:n}=t;if(!n?.audioTracks){console.warn(`MediaChrome: Audio track selection not supported by this media.`);return}let r=e;for(let e of n.audioTracks)e.enabled=r==e.id},mediaEvents:[`emptied`],audioTracksEvents:[`addtrack`,`removetrack`,`change`]},mediaIsFullscreen:{get(e){return Kn(e)},set(e,t,n){var r;e?(Vn(t),n.detail&&!t.media?.inert&&((r=t.media)==null||r.focus())):Un(t)},rootEvents:[`fullscreenchange`,`webkitfullscreenchange`],mediaEvents:[`webkitbeginfullscreen`,`webkitendfullscreen`,`webkitpresentationmodechanged`]},mediaIsCasting:{get(e){let{media:t}=e;return!t?.remote||t.remote?.state===`disconnected`?!1:t.remote.state===`connected`},set(e,t){let{media:n}=t;n&&(e&&n.remote?.state!==`disconnected`||(e||n.remote?.state===`connected`)&&(typeof n.remote.prompt==`function`?n.remote.prompt().catch(()=>{}):console.warn(`MediaChrome: Casting is not supported in this environment`)))},remoteEvents:[`connect`,`connecting`,`disconnect`]},mediaIsAirplaying:{get(){return!1},set(e,t){let{media:n}=t;n&&(n.webkitShowPlaybackTargetPicker&&T.WebKitPlaybackTargetAvailabilityEvent?n.webkitShowPlaybackTargetPicker():console.error(`MediaChrome: received a request to select AirPlay but AirPlay is not supported in this environment`))},mediaEvents:[`webkitcurrentplaybacktargetiswirelesschanged`]},mediaFullscreenUnavailable:{get(e){let{media:t}=e;if(!rr||!nr(t))return u.UNSUPPORTED}},mediaPipUnavailable:{get(e){let{media:t}=e;if(!ir||!tr(t))return u.UNSUPPORTED;if(t?.disablePictureInPicture)return u.UNAVAILABLE}},mediaVolumeUnavailable:{get(e){let{media:t}=e;if(pr===!1||t?.volume==null)return u.UNSUPPORTED},stateOwnersUpdateHandlers:[e=>{pr??mr.then(t=>e(t?void 0:u.UNSUPPORTED))}]},mediaCastUnavailable:{get(e,{availability:t=`not-available`}={}){let{media:n}=e;if(!or||!n?.remote?.state)return u.UNSUPPORTED;if(t!=null&&t!==`available`)return u.UNAVAILABLE},stateOwnersUpdateHandlers:[(e,t)=>{var n;let{media:r}=t;if(r)return r.disableRemotePlayback||r.hasAttribute(`disableremoteplayback`)||(n=r?.remote)==null||n.watchAvailability(t=>{e({availability:t?`available`:`not-available`})}).catch(t=>{t.name===`NotSupportedError`?e({availability:null}):e({availability:`not-available`})}),()=>{var e;(e=r?.remote)==null||e.cancelWatchAvailability().catch(()=>{})}}]},mediaAirplayUnavailable:{get(e,t){if(!ar)return u.UNSUPPORTED;if(t?.availability===`not-available`)return u.UNAVAILABLE},mediaEvents:[`webkitplaybacktargetavailabilitychanged`],stateOwnersUpdateHandlers:[(e,t)=>{var n;let{media:r}=t;if(r)return r.disableRemotePlayback||r.hasAttribute(`disableremoteplayback`)||(n=r?.remote)==null||n.watchAvailability(t=>{e({availability:t?`available`:`not-available`})}).catch(t=>{t.name===`NotSupportedError`?e({availability:null}):e({availability:`not-available`})}),()=>{var e;(e=r?.remote)==null||e.cancelWatchAvailability().catch(()=>{})}}]},mediaRenditionUnavailable:{get(e){let{media:t}=e;if(!t?.videoRenditions)return u.UNSUPPORTED;if(!t.videoRenditions?.length)return u.UNAVAILABLE},mediaEvents:[`emptied`,`loadstart`],videoRenditionsEvents:[`addrendition`,`removerendition`]},mediaAudioTrackUnavailable:{get(e){let{media:t}=e;if(!t?.audioTracks)return u.UNSUPPORTED;if((t.audioTracks?.length??0)<=1)return u.UNAVAILABLE},mediaEvents:[`emptied`,`loadstart`],audioTracksEvents:[`addtrack`,`removetrack`]},mediaLang:{get(e){let{options:{mediaLang:t}={}}=e;return t??`en`}}},yr={[e.MEDIA_PREVIEW_REQUEST](e,t,{detail:n}){let{media:r}=t,i=n??void 0,a,o;if(r&&i!=null){let[e]=Ve(r,{kind:s.METADATA,label:`thumbnails`}),t=Array.prototype.find.call(e?.cues??[],(e,t,n)=>t===0?e.endTime>i:t===n.length-1?e.startTime<=i:e.startTime<=i&&e.endTime>i);if(t){let e=/'^(?:[a-z]+:)?\/\//i.test(t.text)?void 0:r?.querySelector(`track[label="thumbnails"]`)?.src,n=new URL(t.text,e);o=new URLSearchParams(n.hash).get(`#xywh`).split(`,`).map(e=>+e),a=n.href}}let c=e.mediaDuration.get(t),l=e.mediaChaptersCues.get(t).find((e,t,n)=>t===n.length-1&&c===e.endTime?e.startTime<=i&&e.endTime>=i:e.startTime<=i&&e.endTime>i)?.text;return n!=null&&l==null&&(l=``),{mediaPreviewTime:i,mediaPreviewImage:a,mediaPreviewCoords:o,mediaPreviewChapter:l}},[e.MEDIA_PAUSE_REQUEST](e,t){e.mediaPaused.set(!0,t)},[e.MEDIA_PLAY_REQUEST](e,t){let n=e.mediaStreamType.get(t)===d.LIVE,r=!t.options?.noAutoSeekToLive,i=e.mediaTargetLiveWindow.get(t)>0;if(n&&r&&!i){let n=e.mediaSeekable.get(t)?.[1];if(n){let r=n-(t.options?.seekToLiveOffset??0);e.mediaCurrentTime.set(r,t)}}e.mediaPaused.set(!1,t)},[e.MEDIA_PLAYBACK_RATE_REQUEST](e,t,{detail:n}){let r=n;e.mediaPlaybackRate.set(r,t)},[e.MEDIA_MUTE_REQUEST](e,t){e.mediaMuted.set(!0,t)},[e.MEDIA_UNMUTE_REQUEST](e,t){e.mediaVolume.get(t)||e.mediaVolume.set(.25,t),e.mediaMuted.set(!1,t)},[e.MEDIA_LOOP_REQUEST](e,t,{detail:n}){let r=!!n;return e.mediaLoop.set(r,t),{mediaLoop:r}},[e.MEDIA_VOLUME_REQUEST](e,t,{detail:n}){let r=n;r&&e.mediaMuted.get(t)&&e.mediaMuted.set(!1,t),e.mediaVolume.set(r,t)},[e.MEDIA_SEEK_REQUEST](e,t,{detail:n}){let r=n;e.mediaCurrentTime.set(r,t)},[e.MEDIA_SEEK_TO_LIVE_REQUEST](e,t){let n=e.mediaSeekable.get(t)?.[1];if(Number.isNaN(Number(n)))return;let r=n-(t.options?.seekToLiveOffset??0);e.mediaCurrentTime.set(r,t)},[e.MEDIA_SHOW_SUBTITLES_REQUEST](e,t,{detail:n}){let{options:r}=t,i=sr(t),a=Fe(n),o=a[0]?.language;o&&!r.noSubtitlesLangPref&&T.localStorage.setItem(`media-chrome-pref-subtitles-lang`,o),Be(c.SHOWING,i,a)},[e.MEDIA_DISABLE_SUBTITLES_REQUEST](e,t,{detail:n}){let r=sr(t),i=n??[];Be(c.DISABLED,r,i)},[e.MEDIA_TOGGLE_SUBTITLES_REQUEST](e,t,{detail:n}){lr(t,n)},[e.MEDIA_RENDITION_REQUEST](e,t,{detail:n}){let r=n;e.mediaRenditionSelected.set(r,t)},[e.MEDIA_AUDIO_TRACK_REQUEST](e,t,{detail:n}){let r=n;e.mediaAudioTrackEnabled.set(r,t)},[e.MEDIA_ENTER_PIP_REQUEST](e,t){e.mediaIsFullscreen.get(t)&&e.mediaIsFullscreen.set(!1,t),e.mediaIsPip.set(!0,t)},[e.MEDIA_EXIT_PIP_REQUEST](e,t){e.mediaIsPip.set(!1,t)},[e.MEDIA_ENTER_FULLSCREEN_REQUEST](e,t,n){e.mediaIsPip.get(t)&&e.mediaIsPip.set(!1,t),e.mediaIsFullscreen.set(!0,t,n)},[e.MEDIA_EXIT_FULLSCREEN_REQUEST](e,t){e.mediaIsFullscreen.set(!1,t)},[e.MEDIA_ENTER_CAST_REQUEST](e,t){e.mediaIsFullscreen.get(t)&&e.mediaIsFullscreen.set(!1,t),e.mediaIsCasting.set(!0,t)},[e.MEDIA_EXIT_CAST_REQUEST](e,t){e.mediaIsCasting.set(!1,t)},[e.MEDIA_AIRPLAY_REQUEST](e,t){e.mediaIsAirplaying.set(!0,t)}},br=({media:e,fullscreenElement:t,documentElement:n,stateMediator:r=vr,requestMap:i=yr,options:a={},monitorStateOwnersOnlyWithSubscriptions:o=!0})=>{let s=[],c={options:{...a}},l=Object.freeze({mediaPreviewTime:void 0,mediaPreviewImage:void 0,mediaPreviewCoords:void 0,mediaPreviewChapter:void 0}),u=e=>{e!=null&&(ur(e,l)||(l=Object.freeze({...l,...e}),s.forEach(e=>e(l))))},d=()=>{let e=Object.entries(r).reduce((e,[t,{get:n}])=>(e[t]=n(c),e),{});u(e)},f={},p,m=async(e,t)=>{let n=!!p;if(p={...c,...p??{},...e},n)return;await hr(...Object.values(e));let i=s.length>0&&t===0&&o,a=c.media!==p.media,l=c.media?.textTracks!==p.media?.textTracks,m=c.media?.videoRenditions!==p.media?.videoRenditions,h=c.media?.audioTracks!==p.media?.audioTracks,g=c.media?.remote!==p.media?.remote,_=c.documentElement!==p.documentElement,ee=!!c.media&&(a||i),te=!!c.media?.textTracks&&(l||i),ne=!!c.media?.videoRenditions&&(m||i),re=!!c.media?.audioTracks&&(h||i),v=!!c.media?.remote&&(g||i),ie=!!c.documentElement&&(_||i),ae=ee||te||ne||re||v||ie,y=s.length===0&&t===1&&o,b=!!p.media&&(a||y),x=!!p.media?.textTracks&&(l||y),S=!!p.media?.videoRenditions&&(m||y),C=!!p.media?.audioTracks&&(h||y),w=!!p.media?.remote&&(g||y),oe=!!p.documentElement&&(_||y),se=b||x||S||C||w||oe;ae||se?(Object.entries(r).forEach(([e,{get:t,mediaEvents:n=[],textTracksEvents:r=[],videoRenditionsEvents:i=[],audioTracksEvents:a=[],remoteEvents:o=[],rootEvents:s=[],stateOwnersUpdateHandlers:l=[]}])=>{f[e]||(f[e]={});let d=n=>{let r=t(c,n);u({[e]:r})},m;m=f[e].mediaEvents,n.forEach(t=>{m&&ee&&(c.media.removeEventListener(t,m),f[e].mediaEvents=void 0),b&&(p.media.addEventListener(t,d),f[e].mediaEvents=d)}),m=f[e].textTracksEvents,r.forEach(t=>{var n,r;m&&te&&((n=c.media.textTracks)==null||n.removeEventListener(t,m),f[e].textTracksEvents=void 0),x&&((r=p.media.textTracks)==null||r.addEventListener(t,d),f[e].textTracksEvents=d)}),m=f[e].videoRenditionsEvents,i.forEach(t=>{var n,r;m&&ne&&((n=c.media.videoRenditions)==null||n.removeEventListener(t,m),f[e].videoRenditionsEvents=void 0),S&&((r=p.media.videoRenditions)==null||r.addEventListener(t,d),f[e].videoRenditionsEvents=d)}),m=f[e].audioTracksEvents,a.forEach(t=>{var n,r;m&&re&&((n=c.media.audioTracks)==null||n.removeEventListener(t,m),f[e].audioTracksEvents=void 0),C&&((r=p.media.audioTracks)==null||r.addEventListener(t,d),f[e].audioTracksEvents=d)}),m=f[e].remoteEvents,o.forEach(t=>{var n,r;m&&v&&((n=c.media.remote)==null||n.removeEventListener(t,m),f[e].remoteEvents=void 0),w&&((r=p.media.remote)==null||r.addEventListener(t,d),f[e].remoteEvents=d)}),m=f[e].rootEvents,s.forEach(t=>{m&&ie&&(c.documentElement.removeEventListener(t,m),f[e].rootEvents=void 0),oe&&(p.documentElement.addEventListener(t,d),f[e].rootEvents=d)});let h=f[e].stateOwnersUpdateHandlers;if(h&&ae&&(Array.isArray(h)?h:[h]).forEach(e=>{typeof e==`function`&&e()}),se){let t=l.map(e=>e(d,p)).filter(e=>typeof e==`function`);f[e].stateOwnersUpdateHandlers=t.length===1?t[0]:t}else ae&&(f[e].stateOwnersUpdateHandlers=void 0)}),Object.entries(p).forEach(([e,t])=>{c[e]=t}),d(),p=void 0):(Object.entries(p).forEach(([e,t])=>{c[e]=t}),d(),p=void 0)};return m({media:e,fullscreenElement:t,documentElement:n,options:a}),{dispatch(e){let{type:t,detail:n}=e;i[t]&&l.mediaErrorCode==null?u(i[t](r,c,e)):t===`mediaelementchangerequest`?m({media:n}):t===`fullscreenelementchangerequest`?m({fullscreenElement:n}):t===`documentelementchangerequest`?m({documentElement:n}):t===`optionschangerequest`&&(Object.entries(n??{}).forEach(([e,t])=>{c.options[e]=t}),d())},getState(){return l},subscribe(e){return m({},s.length+1),s.push(e),e(l),()=>{let t=s.indexOf(e);t>=0&&(m({},s.length-1),s.splice(t,1))}}}},xr=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},L=(e,t,n)=>(xr(e,t,`read from private field`),n?n.call(e):t.get(e)),R=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},z=(e,t,n,r)=>(xr(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Sr=(e,t,n)=>(xr(e,t,`access private method`),n),Cr,wr,B,V,Tr,Er,Dr,Or,kr,Ar,jr,Mr,Nr,Pr,Fr,Ir,Lr,Rr=[`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`,`Enter`,` `,`f`,`m`,`k`,`c`,`l`,`j`,`>`,`<`,`p`],zr=10,Br=.025,Vr=.25,Hr=.25,Ur=2,H={DEFAULT_SUBTITLES:`defaultsubtitles`,DEFAULT_STREAM_TYPE:`defaultstreamtype`,DEFAULT_DURATION:`defaultduration`,FULLSCREEN_ELEMENT:`fullscreenelement`,HOTKEYS:`hotkeys`,KEYBOARD_BACKWARD_SEEK_OFFSET:`keyboardbackwardseekoffset`,KEYBOARD_FORWARD_SEEK_OFFSET:`keyboardforwardseekoffset`,KEYBOARD_DOWN_VOLUME_STEP:`keyboarddownvolumestep`,KEYBOARD_UP_VOLUME_STEP:`keyboardupvolumestep`,KEYS_USED:`keysused`,LANG:`lang`,LOOP:`loop`,LIVE_EDGE_OFFSET:`liveedgeoffset`,NO_AUTO_SEEK_TO_LIVE:`noautoseektolive`,NO_DEFAULT_STORE:`nodefaultstore`,NO_HOTKEYS:`nohotkeys`,NO_MUTED_PREF:`nomutedpref`,NO_SUBTITLES_LANG_PREF:`nosubtitleslangpref`,NO_VOLUME_PREF:`novolumepref`,SEEK_TO_LIVE_OFFSET:`seektoliveoffset`},Wr=class extends Wt{constructor(){super(),R(this,kr),R(this,Mr),R(this,Pr),R(this,Ir),this.mediaStateReceivers=[],this.associatedElementSubscriptions=new Map,R(this,Cr,new Pn(this,H.HOTKEYS)),R(this,wr,void 0),R(this,B,void 0),R(this,V,null),R(this,Tr,void 0),R(this,Er,void 0),R(this,Dr,e=>{var t;(t=L(this,B))==null||t.dispatch(e)}),R(this,Or,void 0),R(this,jr,e=>{let{key:t,shiftKey:n}=e;n&&(t===`/`||t===`?`)||Rr.includes(t)?this.keyboardShortcutHandler(e):this.removeEventListener(`keyup`,L(this,jr))}),this.associateElement(this);let e={};z(this,Tr,t=>{Object.entries(t).forEach(([t,n])=>{if(t in e&&e[t]===n)return;this.propagateMediaState(t,n);let r=t.toLowerCase(),i=new T.CustomEvent(o[r],{composed:!0,detail:n});this.dispatchEvent(i)}),e=t})}static get observedAttributes(){return super.observedAttributes.concat(H.NO_HOTKEYS,H.HOTKEYS,H.DEFAULT_STREAM_TYPE,H.DEFAULT_SUBTITLES,H.DEFAULT_DURATION,H.NO_MUTED_PREF,H.NO_VOLUME_PREF,H.LANG,H.LOOP,H.LIVE_EDGE_OFFSET,H.SEEK_TO_LIVE_OFFSET,H.NO_AUTO_SEEK_TO_LIVE)}get mediaStore(){return L(this,B)}set mediaStore(e){var t;L(this,B)&&((t=L(this,Er))==null||t.call(this),z(this,Er,void 0)),z(this,B,e),!L(this,B)&&!this.hasAttribute(H.NO_DEFAULT_STORE)?Sr(this,kr,Ar).call(this):z(this,Er,L(this,B)?.subscribe(L(this,Tr)))}get fullscreenElement(){return L(this,wr)??this}set fullscreenElement(e){var t;this.hasAttribute(H.FULLSCREEN_ELEMENT)&&this.removeAttribute(H.FULLSCREEN_ELEMENT),z(this,wr,e),(t=L(this,B))==null||t.dispatch({type:`fullscreenelementchangerequest`,detail:this.fullscreenElement})}get defaultSubtitles(){return x(this,H.DEFAULT_SUBTITLES)}set defaultSubtitles(e){S(this,H.DEFAULT_SUBTITLES,e)}get defaultStreamType(){return C(this,H.DEFAULT_STREAM_TYPE)}set defaultStreamType(e){w(this,H.DEFAULT_STREAM_TYPE,e)}get defaultDuration(){return y(this,H.DEFAULT_DURATION)}set defaultDuration(e){b(this,H.DEFAULT_DURATION,e)}get noHotkeys(){return x(this,H.NO_HOTKEYS)}set noHotkeys(e){S(this,H.NO_HOTKEYS,e)}get keysUsed(){return C(this,H.KEYS_USED)}set keysUsed(e){w(this,H.KEYS_USED,e)}get liveEdgeOffset(){return y(this,H.LIVE_EDGE_OFFSET)}set liveEdgeOffset(e){b(this,H.LIVE_EDGE_OFFSET,e)}get noAutoSeekToLive(){return x(this,H.NO_AUTO_SEEK_TO_LIVE)}set noAutoSeekToLive(e){S(this,H.NO_AUTO_SEEK_TO_LIVE,e)}get noVolumePref(){return x(this,H.NO_VOLUME_PREF)}set noVolumePref(e){S(this,H.NO_VOLUME_PREF,e)}get noMutedPref(){return x(this,H.NO_MUTED_PREF)}set noMutedPref(e){S(this,H.NO_MUTED_PREF,e)}get noSubtitlesLangPref(){return x(this,H.NO_SUBTITLES_LANG_PREF)}set noSubtitlesLangPref(e){S(this,H.NO_SUBTITLES_LANG_PREF,e)}get noDefaultStore(){return x(this,H.NO_DEFAULT_STORE)}set noDefaultStore(e){S(this,H.NO_DEFAULT_STORE,e)}get resolvedLang(){return qe()}attributeChangedCallback(t,n,r){var i,a,o,s,c,l,u,d,f,p;if(super.attributeChangedCallback(t,n,r),t===H.NO_HOTKEYS)r!==n&&r===``?(this.hasAttribute(H.HOTKEYS)&&console.warn("Media Chrome: Both `hotkeys` and `nohotkeys` have been set. All hotkeys will be disabled."),this.disableHotkeys()):r!==n&&r===null&&this.enableHotkeys(),Sr(this,Pr,Fr).call(this);else if(t===H.HOTKEYS)L(this,Cr).value=r,Sr(this,Pr,Fr).call(this);else if(t===H.DEFAULT_SUBTITLES&&r!==n)(i=L(this,B))==null||i.dispatch({type:`optionschangerequest`,detail:{defaultSubtitles:this.hasAttribute(H.DEFAULT_SUBTITLES)}});else if(t===H.DEFAULT_STREAM_TYPE)(a=L(this,B))==null||a.dispatch({type:`optionschangerequest`,detail:{defaultStreamType:this.getAttribute(H.DEFAULT_STREAM_TYPE)??void 0}});else if(t===H.LIVE_EDGE_OFFSET&&r!==n)(o=L(this,B))==null||o.dispatch({type:`optionschangerequest`,detail:{liveEdgeOffset:this.hasAttribute(H.LIVE_EDGE_OFFSET)?+this.getAttribute(H.LIVE_EDGE_OFFSET):void 0,seekToLiveOffset:this.hasAttribute(H.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(H.SEEK_TO_LIVE_OFFSET):this.hasAttribute(H.LIVE_EDGE_OFFSET)?+this.getAttribute(H.LIVE_EDGE_OFFSET):void 0}});else if(t===H.SEEK_TO_LIVE_OFFSET&&r!==n)(s=L(this,B))==null||s.dispatch({type:`optionschangerequest`,detail:{seekToLiveOffset:this.hasAttribute(H.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(H.SEEK_TO_LIVE_OFFSET):this.hasAttribute(H.LIVE_EDGE_OFFSET)?+this.getAttribute(H.LIVE_EDGE_OFFSET):void 0}});else if(t===H.NO_AUTO_SEEK_TO_LIVE)(c=L(this,B))==null||c.dispatch({type:`optionschangerequest`,detail:{noAutoSeekToLive:this.hasAttribute(H.NO_AUTO_SEEK_TO_LIVE)}});else if(t===H.FULLSCREEN_ELEMENT){let e=r?this.getRootNode()?.getElementById(r):void 0;z(this,wr,e),(l=L(this,B))==null||l.dispatch({type:`fullscreenelementchangerequest`,detail:this.fullscreenElement})}else t===H.LANG&&r!==n?(Ge(r),(u=L(this,B))==null||u.dispatch({type:`optionschangerequest`,detail:{mediaLang:r}})):t===H.LOOP&&r!==n?(d=L(this,B))==null||d.dispatch({type:e.MEDIA_LOOP_REQUEST,detail:r!=null}):t===H.NO_VOLUME_PREF&&r!==n?(f=L(this,B))==null||f.dispatch({type:`optionschangerequest`,detail:{noVolumePref:this.hasAttribute(H.NO_VOLUME_PREF)}}):t===H.NO_MUTED_PREF&&r!==n&&((p=L(this,B))==null||p.dispatch({type:`optionschangerequest`,detail:{noMutedPref:this.hasAttribute(H.NO_MUTED_PREF)}}))}connectedCallback(){var t,n;this.associateElement(this),!L(this,B)&&!this.hasAttribute(H.NO_DEFAULT_STORE)&&Sr(this,kr,Ar).call(this),(t=L(this,B))==null||t.dispatch({type:`documentelementchangerequest`,detail:E}),(n=L(this,B))==null||n.dispatch({type:`fullscreenelementchangerequest`,detail:this.fullscreenElement}),super.connectedCallback(),L(this,B)&&!L(this,Er)&&z(this,Er,L(this,B)?.subscribe(L(this,Tr))),L(this,Or)!==void 0&&L(this,B)&&this.media&&setTimeout(()=>{var t;this.media?.textTracks?.length&&((t=L(this,B))==null||t.dispatch({type:e.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:L(this,Or)}))},0),this.hasAttribute(H.NO_HOTKEYS)?this.disableHotkeys():this.enableHotkeys()}disconnectedCallback(){var t,n,r,i,a;if((t=super.disconnectedCallback)==null||t.call(this),this.disableHotkeys(),L(this,B)){let t=L(this,B).getState();z(this,Or,!!t.mediaSubtitlesShowing?.length),(n=L(this,B))==null||n.dispatch({type:`fullscreenelementchangerequest`,detail:void 0}),(r=L(this,B))==null||r.dispatch({type:`documentelementchangerequest`,detail:void 0}),(i=L(this,B))==null||i.dispatch({type:e.MEDIA_TOGGLE_SUBTITLES_REQUEST,detail:!1})}L(this,Er)&&((a=L(this,Er))==null||a.call(this),z(this,Er,void 0)),this.unassociateElement(this),L(this,V)&&(L(this,V).remove(),z(this,V,null))}mediaSetCallback(e){var t;super.mediaSetCallback(e),(t=L(this,B))==null||t.dispatch({type:`mediaelementchangerequest`,detail:e}),e.hasAttribute(`tabindex`)||(e.tabIndex=-1)}mediaUnsetCallback(e){var t;super.mediaUnsetCallback(e),(t=L(this,B))==null||t.dispatch({type:`mediaelementchangerequest`,detail:void 0})}propagateMediaState(e,t){ti(this.mediaStateReceivers,e,t)}associateElement(t){if(!t)return;let{associatedElementSubscriptions:n}=this;if(n.has(t))return;let r=ni(t,this.registerMediaStateReceiver.bind(this),this.unregisterMediaStateReceiver.bind(this));Object.values(e).forEach(e=>{t.addEventListener(e,L(this,Dr))}),n.set(t,r)}unassociateElement(t){if(!t)return;let{associatedElementSubscriptions:n}=this;n.has(t)&&(n.get(t)(),n.delete(t),Object.values(e).forEach(e=>{t.removeEventListener(e,L(this,Dr))}))}registerMediaStateReceiver(e){if(!e)return;let t=this.mediaStateReceivers;t.indexOf(e)>-1||(t.push(e),L(this,B)&&Object.entries(L(this,B).getState()).forEach(([t,n])=>{ti([e],t,n)}))}unregisterMediaStateReceiver(e){let t=this.mediaStateReceivers,n=t.indexOf(e);n<0||t.splice(n,1)}enableHotkeys(){this.addEventListener(`keydown`,Sr(this,Mr,Nr))}disableHotkeys(){this.removeEventListener(`keydown`,Sr(this,Mr,Nr)),this.removeEventListener(`keyup`,L(this,jr))}get hotkeys(){return L(this,Cr)}set hotkeys(e){w(this,H.HOTKEYS,e)}keyboardShortcutHandler(t){let n=t.target;if((n.getAttribute(H.KEYS_USED)?.split(` `)??n?.keysUsed??[]).map(e=>e===`Space`?` `:e).filter(Boolean).includes(t.key))return;let r,i,a;if(!L(this,Cr).contains(xn(t.key))&&(!t.shiftKey||t.key!==`/`&&t.key!==`?`||!L(this,Cr).contains(`noshift+/`)))switch(t.key){case` `:case`k`:r=L(this,B).getState().mediaPaused?e.MEDIA_PLAY_REQUEST:e.MEDIA_PAUSE_REQUEST,this.dispatchEvent(new T.CustomEvent(r,{composed:!0,bubbles:!0}));break;case`m`:r=this.mediaStore.getState().mediaVolumeLevel===`off`?e.MEDIA_UNMUTE_REQUEST:e.MEDIA_MUTE_REQUEST,this.dispatchEvent(new T.CustomEvent(r,{composed:!0,bubbles:!0}));break;case`f`:r=this.mediaStore.getState().mediaIsFullscreen?e.MEDIA_EXIT_FULLSCREEN_REQUEST:e.MEDIA_ENTER_FULLSCREEN_REQUEST,this.dispatchEvent(new T.CustomEvent(r,{composed:!0,bubbles:!0}));break;case`c`:this.dispatchEvent(new T.CustomEvent(e.MEDIA_TOGGLE_SUBTITLES_REQUEST,{composed:!0,bubbles:!0}));break;case`ArrowLeft`:case`j`:{let t=this.hasAttribute(H.KEYBOARD_BACKWARD_SEEK_OFFSET)?+this.getAttribute(H.KEYBOARD_BACKWARD_SEEK_OFFSET):zr;i=Math.max((this.mediaStore.getState().mediaCurrentTime??0)-t,0),a=new T.CustomEvent(e.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:i}),this.dispatchEvent(a);break}case`ArrowRight`:case`l`:{let t=this.hasAttribute(H.KEYBOARD_FORWARD_SEEK_OFFSET)?+this.getAttribute(H.KEYBOARD_FORWARD_SEEK_OFFSET):zr;i=Math.max((this.mediaStore.getState().mediaCurrentTime??0)+t,0),a=new T.CustomEvent(e.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:i}),this.dispatchEvent(a);break}case`ArrowUp`:{let t=this.hasAttribute(H.KEYBOARD_UP_VOLUME_STEP)?+this.getAttribute(H.KEYBOARD_UP_VOLUME_STEP):Br;i=Math.min((this.mediaStore.getState().mediaVolume??1)+t,1),a=new T.CustomEvent(e.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:i}),this.dispatchEvent(a);break}case`ArrowDown`:{let t=this.hasAttribute(H.KEYBOARD_DOWN_VOLUME_STEP)?+this.getAttribute(H.KEYBOARD_DOWN_VOLUME_STEP):Br;i=Math.max((this.mediaStore.getState().mediaVolume??1)-t,0),a=new T.CustomEvent(e.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:i}),this.dispatchEvent(a);break}case`<`:{let t=this.mediaStore.getState().mediaPlaybackRate??1;i=Math.max(t-Vr,Hr).toFixed(2),a=new T.CustomEvent(e.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:i}),this.dispatchEvent(a);break}case`>`:{let t=this.mediaStore.getState().mediaPlaybackRate??1;i=Math.min(t+Vr,Ur).toFixed(2),a=new T.CustomEvent(e.MEDIA_PLAYBACK_RATE_REQUEST,{composed:!0,bubbles:!0,detail:i}),this.dispatchEvent(a);break}case`/`:case`?`:t.shiftKey&&Sr(this,Ir,Lr).call(this);break;case`p`:r=this.mediaStore.getState().mediaIsPip?e.MEDIA_EXIT_PIP_REQUEST:e.MEDIA_ENTER_PIP_REQUEST,a=new T.CustomEvent(r,{composed:!0,bubbles:!0}),this.dispatchEvent(a)}}};Cr=new WeakMap,wr=new WeakMap,B=new WeakMap,V=new WeakMap,Tr=new WeakMap,Er=new WeakMap,Dr=new WeakMap,Or=new WeakMap,kr=new WeakSet,Ar=function(){this.mediaStore=br({media:this.media,fullscreenElement:this.fullscreenElement,options:{defaultSubtitles:this.hasAttribute(H.DEFAULT_SUBTITLES),defaultDuration:this.hasAttribute(H.DEFAULT_DURATION)?+this.getAttribute(H.DEFAULT_DURATION):void 0,defaultStreamType:this.getAttribute(H.DEFAULT_STREAM_TYPE)??void 0,liveEdgeOffset:this.hasAttribute(H.LIVE_EDGE_OFFSET)?+this.getAttribute(H.LIVE_EDGE_OFFSET):void 0,seekToLiveOffset:this.hasAttribute(H.SEEK_TO_LIVE_OFFSET)?+this.getAttribute(H.SEEK_TO_LIVE_OFFSET):this.hasAttribute(H.LIVE_EDGE_OFFSET)?+this.getAttribute(H.LIVE_EDGE_OFFSET):void 0,noAutoSeekToLive:this.hasAttribute(H.NO_AUTO_SEEK_TO_LIVE),noVolumePref:this.hasAttribute(H.NO_VOLUME_PREF),noMutedPref:this.hasAttribute(H.NO_MUTED_PREF),noSubtitlesLangPref:this.hasAttribute(H.NO_SUBTITLES_LANG_PREF)}})},jr=new WeakMap,Mr=new WeakSet,Nr=function(e){let{metaKey:t,altKey:n,ctrlKey:r,key:i,shiftKey:a}=e,o=a&&(i===`/`||i===`?`);if(o&&L(this,V)?.open||t||n||r||!o&&!Rr.includes(i)){this.removeEventListener(`keyup`,L(this,jr));return}let s=e.target,c=s instanceof HTMLElement&&(s.tagName.toLowerCase()===`media-volume-range`||s.tagName.toLowerCase()===`media-time-range`);[` `,`ArrowLeft`,`ArrowRight`,`ArrowUp`,`ArrowDown`].includes(i)&&!L(this,Cr).contains(xn(i))&&!c&&e.preventDefault(),this.addEventListener(`keyup`,L(this,jr),{once:!0})},Pr=new WeakSet,Fr=function(){L(this,V)&&(L(this,V).hotkeys=L(this,Cr).value||void 0,(this.noHotkeys||L(this,Cr).contains(`noshift+/`))&&(L(this,V).open=!1))},Ir=new WeakSet,Lr=function(){L(this,V)||(z(this,V,E.createElement(`media-keyboard-shortcuts-dialog`)),Sr(this,Pr,Fr).call(this),this.appendChild(L(this,V))),L(this,V).open=!0};var Gr=Object.values(i),Kr=Object.values(n),qr=e=>{var n;let{observedAttributes:r}=e.constructor;!r&&e.nodeName?.includes(`-`)&&(T.customElements.upgrade(e),{observedAttributes:r}=e.constructor);let i=((n=(e?.getAttribute)?.call(e,t.MEDIA_CHROME_ATTRIBUTES))?.split)?.call(n,/\s+/);return Array.isArray(r||i)?(r||i).filter(e=>Gr.includes(e)):[]},Jr=e=>(e.nodeName?.includes(`-`)&&T.customElements.get(e.nodeName?.toLowerCase())&&!(e instanceof T.customElements.get(e.nodeName.toLowerCase()))&&T.customElements.upgrade(e),Kr.some(t=>t in e)),Yr=e=>Jr(e)||!!qr(e).length,Xr=e=>(e?.join)?.call(e,`:`),Zr={[i.MEDIA_SUBTITLES_LIST]:Le,[i.MEDIA_SUBTITLES_SHOWING]:Le,[i.MEDIA_SEEKABLE]:Xr,[i.MEDIA_BUFFERED]:e=>e?.map(Xr).join(` `),[i.MEDIA_PREVIEW_COORDS]:e=>e?.join(` `),[i.MEDIA_RENDITION_LIST]:Fn,[i.MEDIA_AUDIO_TRACK_LIST]:Ln},Qr=async(e,t,n)=>{if(e.isConnected||await Bn(0),typeof n==`boolean`||n==null)return S(e,t,n);if(typeof n==`number`)return b(e,t,n);if(typeof n==`string`)return w(e,t,n);if(Array.isArray(n)&&!n.length)return e.removeAttribute(t);let r=Zr[t]?.call(Zr,n)??n;return e.setAttribute(t,r)},$r=e=>!!e.closest?.call(e,`*[slot="media"]`),ei=(e,t)=>{if($r(e))return;let n=(e,t)=>{Yr(e)&&t(e);let{children:n=[]}=e??{},r=e?.shadowRoot?.children??[];[...n,...r].forEach(e=>ei(e,t))},r=e?.nodeName.toLowerCase();r.includes(`-`)&&!Yr(e)?T.customElements.whenDefined(r).then(()=>{n(e,t)}):n(e,t)},ti=(e,t,n)=>{e.forEach(e=>{if(t in e){e[t]=n;return}let r=qr(e),i=t.toLowerCase();r.includes(i)&&Qr(e,i,n)})},ni=(n,r,i)=>{ei(n,r);let a=e=>{r(e?.composedPath()[0]??e.target)},o=e=>{i(e?.composedPath()[0]??e.target)};n.addEventListener(e.REGISTER_MEDIA_STATE_RECEIVER,a),n.addEventListener(e.UNREGISTER_MEDIA_STATE_RECEIVER,o);let s=e=>{e.forEach(e=>{let{addedNodes:n=[],removedNodes:a=[],type:o,target:s,attributeName:c}=e;o===`childList`?(Array.prototype.forEach.call(n,e=>ei(e,r)),Array.prototype.forEach.call(a,e=>ei(e,i))):o===`attributes`&&c===t.MEDIA_CHROME_ATTRIBUTES&&(Yr(s)?r(s):i(s))})},c=[],l=e=>{let t=e.target;t.name!==`media`&&(c.forEach(e=>ei(e,i)),c=[...t.assignedElements({flatten:!0})],c.forEach(e=>ei(e,r)))};n.addEventListener(`slotchange`,l);let u=new MutationObserver(s);return u.observe(n,{childList:!0,attributes:!0,subtree:!0}),()=>{ei(n,i),n.removeEventListener(`slotchange`,l),u.disconnect(),n.removeEventListener(e.REGISTER_MEDIA_STATE_RECEIVER,a),n.removeEventListener(e.UNREGISTER_MEDIA_STATE_RECEIVER,o)}};T.customElements.get(`media-controller`)||T.customElements.define(`media-controller`,Wr);var ri=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},ii=(e,t,n)=>(ri(e,t,`read from private field`),n?n.call(e):t.get(e)),ai=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},oi=(e,t,n,r)=>(ri(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),si,ci=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M16 3v2.5h3.5V9H22V3h-6ZM4 9h2.5V5.5H10V3H4v6Zm15.5 9.5H16V21h6v-6h-2.5v3.5ZM6.5 15H4v6h6v-2.5H6.5V15Z"/>
</svg>`,li=`<svg aria-hidden="true" viewBox="0 0 26 24">
  <path d="M18.5 6.5V3H16v6h6V6.5h-3.5ZM16 21h2.5v-3.5H22V15h-6v6ZM4 17.5h3.5V21H10v-6H4v2.5Zm3.5-11H4V9h6V3H7.5v3.5Z"/>
</svg>`,ui=e=>{let t=e.mediaIsFullscreen?O(`exit fullscreen mode`):O(`enter fullscreen mode`);e.setAttribute(`aria-label`,t)},di=class extends je{constructor(){super(...arguments),ai(this,si,null)}static get observedAttributes(){return[...super.observedAttributes,i.MEDIA_IS_FULLSCREEN,i.MEDIA_FULLSCREEN_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),ui(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===i.MEDIA_IS_FULLSCREEN&&ui(this)}get mediaFullscreenUnavailable(){return C(this,i.MEDIA_FULLSCREEN_UNAVAILABLE)}set mediaFullscreenUnavailable(e){w(this,i.MEDIA_FULLSCREEN_UNAVAILABLE,e)}get mediaIsFullscreen(){return x(this,i.MEDIA_IS_FULLSCREEN)}set mediaIsFullscreen(e){S(this,i.MEDIA_IS_FULLSCREEN,e)}handleClick(t){oi(this,si,t);let n=ii(this,si)instanceof PointerEvent,r=this.mediaIsFullscreen?new T.CustomEvent(e.MEDIA_EXIT_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0}):new T.CustomEvent(e.MEDIA_ENTER_FULLSCREEN_REQUEST,{composed:!0,bubbles:!0,detail:n});this.dispatchEvent(r)}};si=new WeakMap,di.getSlotTemplateHTML=function(e){return`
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
      <slot name="enter">${ci}</slot>
      <slot name="exit">${li}</slot>
    </slot>
  `},di.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${O(`Enter fullscreen mode`)}</slot>
    <slot name="tooltip-exit">${O(`Exit fullscreen mode`)}</slot>
  `},T.customElements.get(`media-fullscreen-button`)||T.customElements.define(`media-fullscreen-button`,di);var fi=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},pi=(e,t,n)=>(fi(e,t,`read from private field`),n?n.call(e):t.get(e)),mi=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},hi=(e,t,n,r)=>(fi(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),gi,_i,vi={LOADING_DELAY:`loadingdelay`,NO_AUTOHIDE:`noautohide`},yi=500,bi=`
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
`,xi=class extends T.HTMLElement{constructor(){if(super(),mi(this,gi,void 0),mi(this,_i,yi),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=p(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[t.MEDIA_CONTROLLER,i.MEDIA_PAUSED,i.MEDIA_LOADING,vi.LOADING_DELAY]}attributeChangedCallback(e,n,r){var i,a,o,s;e===vi.LOADING_DELAY&&n!==r?this.loadingDelay=Number(r):e===t.MEDIA_CONTROLLER&&(n&&((a=(i=pi(this,gi))?.unassociateElement)==null||a.call(i,this),hi(this,gi,null)),r&&this.isConnected&&(hi(this,gi,this.getRootNode()?.getElementById(r)),(s=(o=pi(this,gi))?.associateElement)==null||s.call(o,this)))}connectedCallback(){var e,n;let r=this.getAttribute(t.MEDIA_CONTROLLER);r&&(hi(this,gi,this.getRootNode()?.getElementById(r)),(n=(e=pi(this,gi))?.associateElement)==null||n.call(e,this))}disconnectedCallback(){var e,t;(t=(e=pi(this,gi))?.unassociateElement)==null||t.call(e,this),hi(this,gi,null)}get loadingDelay(){return pi(this,_i)}set loadingDelay(e){hi(this,_i,e);let{style:t}=v(this.shadowRoot,`:host`);t.setProperty(`--_loading-indicator-delay`,`var(--media-loading-indicator-transition-delay, ${e}ms)`)}get mediaPaused(){return x(this,i.MEDIA_PAUSED)}set mediaPaused(e){S(this,i.MEDIA_PAUSED,e)}get mediaLoading(){return x(this,i.MEDIA_LOADING)}set mediaLoading(e){S(this,i.MEDIA_LOADING,e)}get mediaController(){return C(this,t.MEDIA_CONTROLLER)}set mediaController(e){w(this,t.MEDIA_CONTROLLER,e)}get noAutohide(){return x(this,vi.NO_AUTOHIDE)}set noAutohide(e){S(this,vi.NO_AUTOHIDE,e)}};gi=new WeakMap,_i=new WeakMap,xi.shadowRootOptions={mode:`open`},xi.getTemplateHTML=function(e){return`
    <style>
      :host {
        display: var(--media-control-display, var(--media-loading-indicator-display, inline-block));
        vertical-align: middle;
        box-sizing: border-box;
        --_loading-indicator-delay: var(--media-loading-indicator-transition-delay, ${yi}ms);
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

    <slot name="icon">${bi}</slot>
    <div id="status" role="status" aria-live="polite">${O(`media loading`)}</div>
  `},T.customElements.get(`media-loading-indicator`)||T.customElements.define(`media-loading-indicator`,xi);var Si=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M16.5 12A4.5 4.5 0 0 0 14 8v2.18l2.45 2.45a4.22 4.22 0 0 0 .05-.63Zm2.5 0a6.84 6.84 0 0 1-.54 2.64L20 16.15A8.8 8.8 0 0 0 21 12a9 9 0 0 0-7-8.77v2.06A7 7 0 0 1 19 12ZM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25A6.92 6.92 0 0 1 14 18.7v2.06A9 9 0 0 0 17.69 19l2 2.05L21 19.73l-9-9L4.27 3ZM12 4 9.91 6.09 12 8.18V4Z"/>
</svg>`,Ci=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4Z"/>
</svg>`,wi=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M3 9v6h4l5 5V4L7 9H3Zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4ZM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54Z"/>
</svg>`,Ti=e=>{let t=e.mediaVolumeLevel===`off`?O(`unmute`):O(`mute`);e.setAttribute(`aria-label`,t)},Ei=class extends je{static get observedAttributes(){return[...super.observedAttributes,i.MEDIA_VOLUME_LEVEL]}connectedCallback(){super.connectedCallback(),Ti(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===i.MEDIA_VOLUME_LEVEL&&Ti(this)}get mediaVolumeLevel(){return C(this,i.MEDIA_VOLUME_LEVEL)}set mediaVolumeLevel(e){w(this,i.MEDIA_VOLUME_LEVEL,e)}handleClick(){let t=this.mediaVolumeLevel===`off`?e.MEDIA_UNMUTE_REQUEST:e.MEDIA_MUTE_REQUEST;this.dispatchEvent(new T.CustomEvent(t,{composed:!0,bubbles:!0}))}};Ei.getSlotTemplateHTML=function(e){return`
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
      <slot name="off">${Si}</slot>
      <slot name="low">${Ci}</slot>
      <slot name="medium">${Ci}</slot>
      <slot name="high">${wi}</slot>
    </slot>
  `},Ei.getTooltipContentHTML=function(){return`
    <slot name="tooltip-mute">${O(`Mute`)}</slot>
    <slot name="tooltip-unmute">${O(`Unmute`)}</slot>
  `},T.customElements.get(`media-mute-button`)||T.customElements.define(`media-mute-button`,Ei);var Di=`<svg aria-hidden="true" viewBox="0 0 28 24">
  <path d="M24 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h20a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1Zm-1 16H5V5h18v14Zm-3-8h-7v5h7v-5Z"/>
</svg>`,Oi=e=>{let t=e.mediaIsPip?O(`exit picture in picture mode`):O(`enter picture in picture mode`);e.setAttribute(`aria-label`,t)},ki=class extends je{static get observedAttributes(){return[...super.observedAttributes,i.MEDIA_IS_PIP,i.MEDIA_PIP_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),Oi(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===i.MEDIA_IS_PIP&&Oi(this)}get mediaPipUnavailable(){return C(this,i.MEDIA_PIP_UNAVAILABLE)}set mediaPipUnavailable(e){w(this,i.MEDIA_PIP_UNAVAILABLE,e)}get mediaIsPip(){return x(this,i.MEDIA_IS_PIP)}set mediaIsPip(e){S(this,i.MEDIA_IS_PIP,e)}handleClick(){let t=this.mediaIsPip?e.MEDIA_EXIT_PIP_REQUEST:e.MEDIA_ENTER_PIP_REQUEST;this.dispatchEvent(new T.CustomEvent(t,{composed:!0,bubbles:!0}))}};ki.getSlotTemplateHTML=function(e){return`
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
      <slot name="enter">${Di}</slot>
      <slot name="exit">${Di}</slot>
    </slot>
  `},ki.getTooltipContentHTML=function(){return`
    <slot name="tooltip-enter">${O(`Enter picture in picture mode`)}</slot>
    <slot name="tooltip-exit">${O(`Exit picture in picture mode`)}</slot>
  `},T.customElements.get(`media-pip-button`)||T.customElements.define(`media-pip-button`,ki);var Ai=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="m6 21 15-9L6 3v18Z"/>
</svg>`,ji=`<svg aria-hidden="true" viewBox="0 0 24 24">
  <path d="M6 20h4V4H6v16Zm8-16v16h4V4h-4Z"/>
</svg>`,Mi=e=>{let t=e.mediaPaused?O(`play`):O(`pause`);e.setAttribute(`aria-label`,t)},Ni=class extends je{static get observedAttributes(){return[...super.observedAttributes,i.MEDIA_PAUSED,i.MEDIA_ENDED]}connectedCallback(){super.connectedCallback(),Mi(this)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),(e===i.MEDIA_PAUSED||e===i.MEDIA_LANG)&&Mi(this)}get mediaPaused(){return x(this,i.MEDIA_PAUSED)}set mediaPaused(e){S(this,i.MEDIA_PAUSED,e)}handleClick(){let t=this.mediaPaused?e.MEDIA_PLAY_REQUEST:e.MEDIA_PAUSE_REQUEST;this.dispatchEvent(new T.CustomEvent(t,{composed:!0,bubbles:!0}))}};Ni.getSlotTemplateHTML=function(e){return`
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
      <slot name="play">${Ai}</slot>
      <slot name="pause">${ji}</slot>
    </slot>
  `},Ni.getTooltipContentHTML=function(){return`
    <slot name="tooltip-play">${O(`Play`)}</slot>
    <slot name="tooltip-pause">${O(`Pause`)}</slot>
  `},T.customElements.get(`media-play-button`)||T.customElements.define(`media-play-button`,Ni);var Pi=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Fi=(e,t,n)=>(Pi(e,t,`read from private field`),n?n.call(e):t.get(e)),Ii=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Li=(e,t,n,r)=>(Pi(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Ri,zi=class extends T.HTMLElement{constructor(){if(super(),Ii(this,Ri,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=p(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[t.MEDIA_CONTROLLER]}attributeChangedCallback(e,n,r){var i,a,o,s;e===t.MEDIA_CONTROLLER&&(n&&((a=(i=Fi(this,Ri))?.unassociateElement)==null||a.call(i,this),Li(this,Ri,null)),r&&this.isConnected&&(Li(this,Ri,this.getRootNode()?.getElementById(r)),(s=(o=Fi(this,Ri))?.associateElement)==null||s.call(o,this)))}connectedCallback(){var e,n;let{style:r}=v(this.shadowRoot,`:host`);r.setProperty(`display`,`var(--media-control-display, var(--${this.localName}-display, inline-flex))`);let i=this.getAttribute(t.MEDIA_CONTROLLER);i&&(Li(this,Ri,this.getRootNode()?.getElementById(i)),(n=(e=Fi(this,Ri))?.associateElement)==null||n.call(e,this))}disconnectedCallback(){var e,t;(t=(e=Fi(this,Ri))?.unassociateElement)==null||t.call(e,this),Li(this,Ri,null)}};Ri=new WeakMap,zi.shadowRootOptions={mode:`open`},zi.getTemplateHTML=function(e,t={}){return`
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
  `},zi.getSlotTemplateHTML=function(e,t){return`
    <slot></slot>
  `},T.customElements.get(`media-text-display`)||T.customElements.define(`media-text-display`,zi);var Bi=[{singular:`hour`,plural:`hours`},{singular:`minute`,plural:`minutes`},{singular:`second`,plural:`seconds`}],Vi=(e,t)=>`${e} ${O(e===1?Bi[t].singular:Bi[t].plural)}`,Hi=e=>{if(!zn(e))return``;let t=Math.abs(e),n=t!==e,r=[Math.floor(t/3600),Math.floor(t/60%60),Math.floor(t%60)].map((e,t)=>e&&Vi(e,t)).filter(e=>e).join(`, `)||Vi(0,2);return n?O(`{time} remaining`,{time:r}):r};function Ui(e,t){let n=!1;e<0&&(n=!0,e=0-e),e=e<0?0:e;let r=Math.floor(e%60),i=Math.floor(e/60%60),a=Math.floor(e/3600),o=Math.floor(t/60%60),s=Math.floor(t/3600);return(isNaN(e)||e===1/0)&&(a=i=r=`0`),a=a>0||s>0?a+`:`:``,i=((a||o>=10)&&i<10?`0`+i:i)+`:`,r=r<10?`0`+r:r,(n?`-`:``)+a+i+r}Object.freeze({length:0,start(e){let t=e>>>0;if(t>=this.length)throw new DOMException(`Failed to execute 'start' on 'TimeRanges': The index provided (${t}) is greater than or equal to the maximum bound (${this.length}).`);return 0},end(e){let t=e>>>0;if(t>=this.length)throw new DOMException(`Failed to execute 'end' on 'TimeRanges': The index provided (${t}) is greater than or equal to the maximum bound (${this.length}).`);return 0}});var Wi=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},U=(e,t,n)=>(Wi(e,t,`read from private field`),n?n.call(e):t.get(e)),Gi=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Ki=(e,t,n,r)=>(Wi(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),qi=(e,t,n)=>(Wi(e,t,`access private method`),n),Ji,Yi,Xi,Zi,Qi,$i,ea,ta,na,ra,ia,aa={REMAINING:`remaining`,SHOW_DURATION:`showduration`,NO_TOGGLE:`notoggle`},oa=[...Object.values(aa),i.MEDIA_CURRENT_TIME,i.MEDIA_DURATION,i.MEDIA_SEEKABLE],sa=[`Enter`,` `],ca=`&nbsp;/&nbsp;`,la=(e,{timesSep:t=ca}={})=>{let n=e.mediaCurrentTime??0,[,r]=e.mediaSeekable??[],i=0;Number.isFinite(e.mediaDuration)?i=e.mediaDuration:Number.isFinite(r)&&(i=r);let a=e.remaining?Ui(0-(i-n)):Ui(n);return e.showDuration?`${a}${t}${Ui(i)}`:a},ua=e=>{let t=e.mediaCurrentTime,[,n]=e.mediaSeekable??[],r=null;if(Number.isFinite(e.mediaDuration)?r=e.mediaDuration:Number.isFinite(n)&&(r=n),t==null||r===null){e.setAttribute(`aria-description`,O(`video not loaded, unknown time.`));return}let i=e.remaining?Hi(0-(r-t)):Hi(t);if(!e.showDuration){e.setAttribute(`aria-description`,i);return}let a=O(`{currentTime} of {totalTime}`,{currentTime:i,totalTime:Hi(r)});e.setAttribute(`aria-description`,a)},da=e=>{e.setAttribute(`aria-label`,O(`playback time`))},fa=class extends zi{constructor(){super(),Gi(this,Zi),Gi(this,$i),Gi(this,ta),Gi(this,ra),Gi(this,Ji,void 0),Gi(this,Yi,null),Gi(this,Xi,e=>{let{metaKey:t,altKey:n,key:r}=e;t||n||!sa.includes(r)?this.removeEventListener(`keyup`,U(this,Yi)):this.addEventListener(`keyup`,U(this,Yi))}),Ki(this,Ji,this.shadowRoot.querySelector(`slot`)),U(this,Ji).innerHTML=`${la(this)}`}static get observedAttributes(){return[...super.observedAttributes,...oa,`disabled`]}connectedCallback(){let{style:e}=v(this.shadowRoot,`:host(:hover:not([notoggle]))`);e.setProperty(`cursor`,`var(--media-cursor, pointer)`),e.setProperty(`background`,`var(--media-control-hover-background, rgba(50 50 70 / .7))`),this.setAttribute(`aria-label`,O(`playback time`)),qi(this,ta,na).call(this),super.connectedCallback()}toggleTimeDisplay(){this.noToggle||(this.hasAttribute(`remaining`)?this.removeAttribute(`remaining`):this.setAttribute(`remaining`,``))}disconnectedCallback(){this.disable(),qi(this,$i,ea).call(this),super.disconnectedCallback()}attributeChangedCallback(e,t,n){da(this),oa.includes(e)?this.update():e===`disabled`&&n!==t?n==null?qi(this,ta,na).call(this):qi(this,ra,ia).call(this):e===aa.NO_TOGGLE&&n!==t&&(this.noToggle?qi(this,ra,ia).call(this):qi(this,ta,na).call(this)),super.attributeChangedCallback(e,t,n)}enable(){this.noToggle||(this.tabIndex=0)}disable(){this.tabIndex=-1}get remaining(){return x(this,aa.REMAINING)}set remaining(e){S(this,aa.REMAINING,e)}get showDuration(){return x(this,aa.SHOW_DURATION)}set showDuration(e){S(this,aa.SHOW_DURATION,e)}get noToggle(){return x(this,aa.NO_TOGGLE)}set noToggle(e){S(this,aa.NO_TOGGLE,e)}get mediaDuration(){return y(this,i.MEDIA_DURATION)}set mediaDuration(e){b(this,i.MEDIA_DURATION,e)}get mediaCurrentTime(){return y(this,i.MEDIA_CURRENT_TIME)}set mediaCurrentTime(e){b(this,i.MEDIA_CURRENT_TIME,e)}get mediaSeekable(){let e=this.getAttribute(i.MEDIA_SEEKABLE);if(e)return e.split(`:`).map(e=>+e)}set mediaSeekable(e){e==null?this.removeAttribute(i.MEDIA_SEEKABLE):this.setAttribute(i.MEDIA_SEEKABLE,e.join(`:`))}update(){let e=la(this);ua(this),e!==U(this,Ji).innerHTML&&(U(this,Ji).innerHTML=e)}};Ji=new WeakMap,Yi=new WeakMap,Xi=new WeakMap,Zi=new WeakSet,Qi=function(){U(this,Yi)||(Ki(this,Yi,e=>{let{key:t}=e;sa.includes(t)?this.toggleTimeDisplay():this.removeEventListener(`keyup`,U(this,Yi))}),this.addEventListener(`keydown`,U(this,Xi)),this.addEventListener(`click`,this.toggleTimeDisplay))},$i=new WeakSet,ea=function(){U(this,Yi)&&(this.removeEventListener(`keyup`,U(this,Yi)),this.removeEventListener(`keydown`,U(this,Xi)),this.removeEventListener(`click`,this.toggleTimeDisplay),Ki(this,Yi,null))},ta=new WeakSet,na=function(){!this.noToggle&&!this.hasAttribute(`disabled`)&&(this.setAttribute(`role`,`button`),this.enable(),qi(this,Zi,Qi).call(this))},ra=new WeakSet,ia=function(){this.removeAttribute(`role`),this.disable(),qi(this,$i,ea).call(this)},fa.getSlotTemplateHTML=function(e,t){return`
    <slot>${la(t)}</slot>
  `},T.customElements.get(`media-time-display`)||T.customElements.define(`media-time-display`,fa);var pa=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},W=(e,t,n)=>(pa(e,t,`read from private field`),n?n.call(e):t.get(e)),G=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},ma=(e,t,n,r)=>(pa(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),K=(e,t,n)=>(pa(e,t,`access private method`),n),ha,ga,_a,va,q,ya,ba,xa,Sa,Ca,wa,Ta,Ea,Da,Oa,ka,Aa,ja,Ma,Na,Pa,Fa,Ia,La,Ra,za=class extends T.HTMLElement{constructor(){if(super(),G(this,Ca),G(this,Ta),G(this,Da),G(this,ka),G(this,ja),G(this,Na),G(this,Fa),G(this,La),G(this,ha,void 0),G(this,ga,void 0),G(this,_a,void 0),G(this,va,void 0),G(this,q,{}),G(this,ya,[]),G(this,ba,()=>{if(this.range.matches(`:focus-visible`)){let{style:e}=v(this.shadowRoot,`:host`);e.setProperty(`--_focus-visible-box-shadow`,`var(--_focus-box-shadow)`)}}),G(this,xa,()=>{let{style:e}=v(this.shadowRoot,`:host`);e.removeProperty(`--_focus-visible-box-shadow`)}),G(this,Sa,()=>{let e=this.shadowRoot.querySelector(`#segments-clipping`);e&&e.parentNode.append(e)}),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=p(this.attributes),t=this.constructor.getTemplateHTML(e);this.shadowRoot.setHTMLUnsafe?this.shadowRoot.setHTMLUnsafe(t):this.shadowRoot.innerHTML=t}this.container=this.shadowRoot.querySelector(`#container`),ma(this,_a,this.shadowRoot.querySelector(`#startpoint`)),ma(this,va,this.shadowRoot.querySelector(`#endpoint`)),this.range=this.shadowRoot.querySelector(`#range`),this.appearance=this.shadowRoot.querySelector(`#appearance`)}static get observedAttributes(){return[`disabled`,`aria-disabled`,t.MEDIA_CONTROLLER]}attributeChangedCallback(e,n,r){var i,a,o,s;e===t.MEDIA_CONTROLLER?(n&&((a=(i=W(this,ha))?.unassociateElement)==null||a.call(i,this),ma(this,ha,null)),r&&this.isConnected&&(ma(this,ha,this.getRootNode()?.getElementById(r)),(s=(o=W(this,ha))?.associateElement)==null||s.call(o,this))):(e===`disabled`||e===`aria-disabled`&&n!==r)&&(r==null?(this.range.removeAttribute(e),K(this,Ta,Ea).call(this)):(this.range.setAttribute(e,r),K(this,Da,Oa).call(this)))}connectedCallback(){var e,n;let{style:r}=v(this.shadowRoot,`:host`);r.setProperty(`display`,`var(--media-control-display, var(--${this.localName}-display, inline-flex))`),W(this,q).pointer=v(this.shadowRoot,`#pointer`),W(this,q).progress=v(this.shadowRoot,`#progress`),W(this,q).thumb=v(this.shadowRoot,`#thumb, ::slotted([slot="thumb"])`),W(this,q).activeSegment=v(this.shadowRoot,`#segments-clipping rect:nth-child(0)`);let i=this.getAttribute(t.MEDIA_CONTROLLER);i&&(ma(this,ha,this.getRootNode()?.getElementById(i)),(n=(e=W(this,ha))?.associateElement)==null||n.call(e,this)),this.updateBar(),this.shadowRoot.addEventListener(`focusin`,W(this,ba)),this.shadowRoot.addEventListener(`focusout`,W(this,xa)),K(this,Ta,Ea).call(this),lt(this.container,W(this,Sa))}disconnectedCallback(){var e,t;K(this,Da,Oa).call(this),(t=(e=W(this,ha))?.unassociateElement)==null||t.call(e,this),ma(this,ha,null),this.shadowRoot.removeEventListener(`focusin`,W(this,ba)),this.shadowRoot.removeEventListener(`focusout`,W(this,xa)),ut(this.container,W(this,Sa))}updatePointerBar(e){var t;(t=W(this,q).pointer)==null||t.style.setProperty(`width`,`${this.getPointerRatio(e)*100}%`)}updateBar(){var e,t;let n=this.range.valueAsNumber*100;(e=W(this,q).progress)==null||e.style.setProperty(`width`,`${n}%`),(t=W(this,q).thumb)==null||t.style.setProperty(`left`,`${n}%`)}updateSegments(e){let t=this.shadowRoot.querySelector(`#segments-clipping`);if(t.textContent=``,this.container.classList.toggle(`segments`,!!e?.length),!e?.length)return;let n=[...new Set([+this.range.min,...e.flatMap(e=>[e.start,e.end]),+this.range.max])];ma(this,ya,[...n]);let r=n.pop();for(let[e,i]of n.entries()){let[a,o]=[e===0,e===n.length-1],s=a?`calc(var(--segments-gap) / -1)`:`${i*100}%`,c=`calc(${((o?r:n[e+1])-i)*100}%${a||o?``:` - var(--segments-gap)`})`,l=E.createElementNS(`http://www.w3.org/2000/svg`,`rect`),u=ae(this.shadowRoot,`#segments-clipping rect:nth-child(${e+1})`);u.style.setProperty(`x`,s),u.style.setProperty(`width`,c),t.append(l)}}getPointerRatio(e){return re(e.clientX,e.clientY,W(this,_a).getBoundingClientRect(),W(this,va).getBoundingClientRect())}get dragging(){return this.hasAttribute(`dragging`)}handleEvent(e){switch(e.type){case`pointermove`:K(this,La,Ra).call(this,e);break;case`input`:this.updateBar();break;case`pointerenter`:K(this,ja,Ma).call(this,e);break;case`pointerdown`:K(this,ka,Aa).call(this,e);break;case`pointerup`:K(this,Na,Pa).call(this);break;case`pointerleave`:K(this,Fa,Ia).call(this)}}get keysUsed(){return[`ArrowUp`,`ArrowRight`,`ArrowDown`,`ArrowLeft`]}};ha=new WeakMap,ga=new WeakMap,_a=new WeakMap,va=new WeakMap,q=new WeakMap,ya=new WeakMap,ba=new WeakMap,xa=new WeakMap,Sa=new WeakMap,Ca=new WeakSet,wa=function(e){let t=W(this,q).activeSegment;if(!t)return;let n=this.getPointerRatio(e),r=`#segments-clipping rect:nth-child(${W(this,ya).findIndex((e,t,r)=>{let i=r[t+1];return i!=null&&n>=e&&n<=i})+1})`;t.selectorText==r&&t.style.transform||(t.selectorText=r,t.style.setProperty(`transform`,`var(--media-range-segment-hover-transform, scaleY(2))`))},Ta=new WeakSet,Ea=function(){!this.hasAttribute(`disabled`)&&this.isConnected&&(this.addEventListener(`input`,this),this.addEventListener(`pointerdown`,this),this.addEventListener(`pointerenter`,this))},Da=new WeakSet,Oa=function(){var e,t;this.removeEventListener(`input`,this),this.removeEventListener(`pointerdown`,this),this.removeEventListener(`pointerenter`,this),this.removeEventListener(`pointerleave`,this),(e=T.window)==null||e.removeEventListener(`pointerup`,this),(t=T.window)==null||t.removeEventListener(`pointermove`,this)},ka=new WeakSet,Aa=function(e){var t;ma(this,ga,e.composedPath().includes(this.range)),(t=T.window)==null||t.addEventListener(`pointerup`,this,{once:!0})},ja=new WeakSet,Ma=function(e){var t;e.pointerType!==`mouse`&&K(this,ka,Aa).call(this,e),this.addEventListener(`pointerleave`,this,{once:!0}),(t=T.window)==null||t.addEventListener(`pointermove`,this)},Na=new WeakSet,Pa=function(){var e;(e=T.window)==null||e.removeEventListener(`pointerup`,this),this.toggleAttribute(`dragging`,!1),this.range.disabled=this.hasAttribute(`disabled`)},Fa=new WeakSet,Ia=function(){var e,t;this.removeEventListener(`pointerleave`,this),(e=T.window)==null||e.removeEventListener(`pointermove`,this),this.toggleAttribute(`dragging`,!1),this.range.disabled=this.hasAttribute(`disabled`),(t=W(this,q).activeSegment)==null||t.style.removeProperty(`transform`)},La=new WeakSet,Ra=function(e){(e.pointerType!==`pen`||e.buttons!==0)&&(this.toggleAttribute(`dragging`,e.buttons===1||e.pointerType!==`mouse`),this.updatePointerBar(e),K(this,Ca,wa).call(this,e),this.dragging&&(e.pointerType!==`mouse`||!W(this,ga))&&(this.range.disabled=!0,this.range.valueAsNumber=this.getPointerRatio(e),this.range.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0}))))},za.shadowRootOptions={mode:`open`},za.getTemplateHTML=function(e){return`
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
  `},za.getContainerTemplateHTML=function(e){return``},T.customElements.get(`media-chrome-range`)||T.customElements.define(`media-chrome-range`,za);var Ba=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Va=(e,t,n)=>(Ba(e,t,`read from private field`),n?n.call(e):t.get(e)),Ha=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Ua=(e,t,n,r)=>(Ba(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Wa,Ga=class extends T.HTMLElement{constructor(){if(super(),Ha(this,Wa,void 0),!this.shadowRoot){this.attachShadow(this.constructor.shadowRootOptions);let e=p(this.attributes);this.shadowRoot.innerHTML=this.constructor.getTemplateHTML(e)}}static get observedAttributes(){return[t.MEDIA_CONTROLLER,i.MEDIA_PREVIEW_IMAGE,i.MEDIA_PREVIEW_COORDS]}connectedCallback(){var e,n;let r=this.getAttribute(t.MEDIA_CONTROLLER);r&&(Ua(this,Wa,this.getRootNode()?.getElementById(r)),(n=(e=Va(this,Wa))?.associateElement)==null||n.call(e,this))}disconnectedCallback(){var e,t;(t=(e=Va(this,Wa))?.unassociateElement)==null||t.call(e,this),Ua(this,Wa,null)}attributeChangedCallback(e,n,r){var a,o,s,c;[i.MEDIA_PREVIEW_IMAGE,i.MEDIA_PREVIEW_COORDS].includes(e)&&this.update(),e===t.MEDIA_CONTROLLER&&(n&&((o=(a=Va(this,Wa))?.unassociateElement)==null||o.call(a,this),Ua(this,Wa,null)),r&&this.isConnected&&(Ua(this,Wa,this.getRootNode()?.getElementById(r)),(c=(s=Va(this,Wa))?.associateElement)==null||c.call(s,this)))}get mediaPreviewImage(){return C(this,i.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(e){w(this,i.MEDIA_PREVIEW_IMAGE,e)}get mediaPreviewCoords(){let e=this.getAttribute(i.MEDIA_PREVIEW_COORDS);if(e)return e.split(/\s+/).map(e=>+e)}set mediaPreviewCoords(e){e?this.setAttribute(i.MEDIA_PREVIEW_COORDS,e.join(` `)):this.removeAttribute(i.MEDIA_PREVIEW_COORDS)}update(){let e=this.mediaPreviewCoords,t=this.mediaPreviewImage;if(!(e&&t))return;let[n,r,i,a]=e,o=t.split(`#`)[0],s=getComputedStyle(this),{maxWidth:c,maxHeight:l,minWidth:u,minHeight:d}=s,f=s.getPropertyValue(`--media-preview-thumbnail-object-fit`).trim()||`contain`,p,m;if(f===`fill`){let e=parseInt(c)/i,t=parseInt(l)/a,n=parseInt(u)/i,r=parseInt(d)/a;p=e<1?e:Math.max(e,n),m=t<1?t:Math.max(t,r)}else{let e=Math.min(parseInt(c)/i,parseInt(l)/a),t=Math.max(parseInt(u)/i,parseInt(d)/a),n=e<1?e:t>1?t:1;p=n,m=n}let{style:h}=v(this.shadowRoot,`:host`),g=v(this.shadowRoot,`img`).style,_=this.shadowRoot.querySelector(`img`),ee=Math.min(p,m)<1?`min`:`max`;h.setProperty(`${ee}-width`,`initial`,`important`),h.setProperty(`${ee}-height`,`initial`,`important`),h.width=`${i*p}px`,h.height=`${a*m}px`;let te=()=>{g.width=`${this.imgWidth*p}px`,g.height=`${this.imgHeight*m}px`,g.display=`block`};_.src!==o&&(_.onload=()=>{this.imgWidth=_.naturalWidth,this.imgHeight=_.naturalHeight,te(),_.onload=null},_.src=o,te()),te(),g.transform=`translate(-${n*p}px, -${r*m}px)`}};Wa=new WeakMap,Ga.shadowRootOptions={mode:`open`},Ga.getTemplateHTML=function(e){return`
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
  `},T.customElements.get(`media-preview-thumbnail`)||T.customElements.define(`media-preview-thumbnail`,Ga);var Ka=Ga,qa=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Ja=(e,t,n)=>(qa(e,t,`read from private field`),n?n.call(e):t.get(e)),Ya=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Xa=(e,t,n,r)=>(qa(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Za,Qa=class extends zi{constructor(){super(),Ya(this,Za,void 0),Xa(this,Za,this.shadowRoot.querySelector(`slot`)),Ja(this,Za).textContent=Ui(0)}static get observedAttributes(){return[...super.observedAttributes,i.MEDIA_PREVIEW_TIME]}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),e===i.MEDIA_PREVIEW_TIME&&n!=null&&(Ja(this,Za).textContent=Ui(parseFloat(n)))}get mediaPreviewTime(){return y(this,i.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(e){b(this,i.MEDIA_PREVIEW_TIME,e)}};Za=new WeakMap,T.customElements.get(`media-preview-time-display`)||T.customElements.define(`media-preview-time-display`,Qa);var $a=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},eo=(e,t,n)=>($a(e,t,`read from private field`),n?n.call(e):t.get(e)),to=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},no=(e,t,n,r)=>($a(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),ro,io=class extends zi{constructor(){super(),to(this,ro,void 0),no(this,ro,this.shadowRoot.querySelector(`slot`))}static get observedAttributes(){return[...super.observedAttributes,i.MEDIA_PREVIEW_CHAPTER,i.MEDIA_LANG]}attributeChangedCallback(e,t,n){if(super.attributeChangedCallback(e,t,n),(e===i.MEDIA_PREVIEW_CHAPTER||e===i.MEDIA_LANG)&&n!==t&&n!=null){if(eo(this,ro).textContent=n,n!==``){let e=O(`chapter: {chapterName}`,{chapterName:n});this.setAttribute(`aria-valuetext`,e)}else this.removeAttribute(`aria-valuetext`)}}get mediaPreviewChapter(){return C(this,i.MEDIA_PREVIEW_CHAPTER)}set mediaPreviewChapter(e){w(this,i.MEDIA_PREVIEW_CHAPTER,e)}};ro=new WeakMap,T.customElements.get(`media-preview-chapter-display`)||T.customElements.define(`media-preview-chapter-display`,io);var ao=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},J=(e,t,n)=>(ao(e,t,`read from private field`),n?n.call(e):t.get(e)),oo=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Y=(e,t,n,r)=>(ao(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),so=(e,t,n,r)=>({set _(r){Y(e,t,r,n)},get _(){return J(e,t,r)}}),co,lo,uo,fo,po,mo,ho,go,_o,vo,yo=class{constructor(e,t,n){oo(this,co,void 0),oo(this,lo,void 0),oo(this,uo,void 0),oo(this,fo,void 0),oo(this,po,void 0),oo(this,mo,void 0),oo(this,ho,void 0),oo(this,go,void 0),oo(this,_o,0),oo(this,vo,(e=performance.now())=>{Y(this,_o,requestAnimationFrame(J(this,vo))),Y(this,fo,performance.now()-J(this,uo));let t=1e3/this.fps;if(J(this,fo)>t){Y(this,uo,e-J(this,fo)%t);let n=1e3/((e-J(this,lo))/++so(this,po)._),r=(e-J(this,mo))/1e3/this.duration,i=J(this,ho)+r*this.playbackRate;i-J(this,co).valueAsNumber>0?Y(this,go,this.playbackRate/this.duration/n):(Y(this,go,.995*J(this,go)),i=J(this,co).valueAsNumber+J(this,go)),this.callback(i)}}),Y(this,co,e),this.callback=t,this.fps=n}start(){J(this,_o)===0&&(Y(this,uo,performance.now()),Y(this,lo,J(this,uo)),Y(this,po,0),J(this,vo).call(this))}stop(){J(this,_o)!==0&&(cancelAnimationFrame(J(this,_o)),Y(this,_o,0))}update({start:e,duration:t,playbackRate:n}){let r=e-J(this,co).valueAsNumber,i=Math.abs(t-this.duration);(r>0||r<-.5/t||i>=.5)&&this.callback(e),Y(this,ho,e),Y(this,mo,performance.now()),this.duration=t,this.playbackRate=n}};co=new WeakMap,lo=new WeakMap,uo=new WeakMap,fo=new WeakMap,po=new WeakMap,mo=new WeakMap,ho=new WeakMap,go=new WeakMap,_o=new WeakMap,vo=new WeakMap;var bo=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},X=(e,t,n)=>(bo(e,t,`read from private field`),n?n.call(e):t.get(e)),Z=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},Q=(e,t,n,r)=>(bo(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),$=(e,t,n)=>(bo(e,t,`access private method`),n),xo,So,Co,wo,To,Eo,Do,Oo,ko,Ao,jo,Mo,No,Po,Fo,Io,Lo,Ro,zo,Bo,Vo,Ho,Uo,Wo,Go,Ko,qo=e=>{let t=e.range,n=Hi(+Yo(e)),r=Hi(+e.mediaSeekableEnd),i=n&&r?O(`{currentTime} of {totalTime}`,{currentTime:n,totalTime:r}):O(`video not loaded, unknown time.`);t.setAttribute(`aria-valuetext`,i)},Jo=(e,t=e.mediaCurrentTime)=>{let n=Number.isFinite(e.mediaSeekableStart)?e.mediaSeekableStart:0,r=Number.isFinite(e.mediaDuration)?e.mediaDuration:e.mediaSeekableEnd;if(Number.isNaN(r))return 0;let i=(t-n)/(r-n);return Math.max(0,Math.min(i,1))},Yo=(e,t=e.range.valueAsNumber)=>{let n=Number.isFinite(e.mediaSeekableStart)?e.mediaSeekableStart:0,r=Number.isFinite(e.mediaDuration)?e.mediaDuration:e.mediaSeekableEnd;return Number.isNaN(r)?0:t*(r-n)+n},Xo=class extends za{constructor(){super(),Z(this,Mo),Z(this,Fo),Z(this,Lo),Z(this,zo),Z(this,Vo),Z(this,Uo),Z(this,Go),Z(this,xo,null),Z(this,So,void 0),Z(this,Co,void 0),Z(this,wo,void 0),Z(this,To,void 0),Z(this,Eo,void 0),Z(this,Do,void 0),Z(this,Oo,void 0),Z(this,ko,void 0),Z(this,Ao,void 0),Z(this,jo,()=>{$(this,Mo,No).call(this)?X(this,So).start():X(this,So).stop()}),Z(this,Po,e=>{this.dragging||(zn(e)&&(this.range.valueAsNumber=e),X(this,Ao)||this.updateBar())}),this.shadowRoot.querySelector(`#track`).insertAdjacentHTML(`afterbegin`,`<div id="buffered" part="buffered"></div>`),Q(this,Co,this.shadowRoot.querySelectorAll(`[part~="box"]`)),Q(this,To,this.shadowRoot.querySelector(`[part~="preview-box"]`)),Q(this,Eo,this.shadowRoot.querySelector(`[part~="current-box"]`));let e=getComputedStyle(this);Q(this,Do,parseInt(e.getPropertyValue(`--media-box-padding-left`))),Q(this,Oo,parseInt(e.getPropertyValue(`--media-box-padding-right`))),Q(this,So,new yo(this.range,X(this,Po),60))}static get observedAttributes(){return[...super.observedAttributes,i.MEDIA_PAUSED,i.MEDIA_DURATION,i.MEDIA_SEEKABLE,i.MEDIA_CURRENT_TIME,i.MEDIA_PREVIEW_IMAGE,i.MEDIA_PREVIEW_TIME,i.MEDIA_PREVIEW_CHAPTER,i.MEDIA_BUFFERED,i.MEDIA_PLAYBACK_RATE,i.MEDIA_LOADING,i.MEDIA_ENDED]}connectedCallback(){var e;super.connectedCallback(),this.range.setAttribute(`aria-label`,O(`seek`)),X(this,jo).call(this),Q(this,xo,this.getRootNode()),(e=X(this,xo))==null||e.addEventListener(`transitionstart`,this)}disconnectedCallback(){var e;super.disconnectedCallback(),X(this,So).stop(),(e=X(this,xo))==null||e.removeEventListener(`transitionstart`,this),Q(this,xo,null)}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),t!=n&&(e===i.MEDIA_CURRENT_TIME||e===i.MEDIA_PAUSED||e===i.MEDIA_ENDED||e===i.MEDIA_LOADING||e===i.MEDIA_DURATION||e===i.MEDIA_SEEKABLE?(X(this,So).update({start:Jo(this),duration:this.mediaSeekableEnd-this.mediaSeekableStart,playbackRate:this.mediaPlaybackRate}),X(this,jo).call(this),qo(this)):e===i.MEDIA_BUFFERED&&this.updateBufferedBar(),(e===i.MEDIA_DURATION||e===i.MEDIA_SEEKABLE)&&(this.mediaChaptersCues=X(this,ko),this.updateBar()))}get mediaChaptersCues(){return X(this,ko)}set mediaChaptersCues(e){Q(this,ko,e),this.updateSegments(X(this,ko)?.map(e=>({start:Jo(this,e.startTime),end:Jo(this,e.endTime)})))}get mediaPaused(){return x(this,i.MEDIA_PAUSED)}set mediaPaused(e){S(this,i.MEDIA_PAUSED,e)}get mediaLoading(){return x(this,i.MEDIA_LOADING)}set mediaLoading(e){S(this,i.MEDIA_LOADING,e)}get mediaDuration(){return y(this,i.MEDIA_DURATION)}set mediaDuration(e){b(this,i.MEDIA_DURATION,e)}get mediaCurrentTime(){return y(this,i.MEDIA_CURRENT_TIME)}set mediaCurrentTime(e){b(this,i.MEDIA_CURRENT_TIME,e)}get mediaPlaybackRate(){return y(this,i.MEDIA_PLAYBACK_RATE,1)}set mediaPlaybackRate(e){b(this,i.MEDIA_PLAYBACK_RATE,e)}get mediaBuffered(){let e=this.getAttribute(i.MEDIA_BUFFERED);return e?e.split(` `).map(e=>e.split(`:`).map(e=>+e)):[]}set mediaBuffered(e){if(!e){this.removeAttribute(i.MEDIA_BUFFERED);return}let t=e.map(e=>e.join(`:`)).join(` `);this.setAttribute(i.MEDIA_BUFFERED,t)}get mediaSeekable(){let e=this.getAttribute(i.MEDIA_SEEKABLE);if(e)return e.split(`:`).map(e=>+e)}set mediaSeekable(e){e==null?this.removeAttribute(i.MEDIA_SEEKABLE):this.setAttribute(i.MEDIA_SEEKABLE,e.join(`:`))}get mediaSeekableEnd(){let[,e=this.mediaDuration]=this.mediaSeekable??[];return e}get mediaSeekableStart(){let[e=0]=this.mediaSeekable??[];return e}get mediaPreviewImage(){return C(this,i.MEDIA_PREVIEW_IMAGE)}set mediaPreviewImage(e){w(this,i.MEDIA_PREVIEW_IMAGE,e)}get mediaPreviewTime(){return y(this,i.MEDIA_PREVIEW_TIME)}set mediaPreviewTime(e){b(this,i.MEDIA_PREVIEW_TIME,e)}get mediaEnded(){return x(this,i.MEDIA_ENDED)}set mediaEnded(e){S(this,i.MEDIA_ENDED,e)}updateBar(){super.updateBar(),this.updateBufferedBar(),this.updateCurrentBox()}updateBufferedBar(){let e=this.mediaBuffered;if(!e.length)return;let t;if(this.mediaEnded)t=1;else{let n=this.mediaCurrentTime,[,r=this.mediaSeekableStart]=e.find(([e,t])=>e<=n&&n<=t)??[];t=Jo(this,r)}let{style:n}=v(this.shadowRoot,`#buffered`);n.setProperty(`width`,`${t*100}%`)}updateCurrentBox(){if(!this.shadowRoot.querySelector(`slot[name="current"]`).assignedElements().length)return;let e=v(this.shadowRoot,`#current-rail`),t=v(this.shadowRoot,`[part~="current-box"]`),n=$(this,Fo,Io).call(this,X(this,Eo)),r=$(this,Lo,Ro).call(this,n,this.range.valueAsNumber),i=$(this,zo,Bo).call(this,n,this.range.valueAsNumber);e.style.transform=`translateX(${r})`,e.style.setProperty(`--_range-width`,`${n.range.width}`),t.style.setProperty(`--_box-shift`,`${i}`),t.style.setProperty(`--_box-width`,`${n.box.width}px`),t.style.setProperty(`visibility`,`initial`)}handleEvent(e){switch(super.handleEvent(e),e.type){case`input`:$(this,Go,Ko).call(this);break;case`pointermove`:$(this,Vo,Ho).call(this,e);break;case`pointerup`:X(this,Ao)&&Q(this,Ao,!1);break;case`pointerdown`:Q(this,Ao,!0);break;case`pointerleave`:$(this,Uo,Wo).call(this,null);break;case`transitionstart`:g(e.target,this)&&setTimeout(()=>X(this,jo).call(this),0)}}};xo=new WeakMap,So=new WeakMap,Co=new WeakMap,wo=new WeakMap,To=new WeakMap,Eo=new WeakMap,Do=new WeakMap,Oo=new WeakMap,ko=new WeakMap,Ao=new WeakMap,jo=new WeakMap,Mo=new WeakSet,No=function(){return this.isConnected&&!this.mediaPaused&&!this.mediaLoading&&!this.mediaEnded&&this.mediaSeekableEnd>0&&ne(this)},Po=new WeakMap,Fo=new WeakSet,Io=function(e){let t=((this.getAttribute(`bounds`)?_(this,`#${this.getAttribute(`bounds`)}`):this.parentElement)??this).getBoundingClientRect(),n=this.range.getBoundingClientRect(),r=e.offsetWidth;return{box:{width:r,min:-(n.left-t.left-r/2),max:t.right-n.left-r/2},bounds:t,range:n}},Lo=new WeakSet,Ro=function(e,t){let n=`${t*100}%`,{width:r,min:i,max:a}=e.box;if(!r)return n;if(Number.isNaN(i)||(n=`max(calc(1 / var(--_range-width) * 100 * ${i}% + var(--media-box-padding-left)), ${n})`),!Number.isNaN(a)){let e=`calc(1 / var(--_range-width) * 100 * ${a}% - var(--media-box-padding-right))`;n=`min(${n}, ${e})`}return n},zo=new WeakSet,Bo=function(e,t){let{width:n,min:r,max:i}=e.box,a=t*e.range.width;if(a<r+X(this,Do)){let t=e.range.left-e.bounds.left-X(this,Do);return`${a-n/2+t}px`}if(a>i-X(this,Oo)){let t=e.bounds.right-e.range.right-X(this,Oo);return`${a+n/2-t-e.range.width}px`}return 0},Vo=new WeakSet,Ho=function(e){let t=[...X(this,Co)].some(t=>e.composedPath().includes(t));if(!this.dragging&&(t||!e.composedPath().includes(this))){$(this,Uo,Wo).call(this,null);return}let n=this.mediaSeekableEnd;if(!n)return;let r=v(this.shadowRoot,`#preview-rail`),i=v(this.shadowRoot,`[part~="preview-box"]`),a=$(this,Fo,Io).call(this,X(this,To)),o=(e.clientX-a.range.left)/a.range.width;o=Math.max(0,Math.min(1,o));let s=$(this,Lo,Ro).call(this,a,o),c=$(this,zo,Bo).call(this,a,o);r.style.transform=`translateX(${s})`,r.style.setProperty(`--_range-width`,`${a.range.width}`),i.style.setProperty(`--_box-shift`,`${c}`),i.style.setProperty(`--_box-width`,`${a.box.width}px`);let l=Math.round(X(this,wo))-Math.round(o*n);Math.abs(l)<1&&o>.01&&o<.99||(Q(this,wo,o*n),$(this,Uo,Wo).call(this,X(this,wo)))},Uo=new WeakSet,Wo=function(t){this.dispatchEvent(new T.CustomEvent(e.MEDIA_PREVIEW_REQUEST,{composed:!0,bubbles:!0,detail:t}))},Go=new WeakSet,Ko=function(){X(this,So).stop();let t=Yo(this);this.dispatchEvent(new T.CustomEvent(e.MEDIA_SEEK_REQUEST,{composed:!0,bubbles:!0,detail:t}))},Xo.shadowRootOptions={mode:`open`},Xo.getContainerTemplateHTML=function(e){return`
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
          <template shadowrootmode="${Ka.shadowRootOptions.mode}">
            ${Ka.getTemplateHTML({})}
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
  `},T.customElements.get(`media-time-range`)||T.customElements.define(`media-time-range`,Xo);var Zo=(e,t,n)=>{if(!t.has(e))throw TypeError(`Cannot `+n)},Qo=(e,t,n)=>(Zo(e,t,`read from private field`),n?n.call(e):t.get(e)),$o=(e,t,n)=>{if(t.has(e))throw TypeError(`Cannot add the same private member more than once`);t instanceof WeakSet?t.add(e):t.set(e,n)},es,ts=1,ns=e=>e.mediaMuted?0:e.mediaVolume,rs=e=>`${Math.round(e*100)}%`,is=class extends za{constructor(){super(...arguments),$o(this,es,()=>{let t=this.range.value,n=new T.CustomEvent(e.MEDIA_VOLUME_REQUEST,{composed:!0,bubbles:!0,detail:t});this.dispatchEvent(n)})}static get observedAttributes(){return[...super.observedAttributes,i.MEDIA_VOLUME,i.MEDIA_MUTED,i.MEDIA_VOLUME_UNAVAILABLE]}connectedCallback(){super.connectedCallback(),this.range.setAttribute(`aria-label`,O(`volume`)),this.range.addEventListener(`input`,Qo(this,es))}disconnectedCallback(){this.range.removeEventListener(`input`,Qo(this,es)),super.disconnectedCallback()}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),(e===i.MEDIA_VOLUME||e===i.MEDIA_MUTED)&&(this.range.valueAsNumber=ns(this),this.range.setAttribute(`aria-valuetext`,rs(this.range.valueAsNumber)),this.updateBar())}get mediaVolume(){return y(this,i.MEDIA_VOLUME,ts)}set mediaVolume(e){b(this,i.MEDIA_VOLUME,e)}get mediaMuted(){return x(this,i.MEDIA_MUTED)}set mediaMuted(e){S(this,i.MEDIA_MUTED,e)}get mediaVolumeUnavailable(){return C(this,i.MEDIA_VOLUME_UNAVAILABLE)}set mediaVolumeUnavailable(e){w(this,i.MEDIA_VOLUME_UNAVAILABLE,e)}};es=new WeakMap,T.customElements.get(`media-volume-range`)||T.customElements.define(`media-volume-range`,is);
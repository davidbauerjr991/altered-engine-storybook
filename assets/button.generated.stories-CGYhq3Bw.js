import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{D as t,E as n}from"./emotion--mcnE6V2.js";import{t as r}from"./react-D_lY8FQD.js";import{s as i}from"./chunk-242VQQM5-CFA4nVzE.js";import{n as a,t as o}from"./preview-z2LTFNH9.js";import{a as s,c,i as l,l as u,o as d,s as f}from"./chunk-RVCCNNTU-DcQUeakt.js";import{n as p,t as m}from"./createLucideIcon-DR23FntS.js";import{i as h,n as g,r as _,t as v}from"./plus-BXe2r3Eo.js";import{n as y,t as b}from"./mail-T4q0QT9f.js";import{n as x,t as S}from"./button-xS91npZ9.js";var C,w;function T(){return(T=e((()=>{p(),(C={name:`arrow-left`,size:24,node:[[`path`,{d:`m12 19-7-7 7-7`,key:`1l729n`}],[`path`,{d:`M19 12H5`,key:`x3x0zl`}]]}).node,w=m(C)})))()}var E,D;function O(){return(O=e((()=>{p(),(E={name:`component`,size:24,node:[[`path`,{d:`M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z`,key:`1uwlt4`}],[`path`,{d:`M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z`,key:`10291m`}],[`path`,{d:`M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z`,key:`1tqoq1`}],[`path`,{d:`M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z`,key:`1x6lto`}]]}).node,D=m(E)})))()}function k(e){let t={...H,...e},n={},r=[];return n.variant=t.variantControl,t.iconOnly||(n.size=t.sizeControl),t.iconOnly&&(n.size={default:`icon`,xs:`icon-xs`,sm:`icon-sm`,lg:`icon-lg`}[t.sizeControl]),t.iconOnly&&(n[`aria-label`]=t.ariaLabel),t.disabledControl&&(n.disabled=!0),t.invalid&&(n[`aria-invalid`]=`true`),!t.iconOnly&&t.showIconStart&&r.push({icon:t.iconStart,attributes:{"data-icon":`inline-start`}}),t.iconOnly&&r.push({icon:t.icon,attributes:{}}),!t.iconOnly&&t.label&&r.push({text:t.label}),!t.iconOnly&&t.showIconEnd&&r.push({icon:t.iconEnd,attributes:{"data-icon":`inline-end`}}),{props:n,children:r}}function A(e,t={}){let{props:n,children:r}=k(e);return R.jsx(S,{...n,...t,children:r.map((e,t)=>{if(`icon`in e){let n=V[e.icon];return R.jsx(n,{...e.attributes},t)}return e.text})})}function j([e,t]){if(t===!0)return e;let n=String(t);return/["\\&\n]/.test(n)?`${e}={${JSON.stringify(n)}}`:`${e}="${n}"`}function M(e){let{props:t,children:n}=k(e),r=[`Button`,...Object.entries(t).map(j)].join(` `);return n.length===0?`<${r} />`:`<${r}>
${n.map(e=>`icon`in e?`  <${[e.icon,...Object.entries(e.attributes).map(j)].join(` `)} />`:/[{}<>&]|^\s|\s$/.test(e.text)?`  {${JSON.stringify(e.text)}}`:`  ${e.text}`).join(`
`)}
</Button>`}function N(e){return A(e)}function P(e,{args:t}){let[,n]=z(),r=!t.iconOnly&&!!t.showIconStart,i=!t.iconOnly&&!!t.showIconEnd,a=t.iconStartShown===r&&t.iconEndShown===i;return B(()=>{a||n({iconStartShown:r,iconEndShown:i})},[n,a,r,i]),e()}function F(){return R.jsxs(R.Fragment,{children:[R.jsx(c,{}),R.jsx(l,{}),R.jsx(d,{}),R.jsx(`h2`,{children:`Controls`}),R.jsx(s,{children:U}),R.jsx(f,{includePrimary:!1})]})}function I({variant:e,size:t}){return X.has(`${e.name}/${t.name}`)?null:A({...H,...e.args,...t.args})}function ee(){let e=L.useRef(null),t=L.useRef(null),[n,r]=L.useState(0),[i,a]=L.useState(0),o=i<=n;return L.useLayoutEffect(()=>{let n=()=>{e.current&&r(e.current.clientWidth),t.current&&a(t.current.offsetWidth)};n();let i=new ResizeObserver(n);return e.current&&i.observe(e.current),t.current&&i.observe(t.current),()=>i.disconnect()},[o]),R.jsx(`div`,{className:`overflow-x-clip p-1`,children:R.jsx(`div`,{ref:e,children:o?R.jsxs(`div`,{ref:t,className:`grid w-max items-center gap-x-8 gap-y-6`,style:{gridTemplateColumns:`max-content repeat(${J.length}, max-content)`},children:[R.jsx(`span`,{}),J.map(e=>R.jsx(`span`,{className:`font-mono text-xs text-muted-foreground`,children:e.name},e.name)),Y.map(e=>R.jsxs(`div`,{className:`contents`,children:[R.jsx(`span`,{className:`font-mono text-xs text-muted-foreground`,children:e.name}),J.map(t=>R.jsx(`div`,{children:R.jsx(I,{variant:t,size:e})},t.name))]},e.name))]}):R.jsx(`div`,{className:`flex flex-col gap-10`,children:J.map(e=>R.jsxs(`div`,{className:`flex flex-col gap-4`,children:[R.jsx(`span`,{className:`text-base font-medium text-foreground`,children:e.name}),R.jsx(`div`,{className:`flex flex-wrap items-end gap-x-6 gap-y-4`,children:Y.map(t=>R.jsxs(`div`,{className:`flex max-w-full flex-col items-start gap-2`,children:[R.jsx(I,{variant:e,size:t}),R.jsx(`span`,{className:`font-mono text-xs text-muted-foreground`,children:t.name})]},t.name))})]},e.name))})})})}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),L=r(),u(),O(),T(),y(),g(),h(),o(),x(),R=i(),t(),{useArgs:z,useEffect:B}=__STORYBOOK_MODULE_PREVIEW_API__,V={Component:D,ArrowLeft:w,Mail:b,Plus:v,ArrowRight:_},H={variantControl:`default`,sizeControl:`default`,iconOnly:!1,icon:`ArrowLeft`,showIconStart:!1,iconStart:`Component`,showIconEnd:!1,iconEnd:`Component`,label:`Label`,ariaLabel:`Go back`,disabledControl:!1,invalid:!1,iconStartShown:!1,iconEndShown:!1},U=`
| Name | Description | Default | Allowed values |
| --- | --- | --- | --- |
| variant | How much the button stands out, from the main action to a plain link. | default | default, secondary, outline, ghost, link, destructive |
| size | The button's height. With iconOnly on, it sets the size of the square. | default | default, xs, sm, lg |
| iconOnly | Shows a single icon with no visible text. | off | on or off |
| icon | The icon shown in the button. Applies when iconOnly is on. | ArrowLeft | Component, ArrowLeft, Mail, Plus, ArrowRight |
| showIconStart | Adds an icon before the label. Applies when iconOnly is off. | off | on or off |
| iconStart | The icon before the label. Applies when showIconStart is on. | Component | Component, ArrowLeft, Mail, Plus, ArrowRight |
| showIconEnd | Adds an icon after the label. Applies when iconOnly is off. | off | on or off |
| iconEnd | The icon after the label. Applies when showIconEnd is on. | Component | Component, ArrowLeft, Mail, Plus, ArrowRight |
| label | The button's text. | Label | any text |
| aria-label (screen reader text) | What screen readers say for this button. Needed when there is no visible text. | Go back | any text |
| disabled | Dims the button and stops it from being used. | off | on or off |
| invalid (error) | Marks the button as having an error, with an error-colored border and ring. | off | on or off |
| showKbd | Shows a keyboard shortcut. In Figma, not yet in code: see GAPS.md entry 17. | off | on or off |
`,W=a.meta({title:`Primitives/Button`,component:N,decorators:[P],parameters:{docs:{description:{component:`Triggers an action, such as submitting a form or opening a dialog.`},page:F},controls:{include:[`variant`,`size`,`iconOnly`,`icon`,`showIconStart`,`iconStart`,`showIconEnd`,`iconEnd`,`label`,`aria-label (screen reader text)`,`disabled`,`invalid (error)`],sort:`none`,expanded:!1}},argTypes:{variantControl:{name:`variant`,control:`select`,options:[`default`,`secondary`,`outline`,`ghost`,`link`,`destructive`]},sizeControl:{name:`size`,control:`select`,options:[`default`,`xs`,`sm`,`lg`]},iconOnly:{control:`boolean`},icon:{control:`select`,options:[`Component`,`ArrowLeft`,`Mail`,`Plus`,`ArrowRight`],if:{arg:`iconOnly`,eq:!0}},showIconStart:{control:`boolean`,if:{arg:`iconOnly`,eq:!1}},iconStart:{control:`select`,options:[`Component`,`ArrowLeft`,`Mail`,`Plus`,`ArrowRight`],if:{arg:`iconStartShown`,eq:!0}},showIconEnd:{control:`boolean`,if:{arg:`iconOnly`,eq:!1}},iconEnd:{control:`select`,options:[`Component`,`ArrowLeft`,`Mail`,`Plus`,`ArrowRight`],if:{arg:`iconEndShown`,eq:!0}},label:{control:`text`,if:{arg:`iconOnly`,eq:!1}},ariaLabel:{name:`aria-label (screen reader text)`,control:`text`,if:{arg:`iconOnly`,eq:!0}},disabledControl:{name:`disabled`,control:`boolean`},invalid:{name:`invalid (error)`,control:`boolean`},variant:{table:{disable:!0}},size:{table:{disable:!0}},disabled:{table:{disable:!0}},iconStartShown:{table:{disable:!0}},iconEndShown:{table:{disable:!0}}},args:H}),G=W.story({parameters:{docs:{source:{type:`dynamic`,transform:(e,t)=>M(t.args)}}},render:e=>A(e)}),K=[{name:`enabled`,label:`enabled`,code:null,note:null,props:{}},{name:`hover`,label:`hover`,code:`:hover`,note:null,props:{}},{name:`focus`,label:`focus`,code:`:focus-visible`,note:null,props:{}},{name:`active`,label:`active (pressed)`,code:`:active:not([aria-haspopup])`,note:null,props:{}},{name:`disabled`,label:`disabled`,code:`disabled`,note:null,props:{disabled:!0}},{name:`invalid`,label:`invalid (error)`,code:`aria-invalid="true"`,note:null,props:{"aria-invalid":`true`}},{name:`loading`,label:`loading`,code:null,note:`Not in code. GAPS.md entry 1`,props:null},{name:`expanded`,label:`expanded`,code:`aria-expanded="true"`,note:`Code only. GAPS.md entry 16`,props:{"aria-expanded":`true`}}],q=W.story({argTypes:{disabledControl:{table:{disable:!0}},invalid:{table:{disable:!0}}},parameters:{pseudo:{hover:[`[data-story-state="hover"]`],focusVisible:[`[data-story-state="focus"]`],active:[`[data-story-state="active"]`]}},render:e=>R.jsx(`div`,{className:`overflow-x-clip p-1`,children:R.jsx(`div`,{className:`flex flex-wrap gap-x-8 gap-y-6`,children:K.map(t=>R.jsxs(`div`,{className:`flex max-w-full min-w-36 flex-col items-start gap-3`,children:[t.props?A({...e,disabledControl:!1,invalid:!1},{...t.props,"data-story-state":t.name}):R.jsx(`div`,{className:`invisible`,"aria-hidden":`true`,inert:!0,children:A({...e,disabledControl:!1,invalid:!1})}),R.jsxs(`div`,{className:`flex w-0 min-w-full flex-col gap-1 wrap-anywhere text-muted-foreground`,children:[R.jsx(`span`,{className:`text-base font-medium text-foreground`,children:t.label}),R.jsx(`span`,{className:`font-mono text-xs`,children:t.code??`—`}),t.note&&R.jsx(`span`,{className:`text-xs`,children:t.note})]})]},t.name))})})}),J=[{name:`default`,args:{variantControl:`default`}},{name:`secondary`,args:{variantControl:`secondary`}},{name:`outline`,args:{variantControl:`outline`}},{name:`ghost`,args:{variantControl:`ghost`}},{name:`link`,args:{variantControl:`link`}},{name:`destructive`,args:{variantControl:`destructive`}}],Y=[{name:`default`,args:{sizeControl:`default`,iconOnly:!1}},{name:`xs`,args:{sizeControl:`xs`,iconOnly:!1}},{name:`sm`,args:{sizeControl:`sm`,iconOnly:!1}},{name:`lg`,args:{sizeControl:`lg`,iconOnly:!1}},{name:`icon`,args:{sizeControl:`default`,iconOnly:!0}},{name:`icon-xs`,args:{sizeControl:`xs`,iconOnly:!0}},{name:`icon-sm`,args:{sizeControl:`sm`,iconOnly:!0}},{name:`icon-lg`,args:{sizeControl:`lg`,iconOnly:!0}}],X=new Set([`link/icon`,`link/icon-xs`,`link/icon-sm`,`link/icon-lg`]),Z=W.story({parameters:{controls:{disable:!0}},render:()=>R.jsx(ee,{})}),Q=[`Playground`,`States`,`Matrix`],G.input.parameters={...G.input.parameters,docs:{...G.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      source: {
        type: "dynamic",
        transform: (_code: string, context: { args: PlaygroundArgs }) => codeReal(context.args),
      },
    },
  },
  render: (args) => renderReal(args),
})`,...G.input.parameters?.docs?.source},description:{story:`The contract's playground controls. The Code tab shows the real props.`,...G.input.parameters?.docs?.description}}},q.input.parameters={...q.input.parameters,docs:{...q.input.parameters?.docs,source:{originalSource:`meta.story({
  // These states are cells here, so their toggles are hidden and ignored.
  argTypes: {
    disabledControl: { table: { disable: true } },
    invalid: { table: { disable: true } },
  },
  parameters: {
    pseudo: {"hover":["[data-story-state=\\"hover\\"]"],"focusVisible":["[data-story-state=\\"focus\\"]"],"active":["[data-story-state=\\"active\\"]"]},
  },
  render: (args) => (
    <div className="overflow-x-clip p-1">
      <div className="flex flex-wrap gap-x-8 gap-y-6">
        {STATES.map((state) => (
          <div key={state.name} className="flex max-w-full min-w-36 flex-col items-start gap-3">
            {state.props ? (
              renderReal(
                { ...args, disabledControl: false, invalid: false },
                { ...state.props, "data-story-state": state.name },
              )
            ) : (
              // Empty, but as tall as the other cells so the labels line up.
              <div className="invisible" aria-hidden="true" inert>
                {renderReal({ ...args, disabledControl: false, invalid: false })}
              </div>
            )}
            {/* No width of its own, so a long code expression wraps and never widens the cell. */}
            <div className="flex w-0 min-w-full flex-col gap-1 wrap-anywhere text-muted-foreground">
              <span className="text-base font-medium text-foreground">{state.label}</span>
              <span className="font-mono text-xs">{state.code ?? "—"}</span>
              {state.note && <span className="text-xs">{state.note}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
})`,...q.input.parameters?.docs?.source},description:{story:`Every state that exists in Figma or in code: first Figma's, in Figma's order, then the ones only code has.`,...q.input.parameters?.docs?.description}}},Z.input.parameters={...Z.input.parameters,docs:{...Z.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { controls: { disable: true } },
  render: () => <MatrixLayout />,
})`,...Z.input.parameters?.docs?.source},description:{story:`Variants across, sizes down.
Empty, variant link with size icon, icon-xs, icon-sm, icon-lg: undecided, GAPS.md entry 2.`,...Z.input.parameters?.docs?.description}}}})))()}$();export{Z as Matrix,G as Playground,q as States,Q as __namedExportsOrder,W as default};
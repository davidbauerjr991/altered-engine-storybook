import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{D as t,E as n}from"./emotion--mcnE6V2.js";import{t as r}from"./react-D_lY8FQD.js";import{s as i}from"./chunk-242VQQM5-CFA4nVzE.js";import{n as a,t as o}from"./preview-TNnCUXnV.js";import{a as s,c,i as l,l as u,o as d,s as f,u as p}from"./chunk-RVCCNNTU-Cn17nMyF.js";import{n as m,t as h}from"./input-DH1pjWT7.js";function g(e){let t={...O,...e},n={};return n.type=t.typeControl,[`text`,`password`].includes(t.typeControl)&&(n.placeholder=t.placeholderControl),n[`aria-label`]=t.ariaLabel,t.disabledControl&&(n.disabled=!0),t.invalid&&(n[`aria-invalid`]=`true`),{props:n}}function _(e,t={}){let{props:n}=g(e);return T.jsx(h,{...n,...t})}function v([e,t]){if(t===!0)return e;let n=String(t);return/["\\&\n]/.test(n)?`${e}={${JSON.stringify(n)}}`:`${e}="${n}"`}function y(e,{args:t}){let[,n]=E(),r=[`text`,`password`].includes(t.typeControl),i=t.placeholderShown===r;return D(()=>{i||n({placeholderShown:r})},[n,i,r]),e()}function b(){return T.jsxs(T.Fragment,{children:[T.jsx(u,{}),T.jsx(s,{}),T.jsx(f,{}),T.jsx(`h2`,{children:`Controls`}),T.jsx(d,{children:k}),T.jsx(`h2`,{children:`All props, for developers`}),T.jsx(`p`,{children:`Standard HTML attributes work too and are not listed. If the table is empty, there are no other props.`}),T.jsx(l,{of:h}),T.jsx(c,{includePrimary:!1})]})}function x(e,t){return e===`filled`&&![`text`,`password`].includes(t.typeControl)?`Not shown with this type.`:null}function S({type:e,state:t}){return I.has(`${e.name}/${t.name}`)?null:_({...O,...e.args,...t.args},{...e.props,...t.props})}function C(){let e=w.useRef(null),t=w.useRef(null),[n,r]=w.useState(0),[i,a]=w.useState(0),o=i<=n;return w.useLayoutEffect(()=>{let n=()=>{e.current&&r(e.current.clientWidth),t.current&&a(t.current.offsetWidth)};n();let i=new ResizeObserver(n);return e.current&&i.observe(e.current),t.current&&i.observe(t.current),()=>i.disconnect()},[o]),T.jsx(`div`,{className:`overflow-x-clip p-1`,children:T.jsx(`div`,{ref:e,children:o?T.jsxs(`div`,{ref:t,className:`grid w-max items-center gap-x-8 gap-y-6`,style:{gridTemplateColumns:`max-content repeat(${P.length}, max-content)`},children:[T.jsx(`span`,{}),P.map(e=>T.jsx(`span`,{className:`font-mono text-xs text-muted-foreground`,children:e.name},e.name)),F.map(e=>T.jsxs(`div`,{className:`contents`,children:[T.jsx(`span`,{className:`font-mono text-xs text-muted-foreground`,children:e.name}),P.map(t=>T.jsx(`div`,{children:T.jsx(S,{type:t,state:e})},t.name))]},e.name))]}):T.jsx(`div`,{className:`flex flex-col gap-10`,children:P.map(e=>T.jsxs(`div`,{className:`flex flex-col gap-4`,children:[T.jsx(`span`,{className:`text-base font-medium text-foreground`,children:e.name}),T.jsx(`div`,{className:`flex flex-wrap items-end gap-x-6 gap-y-4`,children:F.map(t=>T.jsxs(`div`,{className:`flex max-w-full flex-col items-start gap-2`,children:[T.jsx(S,{type:e,state:t}),T.jsx(`span`,{className:`font-mono text-xs text-muted-foreground`,children:t.name})]},t.name))})]},e.name))})})})}var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{n(),w=r(),p(),o(),m(),T=i(),t(),{useArgs:E,useEffect:D}=__STORYBOOK_MODULE_PREVIEW_API__,O={typeControl:`text`,placeholderControl:`Placeholder text`,ariaLabel:`Example field`,disabledControl:!1,invalid:!1,placeholderShown:!0},k=`
| Name | Description | Default | Allowed values |
| --- | --- | --- | --- |
| type | What the field takes: text, a password or a file. | text | text, password, file |
| placeholder | The hint shown while the field is empty. Does not apply to the file type. | Placeholder text | any text |
| aria-label (screen reader text) | What screen readers say for this field. Needed when there is no visible label. | Example field | any text |
| disabled | Dims the field and stops it from being used. | off | on or off |
| invalid (error) | Marks the field as having an error, with an error-colored border and ring. | off | on or off |
`,A=a.meta({title:`Primitives/Input`,component:h,decorators:[y],parameters:{docs:{description:{component:`A single-line field where people type text or a password, or choose a file.`},page:b},controls:{include:[`type`,`placeholder`,`aria-label (screen reader text)`,`disabled`,`invalid (error)`],sort:`none`,expanded:!1}},argTypes:{typeControl:{name:`type`,control:`select`,options:[`text`,`password`,`file`]},placeholderControl:{name:`placeholder`,control:`text`,if:{arg:`placeholderShown`,eq:!0}},ariaLabel:{name:`aria-label (screen reader text)`,control:`text`},disabledControl:{name:`disabled`,control:`boolean`},invalid:{name:`invalid (error)`,control:`boolean`},type:{table:{disable:!0}},placeholder:{table:{disable:!0}},disabled:{table:{disable:!0}},placeholderShown:{table:{disable:!0}}},args:O}),j=A.story({parameters:{docs:{source:{type:`dynamic`,transform:(e,t)=>function(e){let{props:t}=g(e);return`<${[`Input`,...Object.entries(t).map(v)].join(` `)} />`}(t.args)}}},render:e=>_(e)}),M=[{name:`enabled`,label:`enabled`,code:null,note:null,props:{}},{name:`focus`,label:`focus`,code:`:focus-visible`,note:null,props:{}},{name:`filled`,label:`filled`,code:`defaultValue="Text"`,note:null,props:{defaultValue:`Text`}},{name:`disabled`,label:`disabled`,code:`disabled`,note:null,props:{disabled:!0}},{name:`invalid`,label:`invalid (error)`,code:`aria-invalid="true"`,note:null,props:{"aria-invalid":`true`}}],N=A.story({argTypes:{disabledControl:{table:{disable:!0}},invalid:{table:{disable:!0}}},parameters:{pseudo:{focusVisible:[`[data-story-state="focus"]`]}},render:e=>T.jsx(`div`,{className:`overflow-x-clip p-1`,children:T.jsx(`div`,{className:`flex flex-wrap gap-x-8 gap-y-6`,children:M.map(t=>T.jsxs(`div`,{className:`flex max-w-full min-w-36 flex-col items-start gap-3`,children:[t.props&&!x(t.name,e)?_({...e,disabledControl:!1,invalid:!1},{...t.props,"data-story-state":t.name}):T.jsx(`div`,{className:`invisible`,"aria-hidden":`true`,inert:!0,children:_({...e,disabledControl:!1,invalid:!1})}),T.jsxs(`div`,{className:`flex w-0 min-w-full flex-col gap-1 wrap-anywhere text-muted-foreground`,children:[T.jsx(`span`,{className:`text-base font-medium text-foreground`,children:t.label}),T.jsx(`span`,{className:`font-mono text-xs`,children:t.code??`—`}),t.note&&T.jsx(`span`,{className:`text-xs`,children:t.note}),x(t.name,e)&&T.jsx(`span`,{className:`text-xs`,children:x(t.name,e)})]})]},t.name))})})}),P=[{name:`text`,args:{typeControl:`text`}},{name:`password`,args:{typeControl:`password`}},{name:`file`,args:{typeControl:`file`}}],F=[{name:`enabled`,args:{},props:{}},{name:`focus`,args:{},props:{"data-story-state":`focus`}},{name:`filled`,args:{},props:{defaultValue:`Text`}},{name:`disabled`,args:{},props:{disabled:!0}},{name:`invalid (error)`,args:{},props:{"aria-invalid":`true`}}],I=new Set([`file/filled`]),L=A.story({parameters:{controls:{disable:!0},pseudo:{focusVisible:[`[data-story-state="focus"]`]}},render:()=>T.jsx(C,{})}),R=[`Playground`,`States`,`Matrix`],j.input.parameters={...j.input.parameters,docs:{...j.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      source: {
        type: "dynamic",
        transform: (_code: string, context: { args: PlaygroundArgs }) => codeReal(context.args),
      },
    },
  },
  render: (args) => renderReal(args),
})`,...j.input.parameters?.docs?.source},description:{story:`The contract's playground controls. The Code tab shows the real props.`,...j.input.parameters?.docs?.description}}},N.input.parameters={...N.input.parameters,docs:{...N.input.parameters?.docs,source:{originalSource:`meta.story({
  // These states are cells here, so their toggles are hidden and ignored.
  argTypes: {
    disabledControl: { table: { disable: true } },
    invalid: { table: { disable: true } },
  },
  parameters: {
    pseudo: {"focusVisible":["[data-story-state=\\"focus\\"]"]},
  },
  render: (args) => (
    <div className="overflow-x-clip p-1">
      <div className="flex flex-wrap gap-x-8 gap-y-6">
        {STATES.map((state) => (
          <div key={state.name} className="flex max-w-full min-w-36 flex-col items-start gap-3">
            {state.props && !notShown(state.name, args) ? (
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
              {notShown(state.name, args) && <span className="text-xs">{notShown(state.name, args)}</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
})`,...N.input.parameters?.docs?.source},description:{story:`Every state that exists in Figma or in code: first Figma's, in Figma's order, then the ones only code has.`,...N.input.parameters?.docs?.description}}},L.input.parameters={...L.input.parameters,docs:{...L.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { controls: { disable: true }, pseudo: {"focusVisible":["[data-story-state=\\"focus\\"]"]} },
  render: () => <MatrixLayout />,
})`,...L.input.parameters?.docs?.source},description:{story:`Types across, states down.
Empty, filled exists only with type text, password.`,...L.input.parameters?.docs?.description}}}})))()}z();export{L as Matrix,j as Playground,N as States,R as __namedExportsOrder,A as default};
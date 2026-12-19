import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-D_lY8FQD.js";import{s as n}from"./chunk-242VQQM5-CFA4nVzE.js";import{n as r,t as i}from"./preview-TNnCUXnV.js";import{a,c as o,i as s,l as c,o as l,s as u,u as d}from"./chunk-RVCCNNTU-Cn17nMyF.js";import{n as f,t as p}from"./switch-B3ZEKojU.js";function m(e){let t={...S,...e},n={};return n.size=t.sizeControl,n[`aria-label`]=t.ariaLabel,t.disabledControl&&(n.disabled=!0),t.invalid&&(n[`aria-invalid`]=`true`),{props:n}}function h(e,t={}){let{props:n}=m(e);return x.jsx(p,{...n,...t})}function g([e,t]){if(t===!0)return e;let n=String(t);return/["\\&\n]/.test(n)?`${e}={${JSON.stringify(n)}}`:`${e}="${n}"`}function _(){return x.jsxs(x.Fragment,{children:[x.jsx(c,{}),x.jsx(a,{}),x.jsx(u,{}),x.jsx(`h2`,{children:`Controls`}),x.jsx(l,{children:C}),x.jsx(`h2`,{children:`All props, for developers`}),x.jsx(`p`,{children:`Standard HTML attributes work too and are not listed. If the table is empty, there are no other props.`}),x.jsx(s,{of:p}),x.jsx(o,{includePrimary:!1})]})}function v({size:e,state:t,group:n}){return j.has(`${e.name}/${t.name}/${n.name}`)?null:h({...S,...e.args,...t.args,...n.args},{...e.props,...t.props,...n.props})}function y({group:e}){let t=b.useRef(null),n=b.useRef(null),[r,i]=b.useState(0),[a,o]=b.useState(0),s=a<=r;return b.useLayoutEffect(()=>{let e=()=>{t.current&&i(t.current.clientWidth),n.current&&o(n.current.offsetWidth)};e();let r=new ResizeObserver(e);return t.current&&r.observe(t.current),n.current&&r.observe(n.current),()=>r.disconnect()},[s]),x.jsx(`div`,{className:`overflow-x-clip p-1`,children:x.jsx(`div`,{ref:t,children:s?x.jsxs(`div`,{ref:n,className:`grid w-max items-center gap-x-8 gap-y-6`,style:{gridTemplateColumns:`max-content repeat(${O.length}, max-content)`},children:[x.jsx(`span`,{}),O.map(e=>x.jsx(`span`,{className:`font-mono text-xs text-muted-foreground`,children:e.name},e.name)),k.map(t=>x.jsxs(`div`,{className:`contents`,children:[x.jsx(`span`,{className:`font-mono text-xs text-muted-foreground`,children:t.name}),O.map(n=>x.jsx(`div`,{children:x.jsx(v,{size:n,state:t,group:e})},n.name))]},t.name))]}):x.jsx(`div`,{className:`flex flex-col gap-10`,children:O.map(t=>x.jsxs(`div`,{className:`flex flex-col gap-4`,children:[x.jsx(`span`,{className:`text-base font-medium text-foreground`,children:t.name}),x.jsx(`div`,{className:`flex flex-wrap items-end gap-x-6 gap-y-4`,children:k.map(n=>x.jsxs(`div`,{className:`flex max-w-full flex-col items-start gap-2`,children:[x.jsx(v,{size:t,state:n,group:e}),x.jsx(`span`,{className:`font-mono text-xs text-muted-foreground`,children:n.name})]},n.name))})]},t.name))})})})}var b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{b=t(),d(),i(),f(),x=n(),S={sizeControl:`default`,ariaLabel:`Example setting`,disabledControl:!1,invalid:!1},C=`
| Name | Description | Default | Allowed values |
| --- | --- | --- | --- |
| size | The size of the switch. | default | default, sm |
| aria-label (screen reader text) | What screen readers say for this switch. Needed when there is no visible label. | Example setting | any text |
| disabled | Dims the switch and stops it from being used. | off | on or off |
| invalid (error) | Marks the switch as having an error, with an error-colored border and ring. | off | on or off |
`,w=r.meta({title:`Primitives/Switch`,component:p,parameters:{docs:{description:{component:`Turns a single setting on or off, with immediate effect.`},page:_},controls:{include:[`size`,`aria-label (screen reader text)`,`disabled`,`invalid (error)`],sort:`none`,expanded:!1}},argTypes:{sizeControl:{name:`size`,control:`select`,options:[`default`,`sm`]},ariaLabel:{name:`aria-label (screen reader text)`,control:`text`},disabledControl:{name:`disabled`,control:`boolean`},invalid:{name:`invalid (error)`,control:`boolean`},size:{table:{disable:!0}},disabled:{table:{disable:!0}}},args:S}),T=w.story({parameters:{docs:{source:{type:`dynamic`,transform:(e,t)=>function(e){let{props:t}=m(e);return`<${[`Switch`,...Object.entries(t).map(g)].join(` `)} />`}(t.args)}}},render:e=>h(e)}),E=[{name:`enabled`,label:`enabled (off)`,code:null,note:null,props:{}},{name:`checked`,label:`checked (on)`,code:`defaultChecked`,note:null,props:{defaultChecked:!0}},{name:`focus`,label:`focus`,code:`:focus-visible`,note:null,props:{}},{name:`disabled`,label:`disabled`,code:`disabled`,note:null,props:{disabled:!0}},{name:`invalid`,label:`invalid (error)`,code:`aria-invalid="true"`,note:null,props:{"aria-invalid":`true`}}],D=w.story({argTypes:{disabledControl:{table:{disable:!0}},invalid:{table:{disable:!0}}},parameters:{pseudo:{focusVisible:[`[data-story-state="focus"]`]}},render:e=>x.jsx(`div`,{className:`overflow-x-clip p-1`,children:x.jsx(`div`,{className:`flex flex-wrap gap-x-8 gap-y-6`,children:E.map(t=>x.jsxs(`div`,{className:`flex max-w-full min-w-36 flex-col items-start gap-3`,children:[t.props?h({...e,disabledControl:!1,invalid:!1},{...t.props,"data-story-state":t.name}):x.jsx(`div`,{className:`invisible`,"aria-hidden":`true`,inert:!0,children:h({...e,disabledControl:!1,invalid:!1})}),x.jsxs(`div`,{className:`flex w-0 min-w-full flex-col gap-1 wrap-anywhere text-muted-foreground`,children:[x.jsx(`span`,{className:`text-base font-medium text-foreground`,children:t.label}),x.jsx(`span`,{className:`font-mono text-xs`,children:t.code??`—`}),t.note&&x.jsx(`span`,{className:`text-xs`,children:t.note})]})]},t.name))})})}),O=[{name:`default`,args:{sizeControl:`default`}},{name:`sm`,args:{sizeControl:`sm`}}],k=[{name:`enabled (off)`,args:{},props:{}},{name:`checked (on)`,args:{},props:{defaultChecked:!0}}],A=[{name:`enabled`,args:{},props:{}},{name:`focus`,args:{},props:{"data-story-state":`focus`}},{name:`disabled`,args:{},props:{disabled:!0}},{name:`invalid (error)`,args:{},props:{"aria-invalid":`true`}}],j=new Set([]),M=w.story({parameters:{controls:{disable:!0},pseudo:{focusVisible:[`[data-story-state="focus"]`]}},render:()=>x.jsx(`div`,{className:`flex flex-col gap-10`,children:A.map(e=>x.jsxs(`section`,{className:`flex flex-col gap-4`,children:[x.jsx(`span`,{className:`text-base font-medium text-foreground`,children:e.name}),x.jsx(y,{group:e})]},e.name))})}),N=[`Playground`,`States`,`Matrix`],T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      source: {
        type: "dynamic",
        transform: (_code: string, context: { args: PlaygroundArgs }) => codeReal(context.args),
      },
    },
  },
  render: (args) => renderReal(args),
})`,...T.input.parameters?.docs?.source},description:{story:`The contract's playground controls. The Code tab shows the real props.`,...T.input.parameters?.docs?.description}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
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
})`,...D.input.parameters?.docs?.source},description:{story:`Every state that exists in Figma or in code: first Figma's, in Figma's order, then the ones only code has.`,...D.input.parameters?.docs?.description}}},M.input.parameters={...M.input.parameters,docs:{...M.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { controls: { disable: true }, pseudo: {"focusVisible":["[data-story-state=\\"focus\\"]"]} },
  render: () => (
    <div className="flex flex-col gap-10">
      {GROUPS.map((group) => (
        <section key={group.name} className="flex flex-col gap-4">
          <span className="text-base font-medium text-foreground">{group.name}</span>
          <MatrixLayout group={group} />
        </section>
      ))}
    </div>
  ),
})`,...M.input.parameters?.docs?.source},description:{story:`Sizes across, states down, one table per state.`,...M.input.parameters?.docs?.description}}}})))()}P();export{M as Matrix,T as Playground,D as States,N as __namedExportsOrder,w as default};
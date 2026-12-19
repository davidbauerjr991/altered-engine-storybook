import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{s as t}from"./chunk-242VQQM5-CFA4nVzE.js";import{n,t as r}from"./preview-TNnCUXnV.js";import{a as i,c as a,i as o,l as s,o as c,s as l,u}from"./chunk-RVCCNNTU-Cn17nMyF.js";import{n as d,t as f}from"./label-C842o3vB.js";function p(e){let t={...v,...e},n={},r=[];return t.label&&r.push({text:t.label}),{props:n,children:r}}function m(e,t={}){let{props:n,children:r}=p(e);return _.jsx(f,{...n,...t,children:r.map(e=>e.text)})}function h([e,t]){if(t===!0)return e;let n=String(t);return/["\\&\n]/.test(n)?`${e}={${JSON.stringify(n)}}`:`${e}="${n}"`}function g(){return _.jsxs(_.Fragment,{children:[_.jsx(s,{}),_.jsx(i,{}),_.jsx(l,{}),_.jsx(`h2`,{children:`Controls`}),_.jsx(c,{children:y}),_.jsx(`h2`,{children:`All props, for developers`}),_.jsx(`p`,{children:`Standard HTML attributes work too and are not listed. If the table is empty, there are no other props.`}),_.jsx(o,{of:f}),_.jsx(a,{includePrimary:!1})]})}var _,v,y,b,x,S,C,w;function T(){return(T=e((()=>{u(),r(),d(),_=t(),v={label:`Label`},y=`
| Name | Description | Default | Allowed values |
| --- | --- | --- | --- |
| label | The label's text. | Label | any text |
`,b=n.meta({title:`Primitives/Label`,component:f,parameters:{docs:{description:{component:`Names a form control. Clicking it focuses or toggles that control.`},page:g},controls:{include:[`label`],sort:`none`,expanded:!1}},argTypes:{label:{control:`text`}},args:v}),x=b.story({parameters:{docs:{source:{type:`dynamic`,transform:(e,t)=>function(e){let{props:t,children:n}=p(e),r=[`Label`,...Object.entries(t).map(h)].join(` `);return n.length===0?`<${r} />`:`<${r}>
${n.map(e=>/[{}<>&]|^\s|\s$/.test(e.text)?`  {${JSON.stringify(e.text)}}`:`  ${e.text}`).join(`
`)}
</Label>`}(t.args)}}},render:e=>m(e)}),S=[{name:`enabled`,label:`enabled`,code:null,note:null,props:{}},{name:`disabled`,label:`disabled`,code:`.group[data-disabled="true"] *, .peer:disabled ~ *`,note:`Code only. GAPS.md entries 51, 52`,props:{},inside:{className:`group`,"data-disabled":`true`}}],C=b.story({parameters:{pseudo:{}},render:e=>_.jsx(`div`,{className:`overflow-x-clip p-1`,children:_.jsx(`div`,{className:`flex flex-wrap gap-x-8 gap-y-6`,children:S.map(t=>_.jsxs(`div`,{className:`flex max-w-full min-w-36 flex-col items-start gap-3`,children:[t.props?function(e,t){return e.inside?_.jsx(`div`,{...e.inside,children:t}):t}(t,m({...e},{...t.props,"data-story-state":t.name})):_.jsx(`div`,{className:`invisible`,"aria-hidden":`true`,inert:!0,children:m({...e})}),_.jsxs(`div`,{className:`flex w-0 min-w-full flex-col gap-1 wrap-anywhere text-muted-foreground`,children:[_.jsx(`span`,{className:`text-base font-medium text-foreground`,children:t.label}),_.jsx(`span`,{className:`font-mono text-xs`,children:t.code??`—`}),t.note&&_.jsx(`span`,{className:`text-xs`,children:t.note})]})]},t.name))})})}),w=[`Playground`,`States`],x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      source: {
        type: "dynamic",
        transform: (_code: string, context: { args: PlaygroundArgs }) => codeReal(context.args),
      },
    },
  },
  render: (args) => renderReal(args),
})`,...x.input.parameters?.docs?.source},description:{story:`The contract's playground controls. The Code tab shows the real props.`,...x.input.parameters?.docs?.description}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    pseudo: {},
  },
  render: (args) => (
    <div className="overflow-x-clip p-1">
      <div className="flex flex-wrap gap-x-8 gap-y-6">
        {STATES.map((state) => (
          <div key={state.name} className="flex max-w-full min-w-36 flex-col items-start gap-3">
            {state.props ? (
              surrounded(
                state,
                renderReal(
                  { ...args },
                  { ...state.props, "data-story-state": state.name },
                ),
              )
            ) : (
              // Empty, but as tall as the other cells so the labels line up.
              <div className="invisible" aria-hidden="true" inert>
                {renderReal({ ...args })}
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
})`,...C.input.parameters?.docs?.source},description:{story:`Every state that exists in Figma or in code: first Figma's, in Figma's order, then the ones only code has.`,...C.input.parameters?.docs?.description}}}})))()}T();export{x as Playground,C as States,w as __namedExportsOrder,b as default};
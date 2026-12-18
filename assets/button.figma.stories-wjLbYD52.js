import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{s as t}from"./chunk-242VQQM5-CFA4nVzE.js";import{n,t as r}from"./preview-z2LTFNH9.js";import{i,n as a,r as o,t as s}from"./plus-BXe2r3Eo.js";import{n as c,t as l}from"./mail-T4q0QT9f.js";import{n as u,t as d}from"./button-xS91npZ9.js";function f({variant:e,size:t,content:n,icon:r,label:i,disabled:a,invalid:o}){let s=n===`icon only`;return{variant:e,size:s?b[t]:t,ariaLabel:s?i:void 0,iconName:n===`label`?null:r,text:s?null:i,iconOnly:s,disabled:a,invalid:o}}function p(e,t={}){let{variant:n,size:r,ariaLabel:i,iconName:a,text:o,iconOnly:s,disabled:c,invalid:l}=f(e),u=a?S[a]:null;return g.jsxs(d,{variant:n,size:r,"aria-label":i,disabled:c||void 0,"aria-invalid":l||void 0,...t,children:[u&&g.jsx(u,{"aria-hidden":`true`,"data-icon":s?void 0:`inline-start`}),o]})}function m(e){let{variant:t,size:n,ariaLabel:r,iconName:i,text:a,iconOnly:o,disabled:s,invalid:c}=f(e),l=[`variant="${t}"`,`size="${n}"`,r!==void 0&&`aria-label=${JSON.stringify(r)}`,c&&`aria-invalid="true"`,s&&`disabled`].filter(Boolean),u=[i&&`<${i} aria-hidden="true"${o?``:` data-icon="inline-start"`} />`,a].filter(Boolean).map(e=>`  ${e}`);return`<Button ${l.join(` `)}>
${u.join(`
`)}
</Button>`}function h(e){return p(e)}var g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{i(),c(),a(),r(),u(),g=t(),_=[`default`,`secondary`,`outline`,`ghost`,`link`,`destructive`],v=[`default`,`xs`,`sm`,`lg`,`icon-xs`,`icon-sm`,`icon`,`icon-lg`],y=[`default`,`xs`,`sm`,`lg`],b={default:`icon`,xs:`icon-xs`,sm:`icon-sm`,lg:`icon-lg`},x=[`label`,`icon and label`,`icon only`],S={Mail:l,Plus:s,ArrowRight:o},C=n.meta({title:`ui/Button`,component:h,tags:[`!autodocs`],parameters:{docs:{description:{component:`Mirrors the Figma Button component. Variant, size, content, icon and label
are the only properties; interaction states are shown in the States story.`}},layout:`padded`,controls:{include:[`variant`,`size`,`content`,`icon`,`label`,`disabled`,`invalid (error)`],sort:`none`}},argTypes:{variant:{control:`select`,options:_},size:{control:`select`,options:y},content:{control:`select`,options:x},icon:{control:`select`,options:Object.keys(S),if:{arg:`content`,neq:`label`}},label:{control:`text`},disabled:{control:`boolean`},invalid:{name:`invalid (error)`,control:`boolean`}},args:{variant:`default`,size:`default`,content:`label`,icon:`Mail`,label:`Button`,disabled:!1,invalid:!1}}),w=C.story({parameters:{docs:{source:{type:`dynamic`,transform:(e,t)=>m(t.args)}}},render:e=>p(e)}),T=C.story({argTypes:{disabled:{table:{disable:!0}},invalid:{table:{disable:!0}}},parameters:{pseudo:{hover:`[data-figma-state="hover"]`,focusVisible:`[data-figma-state="focus"]`,active:`[data-figma-state="active"]`}},render:e=>g.jsx(`div`,{className:`flex flex-wrap items-end gap-8`,children:[{name:`enabled`,props:{}},{name:`hover`,props:{}},{name:`focus`,props:{}},{name:`active`,props:{}},{name:`disabled`,props:{disabled:!0}},{name:`invalid`,props:{"aria-invalid":!0}}].map(({name:t,props:n})=>g.jsxs(`div`,{className:`flex flex-col items-start gap-3`,children:[p({...e,disabled:!1,invalid:!1},{...n,"data-figma-state":t}),g.jsx(`span`,{className:`font-mono text-xs text-muted-foreground`,children:t})]},t))})}),E=C.story({parameters:{controls:{disable:!0}},render:()=>g.jsx(`div`,{className:`overflow-x-auto`,children:g.jsxs(`div`,{className:`grid w-max items-center gap-x-8 gap-y-6`,style:{gridTemplateColumns:`max-content repeat(${_.length}, max-content)`},children:[g.jsx(`span`,{}),_.map(e=>g.jsx(`span`,{className:`font-mono text-xs text-muted-foreground`,children:e},e)),v.map(e=>{let t=e.startsWith(`icon`);return g.jsxs(`div`,{className:`contents`,children:[g.jsx(`span`,{className:`font-mono text-xs text-muted-foreground`,children:e}),_.map(n=>g.jsx(`div`,{children:n===`link`&&t?null:t?g.jsx(d,{variant:n,size:e,"aria-label":`Button`,children:g.jsx(l,{"aria-hidden":`true`})}):g.jsx(d,{variant:n,size:e,children:`Button`})},n))]},e)})]})})}),D=[`Playground`,`States`,`Matrix`],w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: {
    docs: {
      source: {
        type: "dynamic",
        transform: (_code: string, context: { args: FigmaButtonProps }) =>
          figmaCode(context.args),
      },
    },
  },
  render: (args) => figmaButton(args),
})`,...w.input.parameters?.docs?.source},description:{story:`Try any variant, size, content, icon and label.`,...w.input.parameters?.docs?.description}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  // disabled and invalid are columns here, so their Playground toggles are hidden and ignored.
  argTypes: {
    disabled: { table: { disable: true } },
    invalid: { table: { disable: true } },
  },
  parameters: {
    pseudo: {
      hover: '[data-figma-state="hover"]',
      focusVisible: '[data-figma-state="focus"]',
      active: '[data-figma-state="active"]',
    },
  },
  render: (args) => {
    const states: { name: string; props: ButtonStateProps }[] = [
      { name: "enabled", props: {} },
      { name: "hover", props: {} },
      { name: "focus", props: {} },
      { name: "active", props: {} },
      { name: "disabled", props: { disabled: true } },
      { name: "invalid", props: { "aria-invalid": true } },
    ];
    return (
      <div className="flex flex-wrap items-end gap-8">
        {states.map(({ name, props }) => (
          <div key={name} className="flex flex-col items-start gap-3">
            {figmaButton(
              { ...args, disabled: false, invalid: false },
              { ...props, "data-figma-state": name },
            )}
            <span className="font-mono text-xs text-muted-foreground">{name}</span>
          </div>
        ))}
      </div>
    );
  },
})`,...T.input.parameters?.docs?.source},description:{story:`Every supported state side by side, for the variant, size and content chosen
in the controls. Hover, focus and active are forced with the pseudo-states
add-on. Loading is not shown: the component has no such state (see GAPS.md).`,...T.input.parameters?.docs?.description}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="overflow-x-auto">
      <div
        className="grid w-max items-center gap-x-8 gap-y-6"
        style={{ gridTemplateColumns: \`max-content repeat(\${VARIANTS.length}, max-content)\` }}
      >
        <span />
        {VARIANTS.map((v) => (
          <span key={v} className="font-mono text-xs text-muted-foreground">
            {v}
          </span>
        ))}
        {SIZES.map((size) => {
          const iconSize = size.startsWith("icon");
          return (
            <div key={size} className="contents">
              <span className="font-mono text-xs text-muted-foreground">{size}</span>
              {VARIANTS.map((variant) => (
                <div key={variant}>
                  {variant === "link" && iconSize ? null : iconSize ? (
                    <Button variant={variant} size={size} aria-label="Button">
                      <Mail aria-hidden="true" />
                    </Button>
                  ) : (
                    <Button variant={variant} size={size}>
                      Button
                    </Button>
                  )}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  ),
})`,...E.input.parameters?.docs?.source},description:{story:`The full grid: variants across, sizes down, enabled state. The link variant
has no icon-size cells because Figma does not define them (see GAPS.md).`,...E.input.parameters?.docs?.description}}}})))()}O();export{E as Matrix,w as Playground,T as States,D as __namedExportsOrder,C as default};
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{s as t}from"./chunk-242VQQM5-CFA4nVzE.js";import{n,t as r}from"./preview-z2LTFNH9.js";import{n as i,t as a}from"./createLucideIcon-DR23FntS.js";import{n as o,t as s}from"./mail-T4q0QT9f.js";import{n as c,t as l}from"./button-xS91npZ9.js";var u,d;function f(){return(f=e((()=>{i(),(u={name:`loader-circle`,size:24,node:[[`path`,{d:`M21 12a9 9 0 1 1-6.219-8.56`,key:`13zald`}]],aliases:[`loader-2`]}).node,d=a(u)})))()}var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{f(),o(),r(),c(),p=t(),m=n.meta({id:`ui-base-button`,title:`ui/Button`,component:l,tags:[`autodocs`],argTypes:{variant:{control:`select`,options:[`default`,`destructive`,`outline`,`secondary`,`ghost`,`link`]},size:{control:`select`,options:[`default`,`xs`,`sm`,`lg`,`icon`,`icon-xs`,`icon-sm`,`icon-lg`],if:{arg:`variant`,neq:`link`}},children:{control:`text`},disabled:{control:`boolean`}},parameters:{docs:{description:{component:`Use a button for actions such as submitting a form or opening a dialog.

@summary Trigger an action with a text or icon button.`}},layout:`centered`},args:{variant:`default`,size:`default`,children:`Button`,disabled:!1}}),h=m.story(),g=m.story({render:e=>p.jsxs(l,{...e,children:[p.jsx(d,{"aria-hidden":`true`,className:`mr-2 h-4 w-4 animate-spin`}),`Saving…`]}),args:{variant:`outline`,"aria-busy":!0,disabled:!0}}),_=m.story({args:{variant:`secondary`,size:`icon`,"aria-label":`Open inbox`,children:p.jsx(s,{"aria-hidden":`true`})}}),v=m.story({args:{variant:`outline`}}),y=m.story({args:{variant:`ghost`}}),b=m.story({args:{variant:`secondary`}}),x=m.story({args:{variant:`destructive`}}),S=m.story({args:{variant:`link`}}),C=m.story({render:e=>p.jsxs(l,{...e,children:[p.jsx(s,{className:`mr-2 h-4 w-4`}),` Login with Email Button`]}),args:{...b.input.args}}),w=m.story({args:{size:`sm`}}),T=m.story({args:{size:`lg`}}),E=m.story({args:{variant:`secondary`,size:`icon-sm`,"aria-label":`Open inbox`,children:p.jsx(s,{"aria-hidden":`true`})}}),D=m.story({args:{variant:`secondary`,size:`icon-lg`,"aria-label":`Open inbox`,children:p.jsx(s,{"aria-hidden":`true`})}}),O=m.story({args:{disabled:!0}}),k=[`Default`,`Loading`,`Icon`,`Outline`,`Ghost`,`Secondary`,`Destructive`,`Link`,`WithIcon`,`Small`,`Large`,`IconSmall`,`IconLarge`,`Disabled`],h.input.parameters={...h.input.parameters,docs:{...h.input.parameters?.docs,source:{originalSource:`meta.story()`,...h.input.parameters?.docs?.source},description:{story:`The default form of the button, used for primary actions and commands.`,...h.input.parameters?.docs?.description}}},g.input.parameters={...g.input.parameters,docs:{...g.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Button {...args}>
      <Loader2 aria-hidden="true" className="mr-2 h-4 w-4 animate-spin" />
      Saving…
    </Button>
  ),
  args: {
    variant: "outline",
    "aria-busy": true,
    disabled: true,
  },
})`,...g.input.parameters?.docs?.source},description:{story:`Prevent repeat submissions and show progress while an action is pending.`,...g.input.parameters?.docs?.description}}},_.input.parameters={..._.input.parameters,docs:{..._.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    variant: "secondary",
    size: "icon",
    "aria-label": "Open inbox",
    children: <Mail aria-hidden="true" />,
  },
})`,..._.input.parameters?.docs?.source},description:{story:`When space is limited, give the icon-only button a name that describes the action.`,..._.input.parameters?.docs?.description}}},v.input.parameters={...v.input.parameters,docs:{...v.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    variant: "outline",
  },
})`,...v.input.parameters?.docs?.source},description:{story:"Use the `outline` button to reduce emphasis on secondary actions, such as\ncanceling or dismissing a dialog.",...v.input.parameters?.docs?.description}}},y.input.parameters={...y.input.parameters,docs:{...y.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    variant: "ghost",
  },
})`,...y.input.parameters?.docs?.source},description:{story:"Use the `ghost` button is minimalistic and subtle, for less intrusive\nactions.",...y.input.parameters?.docs?.description}}},b.input.parameters={...b.input.parameters,docs:{...b.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    variant: "secondary",
  },
})`,...b.input.parameters?.docs?.source},description:{story:"Use the `secondary` button to call for less emphasized actions, styled to\ncomplement the primary button while being less conspicuous.",...b.input.parameters?.docs?.description}}},x.input.parameters={...x.input.parameters,docs:{...x.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    variant: "destructive",
  },
})`,...x.input.parameters?.docs?.source},description:{story:"Use the `destructive` button to indicate errors, alerts, or the need for\nimmediate attention.",...x.input.parameters?.docs?.description}}},S.input.parameters={...S.input.parameters,docs:{...S.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    variant: "link",
  },
})`,...S.input.parameters?.docs?.source},description:{story:"Use the `link` button to reduce emphasis on tertiary actions, such as\nhyperlink or navigation, providing a text-only interactive element.",...S.input.parameters?.docs?.description}}},C.input.parameters={...C.input.parameters,docs:{...C.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Button {...args}>
      <Mail className="mr-2 h-4 w-4" /> Login with Email Button
    </Button>
  ),
  args: {
    ...Secondary.input.args,
  },
})`,...C.input.parameters?.docs?.source},description:{story:`Add an icon element to a button to enhance visual communication and
providing additional context for the action.`,...C.input.parameters?.docs?.description}}},w.input.parameters={...w.input.parameters,docs:{...w.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    size: "sm",
  },
})`,...w.input.parameters?.docs?.source},description:{story:"Use the `sm` size for a smaller button, suitable for interfaces needing\ncompact elements without sacrificing usability.",...w.input.parameters?.docs?.description}}},T.input.parameters={...T.input.parameters,docs:{...T.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    size: "lg",
  },
})`,...T.input.parameters?.docs?.source},description:{story:"Use the `lg` size for a larger button, offering better visibility and\neasier interaction for users.",...T.input.parameters?.docs?.description}}},E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    variant: "secondary",
    size: "icon-sm",
    "aria-label": "Open inbox",
    children: <Mail aria-hidden="true" />,
  },
})`,...E.input.parameters?.docs?.source},description:{story:"Use the `icon-sm` size for a smaller icon-only button.",...E.input.parameters?.docs?.description}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    variant: "secondary",
    size: "icon-lg",
    "aria-label": "Open inbox",
    children: <Mail aria-hidden="true" />,
  },
})`,...D.input.parameters?.docs?.source},description:{story:"Use the `icon-lg` size for a larger icon-only button.",...D.input.parameters?.docs?.description}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  args: {
    disabled: true,
  },
})`,...O.input.parameters?.docs?.source},description:{story:"Add the `disabled` prop to prevent interactions with the button.",...O.input.parameters?.docs?.description}}}})))()}A();export{h as Default,x as Destructive,O as Disabled,y as Ghost,_ as Icon,D as IconLarge,E as IconSmall,T as Large,S as Link,g as Loading,v as Outline,b as Secondary,w as Small,C as WithIcon,k as __namedExportsOrder,m as default};
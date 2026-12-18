import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-D_lY8FQD.js";import{s as n}from"./chunk-242VQQM5-CFA4nVzE.js";import{n as r,t as i}from"./preview-z2LTFNH9.js";import{n as a,t as o}from"./dist-C34Lbqgu.js";import{n as s,t as c}from"./createLucideIcon-DR23FntS.js";import{n as l,t as u}from"./button-xS91npZ9.js";var d,f;function p(){return(p=e((()=>{s(),(d={name:`bell-ring`,size:24,node:[[`path`,{d:`M10.268 21a2 2 0 0 0 3.464 0`,key:`vwvbt9`}],[`path`,{d:`M22 8c0-2.3-.8-4.3-2-6`,key:`5bb3ad`}],[`path`,{d:`M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326`,key:`11g9vi`}],[`path`,{d:`M4 2C2.8 3.7 2 5.7 2 8`,key:`tap9e0`}]]}).node,f=c(d)})))()}function m({className:e,size:t=`default`,...n}){return x.jsx(`div`,{"data-slot":`card`,"data-size":t,className:o(`group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-xl bg-card py-(--card-spacing) text-sm text-card-foreground ring-1 ring-foreground/10 [--card-spacing:--spacing(4)] has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:[--card-spacing:--spacing(3)] data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl`,e),...n})}function h({className:e,...t}){return x.jsx(`div`,{"data-slot":`card-header`,className:o(`group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)`,e),...t})}function g({className:e,...t}){return x.jsx(`div`,{"data-slot":`card-title`,className:o(`font-heading text-base leading-snug font-medium group-data-[size=sm]/card:text-sm`,e),...t})}function _({className:e,...t}){return x.jsx(`div`,{"data-slot":`card-description`,className:o(`text-sm text-muted-foreground`,e),...t})}function v({className:e,...t}){return x.jsx(`div`,{"data-slot":`card-action`,className:o(`col-start-2 row-span-2 row-start-1 self-start justify-self-end`,e),...t})}function y({className:e,...t}){return x.jsx(`div`,{"data-slot":`card-content`,className:o(`px-(--card-spacing)`,e),...t})}function b({className:e,...t}){return x.jsx(`div`,{"data-slot":`card-footer`,className:o(`flex items-center rounded-b-xl border-t bg-muted/50 p-(--card-spacing)`,e),...t})}var x;function S(){return(S=e((()=>{t(),a(),x=n()})))()}var C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{i(),p(),l(),S(),C=n(),w=[{title:`Your call has been confirmed.`,description:`1 hour ago`},{title:`You have a new message!`,description:`1 hour ago`},{title:`Your subscription is expiring soon!`,description:`2 hours ago`}],T=r.meta({id:`ui-base-card`,title:`ui/Card`,component:m,tags:[`autodocs`],argTypes:{},args:{className:`w-96`},parameters:{docs:{description:{component:`Displays a card with header, content, and footer.`}},layout:`centered`}}),E=T.story({render:e=>C.jsxs(m,{...e,children:[C.jsxs(h,{children:[C.jsx(g,{children:`Notifications`}),C.jsx(_,{children:`You have 3 unread messages.`})]}),C.jsx(y,{className:`grid gap-4`,children:w.map((e,t)=>C.jsxs(`div`,{className:`flex items-center gap-4`,children:[C.jsx(f,{className:`size-6`}),C.jsxs(`div`,{children:[C.jsx(`p`,{children:e.title}),C.jsx(`p`,{className:`text-foreground/60`,children:e.description})]})]},t))}),C.jsx(b,{children:C.jsx(u,{variant:`link`,children:`Close`})})]})}),D=T.story({render:e=>C.jsxs(m,{...e,children:[C.jsxs(h,{children:[C.jsx(g,{children:`Team Settings`}),C.jsx(_,{children:`Manage your team preferences`}),C.jsx(v,{children:C.jsx(u,{size:`sm`,variant:`outline`,children:`Edit`})})]}),C.jsx(y,{children:C.jsx(`p`,{children:`Configure team members, permissions, and notifications.`})}),C.jsxs(b,{children:[C.jsx(u,{variant:`ghost`,children:`Cancel`}),C.jsx(u,{className:`ml-auto`,children:`Save Changes`})]})]})}),O=T.story({render:e=>C.jsx(m,{...e,children:C.jsx(y,{children:C.jsx(`p`,{className:`text-sm`,children:`This is a minimal card with only content. Perfect for displaying simple information without the need for a header or footer.`})})})}),k=T.story({render:e=>C.jsx(m,{...e,children:C.jsxs(h,{children:[C.jsx(g,{children:`Quick Stats`}),C.jsx(_,{children:`Your account summary at a glance. Click for details.`})]})})}),A=[`Default`,`WithCardAction`,`MinimalCard`,`HeaderOnly`],E.input.parameters={...E.input.parameters,docs:{...E.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>You have 3 unread messages.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {notifications.map((notification, index) => (
          <div key={index} className="flex items-center gap-4">
            <BellRing className="size-6" />
            <div>
              <p>{notification.title}</p>
              <p className="text-foreground/60">{notification.description}</p>
            </div>
          </div>
        ))}
      </CardContent>
      <CardFooter>
        <Button variant="link">Close</Button>
      </CardFooter>
    </Card>
  ),
})`,...E.input.parameters?.docs?.source},description:{story:`The default form of the card.`,...E.input.parameters?.docs?.description}}},D.input.parameters={...D.input.parameters,docs:{...D.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Team Settings</CardTitle>
        <CardDescription>Manage your team preferences</CardDescription>
        <CardAction>
          <Button size="sm" variant="outline">
            Edit
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p>Configure team members, permissions, and notifications.</p>
      </CardContent>
      <CardFooter>
        <Button variant="ghost">Cancel</Button>
        <Button className="ml-auto">Save Changes</Button>
      </CardFooter>
    </Card>
  ),
})`,...D.input.parameters?.docs?.source},description:{story:"Use the `CardAction` component to add interactive elements in the header.",...D.input.parameters?.docs?.description}}},O.input.parameters={...O.input.parameters,docs:{...O.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Card {...args}>
      <CardContent>
        <p className="text-sm">
          This is a minimal card with only content. Perfect for displaying
          simple information without the need for a header or footer.
        </p>
      </CardContent>
    </Card>
  ),
})`,...O.input.parameters?.docs?.source},description:{story:`A minimal card with only content, no header or footer.`,...O.input.parameters?.docs?.description}}},k.input.parameters={...k.input.parameters,docs:{...k.input.parameters?.docs,source:{originalSource:`meta.story({
  render: (args) => (
    <Card {...args}>
      <CardHeader>
        <CardTitle>Quick Stats</CardTitle>
        <CardDescription>
          Your account summary at a glance. Click for details.
        </CardDescription>
      </CardHeader>
    </Card>
  ),
})`,...k.input.parameters?.docs?.source},description:{story:`A card with only a header section, no content or footer.`,...k.input.parameters?.docs?.description}}}})))()}j();export{E as Default,k as HeaderOnly,O as MinimalCard,D as WithCardAction,A as __namedExportsOrder,T as default};
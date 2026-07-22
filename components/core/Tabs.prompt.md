The Menu · Grocery · Prep underline tab bar. One active tab (green underline + ink text); the rest faint. Never stack a second nav row above it.

```jsx
<Tabs tabs={[{value:'menu',label:'Menu'},{value:'grocery',label:'Spesa'},{value:'prep',label:'Prep'}]}
  value={tab} onChange={setTab} uppercase />
```

`uppercase` gives the wide-tracked 3px-underline planner style; omit for the title-case recipe style.

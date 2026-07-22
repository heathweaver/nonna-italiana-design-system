Two/three-option segmented control. The canonical use is the IT/EN switch that flips the whole recipe.

```jsx
<SegmentedToggle
  options={[{value:'it',label:'IT'},{value:'en',label:'EN'}]}
  value={lang} onChange={setLang} />
```

Active segment is green-filled white text; inactive is white with muted text. Keep to 2–3 short options.

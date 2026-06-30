The signature Flowdeck control. Shown on Doing-column cards / the drawer. Turning one on must clear any previous NOW (one per board). Use `compact` on tight card footers.

```jsx
<NowToggle active={isNow} onClick={() => setNow(card.id)} />
<NowToggle compact size="xs" active={isNow} onClick={toggle} />   {/* "◉ NOW" */}
<NowToggle label="집중" labelActive="집중 중" active={isNow} onClick={toggle} />
```

This is the one place Focus-red is an interactive accent — keep it to a single active toggle per board. Sizes `xs | sm | md`.

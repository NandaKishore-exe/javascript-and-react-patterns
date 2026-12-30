# Module Pattern

## What is the Module Pattern?

- A JavaScript module is a file that contains JavaScript code.
- Modules help split code into separate, reusable files.
- We can export functions or values from one file and import them into another.
- Anything that is not exported stays private to that module.

## Example

### math.js

```javascript
export function sum(a, b) {
    return a + b;
}

export function subtract(a, b) {
    return a - b;
}

export function divide(a, b) {
    return a / b;
}

export function multiply(a, b) {
    return a * b;
}
```

- `export` makes a function available to other modules.

### index.js

```javascript
import { sum, subtract, divide, multiply } from './math.js';

console.log(sum(10, 10));
```

- `import` is used to access exported functions.
- Curly braces are used here because these are named exports.
- `./math.js` refers to the file in the same folder.

Output:

```text
20
```

## Using modules in the browser

In `index.html`:

```html
<script type="module" src="./index.js"></script>
```

- Add `type="module"` to tell the browser to treat `index.js` as a JavaScript module.
- We only need to load `index.js`; it imports `math.js` itself.
- `console.log()` output appears in the browser DevTools Console, not on the webpage.

## Using modules in Node.js

Add this to `package.json`:

```json
{
    "type": "module"
}
```

Then run:

```bash
node index.js
```

Output:

```text
20
```

## Browser vs. Node.js

| Browser | Node.js |
|---|---|
| Use `type="module"` in the HTML script tag. | Use `"type": "module"` in `package.json`. |

## Error I encountered

**Error:**

```text
Uncaught SyntaxError: Cannot use import statement outside a module
```

**Reason:** `index.js` was loaded as a regular script, even though it contains an `import` statement.

**Fix:** Load `index.js` as a module:

```html
<script type="module" src="./index.js"></script>
```

## Quick Revision

- `export` makes functions or values available to other files.
- `import` brings exported functions or values into a file.
- Non-exported values stay private to their module.
- Browser: use `type="module"`.
- Node.js: use `"type": "module"` in `package.json`.
- Browser console output can be seen in DevTools → Console.

## Reference

[JavaScript Patterns – Module Pattern](https://javascriptpatterns.vercel.app/patterns/design-patterns/module-pattern)

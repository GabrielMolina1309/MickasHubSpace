# MickasHubSpace
Te hice esta pagina para que te pueda hacer varios programas para ti con mucho amor <3

# Retro pages: how to customize

## 1. Add a background
**Your own image (recommended, it can't disappear like a web link).**
Put it in `src/retro/fondos/` (create the folder), for example `stars.png`. In your page:

```jsx
import stars from '../../retro/fondos/stars.png'

<RetroPage theme="myspacePink" overrides={{ wallpaper: stars }}>
```

**A web link:** `overrides={{ wallpaper: 'https://site.com/image.jpg' }}`. Use a direct image link starting with https.

**Tiled pattern or one big photo?**
| Look | Settings |
|---|---|
| Repeating pattern | `wallpaperRepeat: 'repeat'` |
| Photo filling the screen | `wallpaperSize: 'cover', wallpaperRepeat: 'no-repeat', wallpaperPosition: 'center'` |
| Sticker in a corner | `wallpaperSize: '300px', wallpaperRepeat: 'no-repeat', wallpaperPosition: 'bottom right'` |
| No image, just color | `wallpaper: '', page: '#330044'` |

## 2. All options
| Option | Changes | Example |
|---|---|---|
| `wallpaper` | page image | `stars` or a link |
| `wallpaperRepeat` | tiling | `'repeat-x'` |
| `wallpaperPosition` | placement | `'top center'` |
| `wallpaperSize` | image size | `'cover'` |
| `page` | page color behind the image | `'#000'` |
| `box` | box background | `'rgba(0,0,0,.6)'` (see-through) |
| `text` | text color | `'#fff'` |
| `title` | box titles | `'orange'` |
| `link` / `hover` | link colors | `'cyan'` / `'yellow'` |
| `border` | box border | `'3px dashed lime'` |
| `frame` | border around the page | `'12px groove #ee2288'` |
| `font` | typeface | `"'Comic Sans MS', cursive"` |
| `size` | text size | `'18px'` |
| `credit` | link at the bottom | `null` to hide |

## 3. One page or a reusable theme
`overrides` changes one page. To reuse a look, add it to `themes.js`:

```js
  stars: {
    wallpaper: 'https://site.com/stars.gif',
    page: '#000', box: 'rgba(0,0,0,.7)', text: '#fff', link: '#9cf',
  },
```
Then use `<RetroPage theme="stars">`. For your own image, `import` it at the top of `themes.js`.

## 4. Building blocks
- `<Columns>` with `<Column>` inside: side by side, stacked on phones
- `<Box title="...">`: anything inside, including text and images
- `<NavLinks links={[{ label: 'Home', href: '#/' }]} />`
- `<ContactBox name="Tom" links={[...]} />`

## 5. New page
1. Copy `src/apps/testLayout/MySpaceTest.jsx` and rename the file and function.
2. Add an entry in `src/apps.js` with a new `id`, pointing to your file.
3. Open `#/your-id`.

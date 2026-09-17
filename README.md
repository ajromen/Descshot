# Descshot

Cross platform configurable Screenshot, OCR, WebSearch utility.



## CLI commands
* `descshot --set-wallpaper [path]` - changes the app colors based on the given wallpaper
* `descshot --reload` - reloads config if app is in single instance mode

## Hyprland layer rule

Add to the bottom of `~/.config/hypr/hyprland/rules.lua`:

```lua
hl.layer_rule({ match = { namespace = "descshot" }, animation = "fade" })   
```

> Change `animation` to anything you want, e.g. `animation="popin 80%"`

# Development

Build the app

```
npm run tauri build
```

Run in dev mode

```
npm run tauri dev
```

## Windows

Install dependencies:
```cmd
choco install llvm -y
```

## Debug

To build with debug mode run:

``` shell
npm run tauri:build-dev
```

## Additional scripts

* `npm run tauri:float`/`tauri dev -- --features force_float` - runs app in floating window (uses normal gtk window not
  gtk_layer_shell for wlroots)
* `npm run tauri:settings`/`tauri dev -- --features force_settings` - run settings in dev mode 
* `npm run tauri:build-dev-fast` - like `tauri:build-dev` with `--debug` flag

## Change material icon set

Run in `public/fonts/` after changing `icons.txt`:

``` shell
  pyftsubset MaterialSymbolsRounded.woff2 \                             
  --text-file=icons.txt \
  --layout-features='*' \
  --flavor=woff2 \
  --output-file=MaterialSymbolsRounded-subset.woff2
```

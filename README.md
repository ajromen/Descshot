# Descshot
Cross platform configurable Screenshot, OCR, WebSearch utility. 



## Hyprland layer rule

Add to the bottom of `~/.config/hypr/hyprland/rules.lua`:

```lua
hl.layer_rule({ match = { namespace = "descshot" }, animation = "fade" })   
```
> Change `animation` to anything you like, e.g. `animation="popin 80%"`



# Development

Build the app
```
npm run tauri build
```

Run in dev mode
```
npm run tauri dev
```



## Debug
To build with debug mode run:
```bash
npm run tauri build -- --debug

#or

npm run tauri:build-dev
```

## Additional scripts

* `npm run tauri:prod`/`tauri dev -- --features force_prod` - disables dev features 
* `npm run tauri:float`/`tauri dev -- --features force_float` - runs app in floating window (uses normal gtk window not gtk_layer_shell)


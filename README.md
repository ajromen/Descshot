# Descshot
Cross platform configurable Screenshot, OCR, WebSearch utility. 



## Hyprland layer rule

Add to the bottom of `~/.config/hypr/hyprland/rules.lua`:

```lua
hl.layer_rule({ match = { namespace = "descshot" }, animation = "popin 80%" })   
```
> Change `animation` to anything you like, e.g. `animation="none"`

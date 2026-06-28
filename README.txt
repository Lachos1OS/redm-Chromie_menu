````markdown
# 🎯 chromie_menu

> A lightweight, modern, and developer-friendly menu resource for **RedM**.

`chromie_menu` provides a clean NUI menu with support for pagination, search, notifications, icons, badges, disabled options, and simple Lua callbacks.

---

## ✨ Features

- 🎨 Modern responsive UI
- 🔍 Searchable menus
- 📄 Automatic pagination
- ⭐ FontAwesome icon support
- 🏷️ Badge support
- 🚫 Disabled options
- ⚠️ Danger (destructive) options
- 🔔 Built-in notifications
- 📞 Simple callback system
- ⚡ Easy export-based API

---

# 📦 Installation

1. Place **chromie_menu** into your `resources` folder.

2. Add it to your `server.cfg`

```cfg
ensure chromie_menu
ensure your_resource
````

> **Important**
>
> Any resource using `chromie_menu` must start **after** it.

---

# 🚀 Opening a Menu

```lua
exports.chromie_menu:openMenu({

    title = "Police Menu",
    subtitle = "Officer Actions",
    icon = "fas fa-shield",

    searchable = true,
    pageSize = 8,

    options = {

        {
            id = "cuff",
            label = "Cuff Player",
            description = "Handcuff the nearest player",
            icon = "fas fa-handcuffs"
        },

        {
            id = "escort",
            label = "Escort Player",
            description = "Escort the nearest player",
            icon = "fas fa-person-walking"
        }

    },

    onSelect = function(id, option)

        if id == "cuff" then
            print("Cuff selected")
        elseif id == "escort" then
            print("Escort selected")
        end

    end,

    onClose = function()
        print("Menu Closed")
    end

})
```

---

# 📚 API

## Open Menu

```lua
exports.chromie_menu:openMenu(data)
```

### Parameters

| Property   | Type     | Description                       |
| ---------- | -------- | --------------------------------- |
| title      | string   | Menu title                        |
| subtitle   | string   | Optional subtitle                 |
| icon       | string   | FontAwesome icon                  |
| options    | table    | Menu options                      |
| searchable | boolean  | Enable search bar                 |
| pageSize   | number   | Options per page                  |
| onSelect   | function | Called when an option is selected |
| onClose    | function | Called when the menu closes       |

---

## Close Menu

```lua
exports.chromie_menu:closeMenu()
```

Closes the currently open menu.

---

## Notifications

```lua
exports.chromie_menu:notify({
    type = "success",
    message = "Player revived!",
    duration = 4000
})
```

### Notification Types

```lua
success
error
warning
info
```

---

# 📋 Menu Options

Each option supports the following properties.

```lua
{
    id = "example",

    label = "Example Option",

    description = "Optional description",

    icon = "fas fa-star",

    badge = "NEW",

    badgeColor = "gold",

    disabled = false,

    danger = false,

    arrow = true
}
```

---

## Option Reference

| Property    | Description                      |
| ----------- | -------------------------------- |
| id          | Unique identifier                |
| label       | Display text                     |
| description | Smaller text beneath label       |
| icon        | FontAwesome icon                 |
| badge       | Badge text                       |
| badgeColor  | `gold`, `green`, `red`, `purple` |
| disabled    | Prevents selection               |
| danger      | Highlights option in red         |
| arrow       | Displays submenu arrow           |

---

# 🔍 Search

Enable searching by setting

```lua
searchable = true
```

The search automatically filters menu options by

* Label
* Description

---

# 📄 Pagination

Pagination is automatic.

Simply choose how many options each page should display.

```lua
pageSize = 8
```

---

# 🏷️ Badges

Available badge colours

```
gold
green
red
purple
```

Example

```lua
{
    badge = "NEW",
    badgeColor = "green"
}
```

---

# 🚫 Disabled Option

```lua
{
    id = "comingsoon",

    label = "Bank Robbery",

    disabled = true
}
```

---

# ⚠️ Danger Option

Perfect for destructive actions.

```lua
{
    id = "delete",

    label = "Delete Character",

    danger = true
}
```

---

# 🔔 Notification Examples

### Success

```lua
exports.chromie_menu:notify({
    type = "success",
    message = "Character Saved!"
})
```

### Error

```lua
exports.chromie_menu:notify({
    type = "error",
    message = "You don't have permission."
})
```

### Warning

```lua
exports.chromie_menu:notify({
    type = "warning",
    message = "Low Health!"
})
```

### Info

```lua
exports.chromie_menu:notify({
    type = "info",
    message = "Welcome!"
})
```

---

# 💡 Tips

* Always give every option a unique `id`.
* Enable search for large menus.
* Pagination is handled automatically.
* Use badges to highlight important options.
* Use danger options for delete/reset actions.

---

# ❓ FAQ

### Does the menu support submenus?

Yes.

Use the callback system to open another menu when an option is selected.

---

### Can I disable options?

Yes.

```lua
disabled = true
```

---

### Can I hide the arrow?

Yes.

```lua
arrow = false
```

---

### Can I change how many options appear per page?

Yes.

```lua
pageSize = 8
```

---

# ❤️ Credits

Created by **Chromie Development**

Built for the RedM community.

---

# 📜 License

Feel free to use this resource in your own projects.

Please do not re-upload or redistribute it without permission.

```
```

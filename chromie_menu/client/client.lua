--[[
    chromie_menu — Client API
    
    Usage from any script:
    
    exports.chromie_menu:openMenu({
        title       = 'Menu Title',
        subtitle    = 'Optional subtitle',
        icon        = 'fas fa-gavel',       -- optional FontAwesome icon class
        options     = {
            {
                id          = 'unique_id',
                label       = 'Option Label',
                description = 'Optional description text',
                icon        = 'fas fa-star',  -- optional per-option icon
                badge       = 'NEW',          -- optional badge text
                badgeColor  = 'gold',         -- 'gold' | 'red' | 'green' | 'purple'
                disabled    = false,          -- greyed out and unclickable
                danger      = false,          -- red highlight for destructive actions
                arrow       = true,           -- show arrow (for submenus)
            },
        },
        onSelect    = function(id, option) end,  -- called when option selected
        onClose     = function() end,            -- called when menu closed
        -- Pagination
        pageSize    = 8,   -- options per page (default 8)
        -- Search
        searchable  = false, -- show search bar
    })
    
    exports.chromie_menu:closeMenu()
    
    exports.chromie_menu:notify({
        type    = 'success',  -- 'success' | 'error' | 'info' | 'warning'
        message = 'Text here',
        duration = 4000,
    })
]]

local currentCallback = nil
local closeCallback   = nil
local isOpen          = false

-- ─── OPEN MENU ───────────────────────────────────────────

local function openMenu(data)
    if not data or not data.options then return end

    currentCallback = data.onSelect
    closeCallback   = data.onClose
    isOpen          = true

    SetNuiFocus(true, true)
    SendNUIMessage({
        action = 'openMenu',
        data   = {
            title      = data.title or 'Menu',
            subtitle   = data.subtitle or nil,
            icon       = data.icon or nil,
            options    = data.options,
            pageSize   = data.pageSize or 8,
            searchable = data.searchable or false,
        }
    })
end

-- ─── CLOSE MENU ──────────────────────────────────────────

local function closeMenu()
    isOpen = false
    SetNuiFocus(false, false)
    SendNUIMessage({ action = 'closeMenu' })
    if closeCallback then
        closeCallback()
        closeCallback = nil
    end
    currentCallback = nil
end

-- ─── NOTIFY ──────────────────────────────────────────────

local function notify(data)
    SendNUIMessage({
        action = 'notify',
        data   = {
            type     = data.type or 'info',
            message  = data.message or '',
            duration = data.duration or 4000,
        }
    })
end

-- ─── NUI CALLBACKS ───────────────────────────────────────

RegisterNUICallback('select', function(data, cb)
    cb('ok')
    if currentCallback and data.id then
        currentCallback(data.id, data.option)
    end
end)

RegisterNUICallback('close', function(_, cb)
    cb('ok')
    closeMenu()
end)

-- ─── EXPORTS ─────────────────────────────────────────────

exports('openMenu',  openMenu)
exports('closeMenu', closeMenu)
exports('notify',    notify)

-- ─── ESC TO CLOSE ────────────────────────────────────────

CreateThread(function()
    while true do
        Wait(0)
        if isOpen and IsControlJustPressed(0, 0xC4973EAD) then
            closeMenu()
        end
    end
end)

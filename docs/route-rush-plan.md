# ROUTE: rush + automate-first (2026-12-09)

## Tim's words (verbatim)
"I'm thinking about the idea of rushing something specific that's potentially big because it gives such a huge advantage if you do. This might be rushing a gold farm to have golden apples your default food, obsidian farm, etc.
I'm also thinking about certain steps or tasks that should never be completed, or only completed like once and then you build a farm. This is like getting a single shulker and immediately bringing it back for a shulker farm, never pening cows and going straight to a automatic cow farm, going straight into automatic wheet farm early, building iron farm and never actually mineing iron, getting maxed villigers before ever mineing diamond so you instantly get cheap diamond tools/armour and more. In these cases the automatic version is simple enough you don't need to ever manually farm it, or it's just more efficient. Rushing the nether for potions or wither skulls and end for wither,shulker, flgiht, etc."

Status: BUILT 2026-12-09 (route.json). Facts looked up on minecraft.wiki 2026-12-09; trades from `farms/trades.json` (Java 26.3, from the wiki Trading page).

## Verdicts

| Idea | Verdict | Key facts (source) | Route change |
|---|---|---|---|
| Gold farm → golden apples as default food | **Adopt changed: golden carrots** | Golden carrot: 6 hunger, 14.4 saturation, 8 gold *nuggets* + 1 carrot ([Golden Carrot](https://minecraft.wiki/w/Golden_Carrot)). Golden apple: 4 hunger, 9.6 saturation, 8 gold *ingots* + 1 apple ([Golden Apple](https://minecraft.wiki/w/Golden_Apple)) = 9× the gold for less food. Apples: 0.5% from oak/dark oak leaves, or farmer (apprentice) 4 for 1 emerald ([Apple](https://minecraft.wiki/w/Apple)). Golden apples still matter: one cures a zombie villager (with Weakness) ([Zombie Villager](https://minecraft.wiki/w/Zombie_Villager)); Absorption I 2:00 + Regeneration II 0:05 for fights | New step after the gold farm: golden carrots = food. Carrots come from the villager farm. Golden apples used for zombie cures |
| Rush the gold farm | **Adopt** (already early) | Gold farm needs: Nether roof (1 pearl), 1 turtle egg, 54 obsidian, 96 glass, a Looting sword for full rate (farm 19 record). Turtle eggs only drop with **Silk Touch** ([Turtle Egg](https://minecraft.wiki/w/Turtle_Egg)) → librarian book first. 0→30 levels in about 1 minute (farm 19) | Gold farm stays the Nether centrepiece; it now also feeds golden carrots, cures, cleric levels (3 gold → 1 emerald) and the pumpkin farm's powered rails |
| Rush the obsidian farm | **Adopt** (#42 → right after the dragon) | Needs 3 wither skeleton skulls once, End portal, snow golem, ~135 iron (farm 8). Platform rebuilds whenever an entity enters the End through the portal ([Obsidian platform](https://minecraft.wiki/w/Obsidian_platform)). Wiki says nothing about the dragon; the wither attacks every non-undead mob ([Wither](https://minecraft.wiki/w/Wither)), so it is built after the dragon dies (NOT verified whether it works with the dragon alive) | Wither skeleton farm moved before the End so the 3 skulls are ready; obsidian farm is the first build after the dragon |
| Nether rush: potions, wither skulls | **Adopt** | Skull drop 2.5%, 5.5% with Looting III ([Wither Skeleton Skull](https://minecraft.wiki/w/Wither_Skeleton_Skull)) → farm, not hand-killing. Weakness = fermented spider eye + water bottle, splash = + gunpowder ([Potion of Weakness](https://minecraft.wiki/w/Potion_of_Weakness)); fire resistance = awkward potion + magma cream ([Potion of Fire Resistance](https://minecraft.wiki/w/Potion_of_Fire_Resistance)) | New brewing step after blazes. Wither skeleton farm moved from after the End to right after the gold farm (same roof portal, turtle eggs and Looting sword) |
| End rush: shulker, flight, wither | **Adopt** | Gateways appear when the dragon dies; get in by throwing an ender pearl ([End gateway](https://minecraft.wiki/w/End_gateway)). Elytra only from End ships ([Elytra](https://minecraft.wiki/w/Elytra)). "End for wither" read as: the End hosts the obsidian-farm wither and the wither rose farm | End order: dragon → obsidian farm → gateway → elytra + one shulker → shulker farm |
| One shulker → shulker farm (no shell raiding) | **Adopt** | Push a boat/minecart into a shulker to board it; in Java a shulker in a boat or minecart passes through End gateways ([Shulker](https://minecraft.wiki/w/Shulker)). Duplication: shulker hit by a shulker bullet (same page). Farm 15 walls take any solid block (1,445; cobble works), 377 obsidian, 24 snow golems | "Raid End cities for shells" removed; now "grab the elytra, bring one shulker back in a boat"; shulker farm moved from #49 to right after it |
| No cow pen → automatic cow farm | **Adopt changed** | Java animals only breed when a **player** feeds them; 2 adult cows, wheat, 5 min cooldown, 20 min to grow ([Breeding](https://minecraft.wiki/w/Breeding)). So no cow farm is fully automatic; farm 205 (breeder + lava cooker) is the best: you only tap wheat on cows, it cooks and collects | "Fence a cow pen" removed; "Build the auto cow farm" (205) with village hay. Its 4 dispensers need bows: bought from a fletcher (2 emeralds, trades.json) |
| Automatic wheat early | **Adopt changed** | Farmers tend wheat, carrots, potatoes, beetroot, share wheat over half a stack and turn wheat into bread at a composter ([Villager](https://minecraft.wiki/w/Villager)). The tested design in our record (203) is carrots/potatoes. Carrots matter more: villager breeding, golden carrots, farmer trades. Wheat is only for cow breeding | "Plant a 9x9 wheat farm" removed; villager crop farm (203) early with a wheat row for the cows. NOT verified: wheat rate from a villager farm |
| Iron farm, never mine iron | **Adopt** (already) | Day-1 iron farm is step 2 | No change; selling its iron also levels the smiths |
| Max smith villagers before mining diamonds | **Adopt** (and cut diamond mining) | Default 26.3 trades (trades.json): toolsmith expert axe 17-31 / shovel 10-24, master **pickaxe 18-32**; weaponsmith expert axe, master **sword 13-27**; armorer expert leggings 19-33, boots 13-27, master helmet 13-27, chestplate 21-35 (all enchanted, emeralds only). Levelling needs no diamonds (iron, coal, flint, lava bucket trades). **Experimental** Villager Trade Rebalance armorers also want 2-4 diamonds per piece; toolsmith/weaponsmith unchanged | New step "level smiths to master". "Branch-mine at Y −58" removed: diamonds come from smiths, redstone (2/emerald) and lapis (1/emerald) from a cleric. Enchanting table removed: it needs 2 diamonds, and librarians sell every enchantment except Soul Speed, Swift Sneak, Wind Burst (trades.json) → anvil + books |

## Extra cases added (not in Tim's list)
- **Auto pumpkins early** (do-once): carved pumpkins are needed for snow golems (obsidian farm 1, shulker farm 24, wither rose 64), golems and bartering (128). Pumpkin farm 212 moved from #43 to right after the gold farm (needs 40 quartz + 24 gold).
- **Never mine redstone/lapis**: cleric sells them (above).
- **No enchanting table**: books + anvil (above).
- Kept as before: glass bought from librarians, snow golem → snow farm, name tags crafted.

## Removed steps (not silent)
- "Fence a cow pen, feed it the village hay" → replaced by the auto cow farm.
- "Plant a 9x9 wheat farm once the hay is gone" → replaced by the villager crop farm.
- "Branch-mine at Y −58" → smiths + cleric.
- "Set up enchanting (15 bookshelves)" → "Anvil on bought books".
- "Raid End cities: elytra, shulker shells" → "Grab the elytra, bring one shulker back".

## New order (48 steps, was 46)
Start: village base · day-1 iron · trading hall · sell iron to smiths · auto cow farm · sugar cane · reroll librarians · level smiths to master · villager crop farm
Deep mining: obsidian at lava pools (bought pick) · Nether portal + quartz · cobble farm · spruce · mob farm · anvil books
Nether: fortress · blazes + pearls · brew weakness + fire res · roof portal · turtles · glass · **gold farm** · **golden carrots** · zombie cures · **auto pumpkins** · furnace array · **wither skeleton farm** · cleric pearls
End: stronghold · dragon · snow golem farm · **obsidian farm** · gateway · elytra + **one shulker** · **shulker farm** · wither cage · Haste beacon · bamboo · tree farm · bartering · wither rose · sculk sensor · ominous bottles · raid farm · max iron · bulk glass · magma · max gold

## NOT verified
- Obsidian farm with the dragon still alive (built after it, so it doesn't matter for the route).
- Wheat output of a villager farm (design 203 is shown with carrots/potatoes).
- Emerald totals for the smiths in real play (ranges from trades.json, before cure discounts).

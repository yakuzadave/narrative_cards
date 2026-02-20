# Narrative Cards — App Diagram

This document is a **human-friendly** wrapper around the tool-friendly raw Mermaid source:

- Source: `.codeviz/Untitled 1/Unnamed-CodeViz-Diagram.md`

```mermaid
%% Narrative Cards — App Diagram (Expanded)
%% NOTE: This file is intentionally raw Mermaid (no markdown header/fence)
%% so tools that auto-detect diagram type can recognize it.

graph TD

    %% External runtime
    web_browser["**Web Browser**<br>[External]"]
    local_storage["**localStorage**<br>[Browser API]<br>Key: `noir-narrative-game`"]

    subgraph narrative_cards_app["**Narrative Cards Application**"]
        subgraph spa["**Single Page Application (React + Vite)**"]

            %% Entry + shell
            main_entry["**Entry Point**<br>src/main.tsx `ReactDOM.createRoot(...)`"]
            app_shell["**App Shell / Providers / Routes**<br>src/App.tsx `function App()`"]

            %% Providers
            subgraph providers["**App Providers**"]
                react_query["TanStack React Query<br>`QueryClientProvider`"]
                tooltip_provider["Tooltip Provider<br>src/components/ui/tooltip.tsx"]
                toast_system["Toast Systems<br>src/components/ui/toaster.tsx + sonner.tsx"]
                toast_hook["Toast Hook<br>src/hooks/use-toast.ts"]
            end

            %% Routing
            subgraph routing["**Routing (react-router-dom)**"]
                routes["Routes<br>src/App.tsx"]
                index_route["Index Route<br>src/pages/Index.tsx `Index`"]
                not_found["NotFound Route<br>src/pages/NotFound.tsx"]
            end

            %% Phase router + screens
            subgraph phase_router["**Phase Router + Screens**"]
                phase_switch["Phase Switch<br>`switch(gameState.phase)`"]
                setup_screen["SetupScreen<br>src/components/screens/SetupScreen.tsx"]
                draft_screen["DraftScreen<br>src/components/screens/DraftScreen.tsx"]
                gameplay_screen["GameplayScreen<br>src/components/screens/GameplayScreen.tsx"]
                scoring_screen["ScoringScreen<br>src/components/screens/ScoringScreen.tsx"]
                end_screen["EndScreen<br>src/components/screens/EndScreen.tsx"]
            end

            %% Game widgets (GameplayScreen composition)
            subgraph game_widgets["**Game Widgets (UI)**"]
                player_hand["PlayerHand<br>src/components/game/PlayerHand.tsx"]
                game_card["GameCard<br>src/components/game/GameCard.tsx"]
                play_card_modal["PlayCardModal<br>src/components/game/PlayCardModal.tsx<br>(targets + narration + Choose options)"]
                facts_list["FactsList<br>src/components/game/FactsList.tsx"]
                scene_log["SceneLog<br>src/components/game/SceneLog.tsx"]
                meter["Meter<br>src/components/game/Meter.tsx"]
                rules_modal["RulesModal<br>src/components/game/RulesModal.tsx"]
                contradiction_modal["ContradictionModal<br>src/components/game/ContradictionModal.tsx"]
            end

            %% State + rules + content
            subgraph game_rules["**Game Rules + State**"]
                use_game_state["useGameState Hook<br>src/hooks/useGameState.ts"]
                game_types["Types + Initial State<br>src/types/gameTypes.ts"]
                game_content["Genre Packs / Cards / Prompts<br>src/data/gameContent.ts"]
            end

            %% Shared UI + utils
            ui_primitives["**UI Primitives (shadcn/Radix)**<br>src/components/ui/*"]
            utils_cn["**Utilities**<br>src/lib/utils.ts `cn`"]

            %% High-level wiring
            web_browser -->|"runs"| main_entry
            main_entry -->|"mounts"| app_shell

            app_shell -->|"wraps with"| react_query
            app_shell -->|"wraps with"| tooltip_provider
            app_shell -->|"renders"| toast_system
            toast_system -->|"uses"| toast_hook

            app_shell -->|"defines"| routes
            routes -->|"/"| index_route
            routes -->|"*"| not_found

            index_route -->|"runs"| use_game_state
            index_route -->|"renders"| phase_switch

            phase_switch --> setup_screen
            phase_switch --> draft_screen
            phase_switch --> gameplay_screen
            phase_switch --> scoring_screen
            phase_switch --> end_screen

            setup_screen -->|"actions"| use_game_state
            draft_screen -->|"actions"| use_game_state
            gameplay_screen -->|"actions"| use_game_state
            scoring_screen -->|"actions"| use_game_state
            end_screen -->|"actions"| use_game_state

            gameplay_screen -->|"composes"| player_hand
            gameplay_screen -->|"composes"| facts_list
            gameplay_screen -->|"composes"| scene_log
            gameplay_screen -->|"composes"| meter
            gameplay_screen -->|"opens"| play_card_modal
            gameplay_screen -->|"opens"| rules_modal
            gameplay_screen -->|"opens"| contradiction_modal

            player_hand -->|"renders"| game_card
            play_card_modal -->|"confirm play"| use_game_state

            use_game_state -->|"uses"| game_types
            use_game_state -->|"loads pack"| game_content
            use_game_state -->|"persist / hydrate"| local_storage

            setup_screen --> ui_primitives
            draft_screen --> ui_primitives
            gameplay_screen --> ui_primitives
            scoring_screen --> ui_primitives
            end_screen --> ui_primitives

            game_widgets -->|"use"| ui_primitives
            game_widgets -->|"use"| utils_cn

            %% Expansion 1: Phase state machine (explicit)
            subgraph phase_state_machine["**Phase State Machine (explicit)**"]
                st_setup["setup"]
                st_draft["draft"]
                st_play["play"]
                st_scene_end["scene-end"]
                st_scoring["scoring"]
                st_end["end"]
            end

            st_setup -->|"setupPlayers(names, genre)"| st_draft
            st_draft -->|"startGame()"| st_play
            st_play -->|"all players played"| st_scene_end
            st_scene_end -->|"nextScene() (scene < 9)"| st_play
            st_scene_end -->|"nextScene() (scene >= 9)"| st_scoring
            st_scoring -->|"finishScoring()"| st_end
            st_end -->|"resetGame()"| st_setup

            %% Link phases to screens
            st_setup -.-> setup_screen
            st_draft -.-> draft_screen
            st_play -.-> gameplay_screen
            st_scene_end -.-> gameplay_screen
            st_scoring -.-> scoring_screen
            st_end -.-> end_screen

            %% Expansion 2: Play-card transaction (zoom-in)
            subgraph play_card_transaction["**Play Card Transaction (zoom-in)**"]
                ui_click["Player clicks a card in hand"]
                modal_collect["PlayCardModal collects inputs\n- targetFactId?\n- narrationText?\n- chosenEffect? (Choose:) "]
                call_action["GameplayScreen calls\n`onPlayCard(playerId, cardId, targetFactId?, narrationText?, chosenEffect?)`"]
                apply_rules["useGameState.playCard(...)\n- validate\n- apply rules (move/element/event)\n- cap meters 0–10\n- update facts/log/points\n- draw replacement"]
                persist["Persist updated GameState\n→ localStorage"]
                rerender["React re-renders screens/widgets\n(hand, facts, log, meters)"]
            end

            ui_click --> modal_collect --> call_action --> apply_rules --> persist --> rerender
            persist --> local_storage
            apply_rules --> use_game_state
            call_action --> gameplay_screen
            modal_collect --> play_card_modal

        end
    end
```

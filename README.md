# Weather App

A small mobile weather app that shows current conditions for your location and
for any city you search.

## What it does

- Asks for location permission on launch and loads weather for where you are.
- Falls back to a loading screen while the first reading arrives.
- Shows the temperature, city name, condition icon and a short written summary.
- Colors the whole screen to match the condition: bright blues for clear sky,
  dark greys for storms, pale tones for snow and haze, and so on.
- Includes a city search bar so you can check anywhere else by name.
- Shows an alert when a city cannot be found and an error message when location
  permission is denied.

## Condition styling

Each weather condition (clear, clouds, rain, drizzle, thunderstorm, snow, mist,
smoke, haze, dust, sand, ash, squall, tornado) has its own icon, gradient
background, title and description. All of these live in one place, so new
conditions are a one-line addition.

## Layout

- `app/` — screens; `index` is the single weather screen, `_layout` is the shell.
- `components/` — the weather view and the loading screen.
- `const/` — the condition-to-style mapping and the weather service key.
- `types/` — the shape of the weather response.

## Notes

The weather key in `const/index.ts` is committed in plain text. Rotate it and
move it into environment configuration before sharing or publishing the app.

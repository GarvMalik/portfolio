import { Case, Fig, HeroScreen, Nums, Out, Pins, Rows, Sec } from '../../ui/parts'

const phone = (name: string) => ({ src: `/valo/${name}.jpg`, w: 585, h: 1266, phone: true })
const desk = (name: string) => ({ src: `/valo/${name}.jpg`, w: 1280, h: 900 })

export default function Valo() {
  return (
    <Case
      slug="valo"
      hero={<HeroScreen slug="valo" />}
      lead={<p>Valo puts the sun, moon and stars next to the forecast sky, and explains what that means for your kind of photography, without hiding the data behind a score. Valo is Finnish for “light”.</p>}
      facts={[
        ['My part', 'Solo: the concept, the requirements, every design decision and the direction of the build. AI tools, including Claude Code, wrote the code'],
        ['When', 'December 2026'],
        ['What', 'Web app for phone and desktop that you can install. No account'],
        ['See it', <><Out href="https://valo.garv-malik.workers.dev">Live app</Out> <Out href="https://github.com/GarvMalik/Valo">GitHub</Out> <Out href="https://www.figma.com/design/nEayVKui7mi2kyMDu7CS86/Valo-Design-System?node-id=0-1">Figma</Out></>],
      ]}
    >
      <Sec title="Overcast is bad for a landscape and perfect for a portrait">
        <p>There is no universal “good weather”. Still, planning a shoot usually means one app for sunrise and golden hour, another for the weather and a third for the moon, and the tools that combine them tend to squeeze everything into a single “photo score”.</p>
        <p>That score hides why a time is good, and it sounds more certain than any forecast can be. It also assumes everyone wants the same light. I wanted a tool that shows the evidence and lets the photographer decide.</p>
      </Sec>

      <Sec
        title="One time axis instead of three apps"
        under={
          <Pins
            wide={{ src: '/valo/day-tampere-desktop.jpg', w: 2560, h: 1690, alt: 'Valo’s Day view for Tampere on 29 December: light phases, sun and moon, cloud, rain, wind and temperature share one timeline.' }}
            tall={{ src: '/valo/timeline-phone.jpg', w: 1048, h: 1420, alt: 'The same timeline on a phone.' }}
            notes={[
              { wide: [0, 0.57], tall: [0.955, 0.272], text: <><b>The light, by name.</b> Night, blue, golden, day. In late December, Tampere’s whole short day is golden hour.</> },
              { wide: [0, 0.645], tall: [0.955, 0.37], text: <><b>Sun and moon.</b> The curve shows how high they climb, so you can see how low the light will be.</> },
              { wide: [0, 0.72], tall: [0.955, 0.56], text: <><b>Cloud at three heights.</b> High, middle and low are drawn separately, hour by hour.</> },
              { wide: [0.675, 0.525], tall: [0.69, 0.2], text: <><b>Pick a time once.</b> Move the line and read down. Everything under it belongs to the same moment.</> },
            ]}
          />
        }
      >
        <p>Good light needs several things at once: a low sun, the right cloud, no rain. Switching between apps means holding all of that in your head. So in Valo they share one timeline.</p>
      </Sec>

      <Sec
        title="Say how certain each number is"
        under={<Rows items={[
          ['Calculated', 'Exact astronomy for a flat, open horizon.'],
          ['Forecast', 'A weather model’s prediction. It can change.'],
          ['Estimate', 'From elevation data: hills, but not trees or buildings.'],
          ['Interpretation', 'Valo’s reading of the data. A suggestion.'],
          ['Your setting', 'Something you chose, like your camera direction.'],
        ]} />}
      >
        <p>Sunset can be calculated to the minute. Tomorrow’s cloud can’t. A single “photo score” mixes the two and makes the guess look as solid as the fact.</p>
        <p>I left the score out. Instead, each value carries one of five labels for where it comes from, and suggestions list their reasons so you can disagree with them.</p>
      </Sec>

      <Sec
        title="One map, two questions"
        under={<div className="set two stack">
          <Fig {...desk('map-dark-desktop')} alt="Valo’s map of Tampere with lines for the sun now, sunrise, sunset and the direction shadows fall" cap={<><b>By day: where does the light come from?</b> The sun, sunrise, sunset and shadows, from the pin you drop.</>} />
          <Fig {...desk('stars-dark-desktop')} alt="Valo’s map of La Palma with the celestial pole, the Milky Way and the camera’s field of view" cap={<><b>At night: where do I point?</b> The pole, the Milky Way and your camera’s view. La Palma, in July.</>} />
        </div>}
      >
        <p>Showing both at once would put up to nine directions around one pin. A switch separates them. Choosing Stars changes the lines, the key, the time shortcuts and the panel together, so everything on screen answers the same question.</p>
      </Sec>

      <Sec
        title="Point the phone, not a slider"
        flip
        side={<Fig {...phone('stars-panel-dark-mobile')} alt="Valo’s star panel: star trails in the frame, a sharp-star limit of 14 seconds, and when the sky is dark" cap="The trails your camera would record, and the longest exposure before the stars blur." />}
      >
        <p>Few people know their camera faces 170°. Everyone can point. With “Use phone compass”, turning the phone turns the camera view on the map and redraws the star trails for that direction.</p>
        <p>A compass points to magnetic north, but a map uses true north. In Tampere they differ by about 10°, so Valo corrects for it. It asks for a calibration when the reading is poor, and a manual change always wins.</p>
      </Sec>

      <Sec
        title="Rules I wrote before designing"
        under={<Rows items={[
          ['Information first', 'Everything a suggestion uses is visible on its own. Valo works fully with suggestions turned off.'],
          ['No universal “good weather”', 'Nine photography profiles change how the same sky is read.'],
          ['Suggestions stay optional', 'They sit below the data and can be hidden with one click.'],
          ['Never make data up', 'A missing value says why it is missing. It is never drawn as zero.'],
          ['Colour never works alone', 'Light phases have names, ratings use pips and words, and cautions start with “Caution:”.'],
        ]} />}
      >
        <p>These went into the product requirements before any screen was designed, and I used them to settle every argument later.</p>
      </Sec>

      <Sec
        title="Around the timeline"
        under={<div className="set">
          <Fig {...phone('outlook-light-screen')} h={994} alt="Valo’s Outlook: the coming days with sunrise, sunset, cloud and wind" cap={<><b>Outlook</b> Up to 10 days side by side, to pick the best one.</>} />
          <Fig {...phone('map-light-mobile')} alt="Valo’s light map on a phone" cap={<><b>Light map</b> Drag the pin to see when the sun clears the hills there.</>} />
          <Fig {...phone('settings-light-screen')} h={994} alt="Valo’s settings with photography profiles such as General, Landscape and Street" cap={<><b>Profiles</b> What you shoot decides what gets highlighted. All data stays visible.</>} />
          <Fig {...phone('day-dark-mobile')} alt="Valo’s Day view in the dark theme with the guide to its labels open" cap={<><b>Guide notes</b> Beginners get plain English beside the data. Pro mode stays dense.</>} />
        </div>}
      >
        <p>Saved places and plans use undo instead of confirmation dialogs. Valo works offline with the last forecast, and has no cookies and no analytics.</p>
      </Sec>

      <Sec title="A chart you can use without seeing it" under={<Nums items={[['303', 'unit and integration tests'], ['102', 'browser tests'], ['< 1 min', 'off NASA JPL’s sun times'], ['80 of 80', 'colour pairs pass AA contrast']]} />}>
        <p>I designed Valo to WCAG 2.2 AA from the start. A timeline chart is usually where accessibility breaks, so it got the most attention.</p>
        <p>It is a real slider: arrow keys, Page Up and Down, Home and End, and “N” for now. An hourly table underneath gives the same data as text. Every value has spoken words, so “−3°” is read as “minus 3 degrees Celsius”.</p>
        <p>axe-core scans every page in both themes. Polar night, midnight sun and daylight-saving days are tested at 69.6° N, because sun calculators often break there.</p>
      </Sec>

      <Sec
        title="A field almanac"
        side={<>
          <Fig {...desk('day-light-desktop')} alt="Valo’s Day view in the light theme" cap="Paper and ink by day." />
          <Fig {...desk('day-dark-desktop')} alt="Valo’s Day view in the dark theme" cap="The same tokens at night, with every colour pair checked again." />
        </>}
      >
        <p>Warm paper, graphite ink and thin lines instead of boxes. A cold fjord blue marks anything you can press, and amber is reserved for sunlight only.</p>
        <p>Instrument Sans carries the data because its figures line up. Newsreader, a serif, sets place names, times and headlines, which gives the app its almanac feel.</p>
        <p>After release, I used AI tools to turn the app’s CSS tokens into a Figma library, so design and code share one source.</p>
        <Nums items={[['201', 'variables in 6 collections'], ['27', 'component sets, 158 variants'], ['35', 'icons you can swap']]} />
      </Sec>

      <Sec
        title="What I did, and what the AI tools did"
        under={<Rows items={[
          ['The app', 'React 19, TypeScript and Vite, with Radix UI for accessible dialogs and menus. The first load is under 250 KB of compressed JavaScript; the map (MapLibre and OpenFreeMap) loads only when you open it.'],
          ['The rules', 'Astronomy, time zones and interpretation in plain TypeScript, without any interface or network code, so all of it can be unit-tested. Astronomy Engine runs on the device, so light and stars work offline.'],
          ['The data', 'A Cloudflare Worker gets weather from Open-Meteo, with MET Norway as a fallback. It caches, checks and limits requests, and keeps people’s IP addresses from the providers.'],
        ]} />}
      >
        <p>I made the design decisions: one shared timeline, no single score, and a label showing how certain each value is. AI tools, including Claude Code, wrote the code and helped with testing and the Figma library.</p>
      </Sec>

      <Sec
        title="Why I left out the score"
      >
        <p>A single score would have made the app look simpler and the screenshots more exciting. Leaving it out meant the layout had to do the explaining, which is where the labels and the shared time axis came from.</p>
        <p>Directing the build as well as the design also changed how I designed. When I could see exactly where a forecast value came from, labelling its certainty stopped feeling like a nice extra and became the core of the interface.</p>
      </Sec>

      <Sec
        title="Planned next"
        under={<Rows items={[
          ['Compare places', 'Two or three locations side by side for the same evening.'],
          ['Opportunity calendar', 'The best upcoming windows for your profile, across the whole outlook.'],
          ['Stars above the hills', 'Check when hills hide the Milky Way, using the elevation data the sun already uses.'],
          ['Photo calculators', 'Depth of field and exposure helpers that use the same conditions.'],
        ]} />}
      >
        <p className="small-print">Weather data by Open-Meteo.com (CC BY 4.0) and MET Norway. Map © OpenFreeMap, OpenMapTiles and OpenStreetMap contributors. Astronomy by Astronomy Engine (MIT).</p>
      </Sec>
    </Case>
  )
}

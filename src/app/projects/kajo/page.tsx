import { Case, Fig, HeroScreen, Nums, Out, Pins, Rows, Sec } from '../../ui/parts'
import { VerdictDemo } from './VerdictDemo'

const phone = (name: string) => ({ src: `/kajo/${name}.jpg`, w: 585, h: 1266, phone: true })

export default function Kajo() {
  return (
    <Case
      slug="kajo"
      hero={<HeroScreen slug="kajo" />}
      lead={<p>Kajo is a Northern Lights and viewing-weather outlook for Finland. It gives one clear answer, keeps the evidence one tap away, and never pretends to know more than the data does.</p>}
      facts={[
        ['My part', 'Solo: product design and direction. AI tools, including Claude Code, wrote the code'],
        ['When', 'November to December 2026'],
        ['What', 'Phone-first web app you can install'],
        ['See it', <><Out href="https://kajo.garv-malik.workers.dev">Live app</Out> <Out href="https://github.com/GarvMalik/kajo-aurora">GitHub</Out> <Out href="https://www.figma.com/design/WWlCwzVc9l3vmAXdhkktKU/Kajo-Design-System?node-id=2-7">Figma</Out></>],
      ]}
    >
      <Sec title="“40% chance of aurora” sounds precise. It isn’t.">
        <p>Most aurora apps show a single percentage built from the global Kp index. That number is not calibrated, it ignores whether the sky is cloudy or dark enough, and it says nothing about how reliable it is.</p>
        <p>In Finland, the deciding factor is often the clouds, not the space weather.</p>
        <p>The place people use it is harsh too. They check the app outdoors, at night, in the cold, wearing gloves, with eyes that have just adjusted to the dark. A bright white screen ruins that in a second.</p>
      </Sec>

      <Sec
        title="One answer first, reasons underneath"
        under={
          <Pins
            wide={{ src: '/kajo/tonight-night-desktop.jpg', w: 1280, h: 860, alt: 'Kajo’s Tonight page on desktop. The verdict reads Not favourable tonight, above an outlook meter, forecast confidence, and three cards for activity, sky and darkness.' }}
            tall={{ src: '/kajo/tonight-night-mobile.jpg', w: 585, h: 1266, alt: 'Kajo’s Tonight page on a phone. The verdict reads Not favourable tonight, above an outlook meter and forecast confidence.' }}
            notes={[
              { wide: [0.064, 0.227], tall: [0.042, 0.2], text: <><b>The answer is a sentence.</b> It opens with the verdict and names the reason: clouds, about 98%.</> },
              { wide: [0.064, 0.43], tall: [0.042, 0.4], text: <><b>Five steps, not a percentage.</b> Kajo won’t show a percentage until its accuracy on past nights is proven.</> },
              { wide: [0.25, 0.37], tall: [0.6, 0.35], text: <><b>Confidence is separate.</b> A low chance and an uncertain forecast are different things, so they never share a number.</> },
              { wide: [0.5, 0.669], tall: [0.042, 0.83], text: <><b>Three questions, answered on their own.</b> Is there activity? Can you see the sky? Is it dark enough? Here activity was moderate, and the answer was still no.</> },
            ]}
          />
        }
      >
        <p>I wanted Tonight to work as a single glance: one plain-English verdict and at most two next steps. Space weather and sources sit in one-line summaries for people who want them.</p>
      </Sec>

      <Sec title="Why a strong aurora can still mean “stay in”" side={<VerdictDemo />}>
        <p>Kajo multiplies its three answers instead of averaging them. An average would let a spectacular aurora make up for a solid layer of cloud, and nobody can see through cloud. Try it with the sliders.</p>
        <p>The trade-off is caution. Kajo will say no on some nights when a short gap opens. That is why “Keep watching” exists as its own answer.</p>
      </Sec>

      <Sec
        title="One switch turns everything red"
        flip
        side={<div className="pair">
          <Fig {...phone('tonight-night-mobile')} alt="Tonight in Kajo’s normal dark theme" cap="Night" />
          <Fig {...phone('tonight-nightvision-mobile')} alt="The same Tonight screen in red Night-vision mode" cap="Night vision: same layout, no blue, green or white" />
        </div>}
      >
        <p>Red light preserves dark adaptation, so Night-vision mode removes every blue, green and white pixel. Fills, strokes, text and shadows all use named colours, so the same components switch without anyone recolouring them. The Figma library works the same way.</p>
        <p>The hard part was keeping it readable. I had contrast checked for every text level on every surface in both modes.</p>
        <Nums items={[['8.3:1', 'Main text on red mode'], ['6.4:1', 'Second level'], ['4.9:1', 'Third level']]} />
        <p>Targets are 44 px for gloved hands, and buttons react to a press, not a hover.</p>
      </Sec>

      <Sec
        title="Could I trust the cloud forecast?"
        under={<Fig src="/kajo/weather-night-desktop.jpg" w={1280} h={860} sizes="(max-width: 899px) 92vw, 1200px" alt="Kajo’s Weather page for Rovaniemi: 0 °C, overcast with 99 % cloud cover, models agree, and a chart of cloud layers through the night" cap="The Weather page: the sky now, what the nearest station measured, and cloud by layer. On this night the models agreed." />}
      >
        <p>Clouds decide most nights, so I had the cloud forecast tested against past weather before relying on it: 5 Finnish sites, 1,420 dark hours, forecasts issued 24 hours ahead. Combining the models beat every single model.</p>
        <Nums items={[['0.093', 'Brier score. Lower is better'], ['+0.50', 'Skill: half the error of guessing from averages'], ['0.043', 'Calibration error: stated chances match outcomes'], ['0.92', 'ROC AUC: separates clear hours from cloudy ones']]} />
        <p>That is still one month, five sites, and hours that aren’t independent of each other. The data is promising, but not enough to put a percentage on screen.</p>
      </Sec>

      <Sec
        title="The worst bugs looked like good design"
        under={
          <div className="turns">
            <div><h3>The wrong city’s weather</h3><p>After switching from Helsinki to Inari, the app could show Helsinki’s clouds and verdict under Inari’s name while new data loaded. If loading failed, they stayed.</p><p><b>Now</b> old data is never carried over to a new place, and a test guards it.</p></div>
            <div><h3>“Too bright” in November</h3><p>At 08:07 the app judged the last minutes of morning twilight as “tonight”, and told people the season starts in August.</p><p><b>Now</b> Kajo moves on to the coming night after dawn, which is when people make plans.</p></div>
            <div><h3>“Quiet”, beside an alert</h3><p>The source feed resets to zero every three hours. Kajo showed Kp 0.0 and “Quiet” next to a recent alert for Kp 4.</p><p><b>Now</b> those resets are ignored, and a recent alert changes the wording.</p></div>
          </div>
        }
      >
        <p>I ran five rounds of audits with AI tools, covering data, accessibility, flow and visual polish, and had each round fixed and re-checked before the next one. The findings that mattered most weren’t visual. The screen looked confident while telling people something false.</p>
      </Sec>

      <Sec
        title="Then I cut it back"
        side={<div className="pair">
          <Fig src="/kajo/forecast-first-version.jpg" w={780} h={1688} phone alt="First version of the Forecast screen: three summary cards fill the phone before the timeline" cap="First version: three cards, and no chart yet" />
          <Fig src="/kajo/forecast-current-version.jpg" w={780} h={1688} phone alt="Current Forecast screen: the hour-by-hour timeline sits directly under the title, with a Jump to peak button" cap="Now: the chart is the first thing you see" />
        </div>}
      >
        <p>The first version explained everything at once. Tonight stacked solar-wind readings under the answer, and Forecast put three cards above the chart people came for. Now the science sits in one-line summaries and the chart comes first.</p>
        <Nums long items={[['610 to 347', 'Words visible on the Tonight page'], ['1083 to 429', 'Pixels before the forecast timeline starts, on a phone 844 px tall']]} />
        <p>Both versions used the same recorded data. This describes the layout, not whether people decide faster. That still needs testing.</p>
      </Sec>

      <Sec
        title="The other screens"
        under={<div className="set">
          <Fig {...phone('forecast-night-mobile')} alt="Kajo’s Forecast screen with an hour-by-hour timeline" cap={<><b>Forecast</b> Outlook, activity, cloud, darkness and Moon, hour by hour, with a jump to the peak.</>} />
          <Fig {...phone('weather-night-mobile')} alt="Kajo’s Weather screen with cloud models" cap={<><b>Weather</b> Four cloud models and the nearest weather station.</>} />
          <Fig src="/kajo/map-night-mobile.jpg" w={585} h={996} phone alt="Kajo’s Map screen with the aurora oval over Finland" cap={<><b>Map</b> Where the aurora oval sits now.</>} />
          <Fig {...phone('compare-night-mobile')} alt="Kajo’s Compare screen with several places" cap={<><b>Compare</b> Your places, side by side.</>} />
        </div>}
      >
        <p>If the answer is no where you are, Kajo can suggest a clearer place within 120 km. It only does that when every cloud model agrees, and it adds road-safety notes.</p>
        <p>There is no account. Settings stay in the browser, your location is rounded on the device, and alerts are checked on the device with quiet hours.</p>
      </Sec>

      <Sec
        title="A design system that switches with the light"
        side={<>
          <Fig src="/kajo/compositions.jpg" w={1552} h={1920} alt="Kajo parts in Figma: Tonight variants, cards for aurora activity, sky and darkness, and place comparison tiles" cap="The verdict, cards and place tiles, built from the same components." />
          <Fig src="/kajo/night-vision-preview.jpg" w={1000} h={1271} alt="The same Kajo components in Figma in two frames, Night on the left and red Night vision on the right" cap="Same components twice. Only the colour mode differs on the right. Figma can’t switch gradients this way, so the logo stays blue-green." />
        </>}
      >
        <Nums items={[['217', 'variables in 6 collections'], ['29', 'component sets, 132 variants'], ['42', 'icons, from the app’s own SVGs'], ['0', 'unbound paints or unstyled text']]} />
        <h3>Built from the code, not beside it</h3>
        <p>The Figma variables carry the same names as the app’s CSS tokens. The Tonight template is assembled only from components, at 1280 px and 390 px.</p>
        <h3>A detail I had to work around</h3>
        <p>The code mixes soft tints with CSS color-mix(), but Figma drops partial opacity on variable-bound fills inside instances. So the system has its own “soft” colour tokens, such as status/positive-soft, that come out right in both modes. Shadows change mode too.</p>
        <p className="small-print">The 21 gradients (logo, hero glow, loading states) are a documented exception to the zero.</p>
      </Sec>

      <Sec
        title="What I did, and what the AI tools did"
        under={<Rows items={[
          ['The rules', 'Plain TypeScript: night window, aurora models (OVATION, Kp, FMI magnetometers), the cloud estimate, confidence and the cloud-gap finder. No network code, so all of it can be unit-tested.'],
          ['The data', 'A Cloudflare Worker checks and caches data from NOAA SWPC, FMI, MET Norway and Open-Meteo, limits request rates and removes API keys.'],
          ['The app', 'React 19 and TanStack Query. It works offline and clearly labels old data “not a live forecast”. The map loads only when you open it.'],
          ['The checks', '124 unit and integration tests, and 162 Playwright runs on desktop and Pixel 7. axe-core checks WCAG 2.2 AA on 8 of the 9 routes in both themes. The map is the one left out. Layouts are checked for overflow at 320 px and 375 px.'],
        ]} />}
      >
        <p>I made the design decisions: what the app should answer, how it should look, and what it should refuse to claim. AI tools, including Claude Code, wrote the code and helped with the audits and the Figma design system.</p>
      </Sec>

      <Sec
        title="What I don’t know yet"
        under={<Rows items={[
          ['Test it with people', 'Show five or six people a “moderate, low confidence” verdict and ask what they would do. The riskiest idea is that they accept it where they expect a percentage.'],
          ['Alerts without the app open', 'Tell people when tonight’s outlook improves.'],
          ['A full season of data', 'More sites, and a whole winter, before any percentage is allowed on screen.'],
        ]} />}
      >
        <p>The most useful thing Kajo does is say “not tonight” clearly. On the night of these screenshots, aurora activity was moderate, which a Kp-based percentage can make look encouraging. The sky over Rovaniemi was 98% cloud, and Kajo said so first.</p>
        <p>Night vision, large targets and the answer-first layout all came from picturing someone standing in a snowy field at 23:00. That person is still an assumption. I haven’t tested Kajo with users, and nobody has tried the red mode under a real sky. The cloud forecast has one month of evidence, and the aurora part has not been verified.</p>
        <p className="small-print">Data: NOAA Space Weather Prediction Center; Finnish Meteorological Institute open data (CC BY 4.0); MET Norway; Open-Meteo.com (CC BY 4.0); GeoNames (CC BY 4.0). Map © OpenFreeMap, OpenMapTiles and OpenStreetMap contributors.</p>
      </Sec>
    </Case>
  )
}

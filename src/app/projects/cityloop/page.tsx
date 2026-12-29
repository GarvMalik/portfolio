import { Case, Fig, HeroScreen, Rows, Sec } from '../../ui/parts'

const phone = (name: string, long: number) => ({ src: `/cityloop/${name}.jpg`, w: 780, h: 1657, phone: true, full: { src: `/cityloop/${name}-long.jpg`, h: long } })

export default function CityLoop() {
  return (
    <Case
      slug="cityloop"
      hero={<HeroScreen slug="cityloop" />}
      lead={<p>CityLoop is an app concept for Tampere. It suggests places and events that fit your mood, the weather and the time of day, so you can start without knowing what you want.</p>}
      facts={[
        ['My part', 'UI/UX designer in a team of four. I contributed to every phase, from reviewing city apps to the final screens'],
        ['When', 'October to December 2025, as a course project'],
        ['Tools', 'Figma and Mural'],
        ['Status', 'A design concept. Not tested with users'],
      ]}
    >
      <Sec title="Deciding what to do shouldn’t take this many apps">
        <p>People switch between apps to check events, restaurants, weather and directions. The information is scattered, often out of date, and rarely considers how you feel or what time it is.</p>
        <p>In Finland the weather plays a big part in what you do today, yet most city apps ignore it completely.</p>
      </Sec>

      <Sec
        title="Start from the sky, not a search box"
        side={<Fig {...phone('moodcast', 4468)} alt="CityLoop’s Moodcast screen: 12 degrees, a rain alert, and weather-based picks" cap="Moodcast, the home screen. Temperature and rain come first, and the orange line says why a place fits today." />}
      >
        <p>We made Moodcast the centre of the app. It opens with the temperature and a rain alert, and the first list is “Weather based picks”. Each card has a line for the reason, such as “A warm spot to unwind while it rains outside.”</p>
        <p>Small tags such as “Low Crowd” and “Quiet Spot” tell you what a place feels like before you open it.</p>
        <p>Beyond that first list, we kept the weather and mood cues small. They should help you choose without taking over.</p>
      </Sec>

      <Sec
        title="What we noticed in other apps"
        under={<Rows items={[
          ['No clear goal', 'People rarely open a city app knowing what they want. They browse, and need guidance more than filters.'],
          ['Weather as a footnote', 'Weather and time shape the decision, but most apps treat them as extra information.'],
          ['Too many features', 'For everyday decisions, a simple interface is easier to trust than a feature-heavy one.'],
          ['Small places get lost', 'Local events and new businesses are easy to miss on large platforms. That is why Moodcast ends with “Emerging Locals”.'],
        ]} />}
      >
        <p>We looked at existing platforms and went through them with heuristic evaluation and cognitive walkthroughs. These four points are our reading of those apps, not results from interviews.</p>
      </Sec>

      <Sec
        title="Four ways in"
        under={<div className="set">
          <Fig src="/cityloop/locals.jpg" w={780} h={1657} phone full={{ src: '/cityloop/moodcast-long.jpg', h: 4468 }} alt="The end of CityLoop’s Moodcast screen: Emerging Locals, with small markets and a craft exhibition" cap={<><b>Emerging Locals</b> The end of Moodcast, saved for small markets and exhibitions.</>} />
          <Fig {...phone('dining', 4756)} alt="CityLoop’s Dining screen" cap={<><b>Dining</b> Starts from what you’re in the mood for.</>} />
          <Fig {...phone('events', 4989)} alt="CityLoop’s Events screen" cap={<><b>Events</b> Concerts, sauna parties and comedy in one place.</>} />
          <Fig {...phone('movies', 3260)} alt="CityLoop’s Movies screen" cap={<><b>Movies</b> What’s on, and which theatre is near.</>} />
        </div>}
      >
        <p>We agreed on what people would come to do before drawing anything: find something nearby, browse by mood, check whether the weather suits it, and see the details. Enlarge a screen to scroll through all of it.</p>
      </Sec>

      <Sec title="The design got better by cutting">
        <p>Early wireframes were only about the order of content. Once that held, we moved to detailed screens on an 8-point grid, with a warm orange (#D95F30), a pale sage (#D7DFD8) and a near-black base (#101110).</p>
        <p>Then we reviewed our own design with the same two methods. That helped us simplify flows, make labels clearer and remove steps that weren’t needed.</p>
        <p>The biggest lesson was restraint. Most of our best iterations got better by cutting things, not adding them. I still think about that every time I’m tempted to bolt on one more filter “just in case”.</p>
        <p>We haven’t tested CityLoop with users, so that is the obvious next step.</p>
      </Sec>
    </Case>
  )
}

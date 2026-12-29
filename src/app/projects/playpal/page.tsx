import { Case, Fig, HeroScreen, Rows, Sec } from '../../ui/parts'

const phone = (name: string, h: number) => ({ src: `/playpal/${name}.jpg`, w: 780, h, phone: true })

export default function PlayPal() {
  return (
    <Case
      slug="playpal"
      hero={<HeroScreen slug="playpal" />}
      lead={<p>PlayPal is an app concept that helps people find sports partners, organise games and book a venue nearby, with less messaging and less awkwardness.</p>}
      facts={[
        ['My part', 'UI/UX designer in a team of three, from first ideas to final design. I ran one of our three interviews'],
        ['What', 'Mobile app concept, as a course project'],
        ['Tools', 'Figma'],
      ]}
    >
      <Sec title="Finding someone to play with is harder than playing">
        <p>Casual players rely on WhatsApp groups, social media posts or pure luck to find partners. There’s no easy way to find someone at the right level, at the right time, near the right venue.</p>
        <p>Booking the venue is a separate job, over the phone or on another platform that knows nothing about the game or who is in it.</p>
      </Sec>

      <Sec
        title="What players told us"
        under={<Rows items={[
          ['The messages', 'They spend more time coordinating than playing, because everyone has to confirm somewhere else.'],
          ['The level', 'Playing with someone far better or far more casual takes the fun out of it.'],
          ['The court', 'They book it in a separate app with no link to the people they’re playing with.'],
          ['The first message', 'Asking a stranger to play feels awkward without a place made for it.'],
        ]} />}
      >
        <p>The team did three interviews with casual players about how they organise games now, and I ran one of them. Three interviews is a small base. These are the four problems we designed for.</p>
      </Sec>

      <Sec
        title="Join a game instead of messaging a stranger"
        side={<Fig {...phone('play', 2068)} alt="PlayPal’s Play screen with open games: who is going, the time, the place and the level" cap="Each card answers the four questions: who, when, where and how good. The yellow tag shows a game that needs one more." />}
      >
        <p>On the Play screen you don’t message anyone first. You see games that already exist, with how many people are going, and join one.</p>
        <p>A mismatch in level was one of the main frustrations, so every game says who it’s for: Noobie, Proficient or Master.</p>
      </Sec>

      <Sec
        title="Creating a game went from many steps to one screen"
        under={<div className="set three">
          <Fig {...phone('create', 1699)} alt="PlayPal’s Create Game screen: sport, area, date, time, access and skill level on one page" cap={<><b>1. Set it up</b> Sport, area, date, time, who can join and what level.</>} />
          <Fig {...phone('players', 1699)} alt="PlayPal’s game screen with Find your venue, instructions and a player list" cap={<><b>2. Add the rest</b> Find the venue from inside the game, then invite people.</>} />
          <Fig {...phone('update', 1699)} alt="PlayPal’s Update your Game screen" cap={<><b>3. Change your mind</b> Edit the type, place, time or access later, and say if the cost is split.</>} />
        </div>}
      >
        <p>Early versions had too many steps. In the final one, everything needed to start a game sits on a single screen that you scroll. Our goal was that you could create or join a game in under a minute.</p>
      </Sec>

      <Sec
        title="Book the court where the game is"
        flip
        side={<Fig {...phone('book', 2068)} alt="PlayPal’s Book screen with courts, prices, ratings and Book now buttons" cap="Same sport and date filters as the Play screen, so switching between people and places doesn’t mean starting over." />}
      >
        <p>Price, rating and what each court offers are visible before you tap. The main areas (Home, Play, Create, Book and Profile) stay in the same place on every screen.</p>
      </Sec>

      <Sec title="Components before screens">
        <p>We built the component library first: buttons, input states, cards, tabs and icons, in Zalando Sans with a small palette of blue and yellow.</p>
        <p>It was a deliberate choice, and the right one. Every screen felt consistent from the first draft, and changes were faster because components just snapped together.</p>
        <p>PlayPal also made me think about a problem that isn’t usability at all: the nerve it takes to reach out to strangers. The design had to make that feel natural and low-stakes.</p>
      </Sec>
    </Case>
  )
}

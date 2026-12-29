import { Case, Fig, HeroScreen, Rows, Sec } from '../../ui/parts'

const phone = (name: string) => ({ src: `/mytown/${name}.jpg`, w: 720, h: 1690, phone: true })

export default function MyTown() {
  return (
    <Case
      slug="mytown"
      hero={<HeroScreen slug="mytown" />}
      lead={<p>MyTown is an app concept that turns an international student’s first weeks into one ordered checklist, with local events and a support hub.</p>}
      facts={[
        ['My part', 'I ran the co-creation workshop with a teammate, analysed the results, designed screens in Figma with the team, and developed the design system'],
        ['What', 'Group project in service design at Tampere University'],
        ['How', 'Interviews, co-creation workshop, affinity mapping, journey map'],
        ['Status', 'A detailed Figma prototype. Not launched, and not tested with students'],
      ]}
    >
      <Sec title="Students didn’t lack information. They lacked an order to do things in.">
        <p>New international students have to register, open a bank account, get a SIM card and find their way around, all at once. The answers exist, but they were spread across university websites, emails, group chats and word of mouth. Students leaned on friends and tutors, or learned by trial and error.</p>
        <p>Our journey map showed stress peaking on arrival, when official tasks such as registering with the population office (DVV) and opening a bank account pile up.</p>
      </Sec>

      <Sec
        title="What students told us"
        under={<>
          <ul className="quotes">
            {['Opening up a bank account required a lot of information', 'Street & building signs, names, everything was in Finnish, no English at all', 'Everything is unfamiliar', 'No friends to hang out with'].map(q => <li key={q} className="said">{q}</li>)}
          </ul>
          <Fig src="/mytown/workshop.jpg" w={2200} h={1335} sizes="(max-width: 899px) 92vw, 1200px" alt="The workshop board, titled What I wish I had, with a column of sticky notes for each of the four students" cap="The board from our workshop: “What I wish I had”, one column per student. Enlarge it to read the notes." />
        </>}
      >
        <p>The team interviewed EU and non-EU students. Then a teammate and I ran a co-creation workshop with four students who had recently arrived, three in the room and one online.</p>
        <p>They wrote down what was hard, what worked and what they wished they’d had, and we grouped the notes together.</p>
      </Sec>

      <Sec
        id="wishes"
        title="Four wishes, four screens"
        under={<div className="set">
          <Fig {...phone('home')} alt="MyTown’s home screen with the First Week Checklist" cap={<><b>“a checklist for important things to do before and after you arrive”</b> The checklist sits on the home screen, so the first question is already answered.</>} />
          <Fig {...phone('sim')} alt="MyTown’s guide to getting a SIM card, step by step" cap={<><b>“A step by step guide for getting your documents in order”</b> One guide per task, with steps to tick off and the documents you may need.</>} />
          <Fig {...phone('events')} alt="MyTown’s list of events" cap={<><b>“Encouraging content to participate in events and meet new people”</b> University and student-group events in one list, with filters.</>} />
          <Fig {...phone('support')} alt="MyTown’s support hub with questions by topic" cap={<><b>“some kind of open faq thread section”</b> Common questions, answered and sorted by topic.</>} />
        </div>}
      >
        <p>The quotes are notes from the workshop. The screens are from our Figma prototype.</p>
      </Sec>

      <Sec title="No new map app. No new chat app.">
        <p>Students kept mentioning Google Maps and Telegram. When we asked why, the reason wasn’t the tools. It was trust: a friend had recommended them.</p>
        <p>So MyTown adds guidance around the services people already use, and doesn’t try to replace them. The support hub in our sitemap still has a chatbot and a mentor, but only for getting help.</p>
      </Sec>

      <Sec
        title="We drew it by hand first"
        side={<>
          <Fig src="/mytown/wireframes.jpg" w={1550} h={1042} alt="Hand-drawn wireframes of the events screens and their filter" cap="Early events wireframes. Compare them with the events screen above: the filter and the list survived." />
          <Fig src="/sitemap.png" w={1910} h={977} alt="MyTown’s sitemap with discover, student life and events, and support hub" cap="The sitemap: three clear areas." />
        </>}
      >
        <p>We settled the structure before the visuals. Hand-drawn wireframes helped us work out the order of content, and the sitemap kept navigation to a few clear areas: discover, student life and events, and the support hub.</p>
      </Sec>

      <Sec
        title="Several designers, one set of rules"
        under={<div className="set three stack">
          <Fig src="/mytown/ds-colors.jpg" w={1800} h={2171} alt="MyTown’s colour tokens" cap={<><b>Colour</b> Named by job, such as color_text_primary, not by hex value.</>} />
          <Fig src="/mytown/ds-buttons.jpg" w={1800} h={1800} alt="MyTown’s buttons in every type, size and state" cap={<><b>Buttons</b> Six types in three sizes, each with default, pressed and disabled states.</>} />
          <Fig src="/mytown/ds-forms.jpg" w={1800} h={1024} alt="MyTown’s switches, checkboxes and inputs" cap={<><b>Form controls</b> Inputs also have focused and error states. Switches and checkboxes come enabled and disabled.</>} />
        </div>}
      >
        <p>I developed the design system so the group could design screens in parallel and still end up with one product. The typeface is Nunito, chosen because it is friendly and easy to read.</p>
      </Sec>

      <Sec
        title="What we checked, and what I learned"
        under={<Rows items={[
          ['What we checked', 'We reviewed the prototype with a heuristic evaluation and a cognitive walkthrough. That led to a simpler onboarding flow and a clearer order in the first-week checklist.'],
          ['What’s still open', 'Four workshop participants is a small group, and no student has tried the prototype. The first thing to test is whether a newly arrived student can finish one task, such as getting a SIM card, without asking a friend.'],
        ]} />}
      >
        <p>I come from computer science, so I tend to jump to solutions. This project taught me to stay with the question longer.</p>
        <p>Asking “why Telegram?” once more than felt necessary is what saved us from building something nobody needed.</p>
      </Sec>
    </Case>
  )
}

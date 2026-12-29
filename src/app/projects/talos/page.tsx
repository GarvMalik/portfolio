import { Case, Fig, HeroScreen, Out, Rows, Sec, EMAIL } from '../../ui/parts'
import { SAMPLE_SUMMARY } from './sample'

const phone = (name: string, h = 1434, w = 658) => ({ src: `/talos/${name}.png`, w, h, phone: true })

export default function Talos() {
  return (
    <Case
      slug="talos"
      hero={<HeroScreen slug="talos" />}
      lead={<p>Some symptoms are hard to say out loud. Talos is a chat and voice assistant that asks sensitive health questions before the appointment. The patient reads and approves a summary, then shows it to the doctor as a QR code.</p>}
      facts={[
        ['My part', 'UX engineer and system architect: the architecture, the AI integration, the prompts that shape the conversation, and deployment'],
        ['Team', 'Four students, with Harshith Arava, Vishakha Thakur and Donya Davoodi'],
        ['When', 'January to May 2026, for the course Conversational AI (HTI.560) at Tampere University'],
        ['See it', <><Out href="https://garvmalik.github.io/talos-app">Live app</Out> <Out href="https://github.com/GarvMalik/talos-app">GitHub</Out> <Out href={SAMPLE_SUMMARY}>Sample summary</Out></>],
      ]}
    >
      <Sec title="People leave things out. Often the reason is shame.">
        <p>Patients hold back details about mental health, substance use or sex because they fear being judged. A short appointment leaves little time to build trust. Yet people already tell AI tools things they find hard to say, and <Out href="https://doi.org/10.1136/bmj.s124">an editorial in The BMJ</Out> argues that clinicians need to adapt.</p>
        <p>We asked whether an assistant could collect those details before the appointment, without judging, without diagnosing, and with the patient in control of what the doctor sees.</p>
        <p className="small-print">To try the AI chat you need a free Groq key, which I don’t publish. Without one, open the sample summary above, or <a href={`mailto:${EMAIL}`}>ask me for a walkthrough</a>.</p>
      </Sec>

      <Sec
        title="Acknowledge the answer. Don’t perform sympathy."
        side={<Fig {...phone('voice-listening')} alt="Talos in voice mode. It says: Thanks for sharing. How long have you been experiencing this decrease in appetite?" cap="Voice mode: a short acknowledgement, then the next question." />}
      >
        <p>In <Out href="https://doi.org/10.1145/3613904.3641913">a CHI 2024 study with 33 clinic patients</Out>, an AI chatbot sometimes used so much empathetic language that it seemed insincere.</p>
        <p>So we kept Talos short. It says “I understand” or “Thanks for sharing”, and moves on. It doesn’t claim feelings it can’t have.</p>
      </Sec>

      <Sec
        title="Never force a yes or a no"
        flip
        side={<Fig {...phone('chat-typing')} alt="Talos’s chat: four suggested answers, a text field, and two buttons, Prefer not to answer and Skip this question" cap="Suggested answers above, two ways out below. The text field is always there too." />}
      >
        <p>“I guess… maybe?” is a normal answer to a health question. Every question comes with two to four suggested answers and a text field, so nobody has to find the right words first.</p>
        <p>In the text chat, “Prefer not to answer” and “Skip this question” stay on screen the whole time. The first message also says that skipping is fine.</p>
      </Sec>

      <Sec
        title="Talos asks. It doesn’t diagnose."
        side={<Fig {...phone('emergency', 1996, 662)} alt="Talos’s emergency screen with contact numbers" cap="Emergency numbers have their own screen, one tap from home." />}
      >
        <p>The hardest part was the line between collecting information and giving medical advice. I wrote that line into the prompt as rules, and revised them many times while we built the chat. These four run in the live app:</p>
        <Rows items={[
          ['Single focus', 'Ask exactly ONE question at a time.'],
          ['Zero diagnosis', 'Do not label conditions. Focus on symptoms, feelings, and intensity.'],
          ['Crisis safety', 'If self-harm is mentioned, provide emergency contacts immediately, then continue.'],
          ['Handling refusals', 'If they skip, say “No problem, let’s move on” and ask the next point.'],
        ]} />
        <p>Complex medical questions are passed back to the professional.</p>
      </Sec>

      <Sec
        title="Nobody knows their doctor’s email"
        under={<div className="handoff">
          <Fig src="/talos/qr-handoff.jpg" w={786} h={1713} phone alt="Talos’s handoff screen: a QR code with the title Show this to your doctor, using sample data" cap="What the patient holds up. Sample data." />
          <Fig src="/talos/doctor-view.jpg" w={1400} h={922} sizes="(max-width: 899px) 92vw, 900px" alt="The doctor’s view after scanning: a one-page summary with pre-screening notes, using sample data" cap={<>What the doctor sees after scanning: one page, ready to print. The last line reads “Patient preferred not to answer the question about alcohol use”, so the doctor can see what the patient chose not to answer.</>} />
        </div>}
      >
        <p>Our plan was to email the summary to the doctor. Then we asked a simple question: which patient knows that address? So I replaced email with a QR code that the doctor scans at the appointment.</p>
        <p>The whole summary is packed into the link, in a part of the address that browsers never send to a server. The handoff uploads nothing. You can <Out href={SAMPLE_SUMMARY}>open the doctor’s view with sample data</Out>.</p>
      </Sec>

      <Sec
        title="The patient sees it first"
        under={<div className="set">
          <Fig {...phone('home', 1434, 662)} alt="Talos’s home screen: Start Screening, Past Summaries, Emergency Protocols" cap={<><b>Start</b> One main action, and a promise of how long it takes.</>} />
          <Fig {...phone('chat-summary')} alt="The summary a patient reviews, with buttons to delete everything or submit" cap={<><b>Review</b> Read it, delete it, or send it. Nothing goes to the doctor before this.</>} />
          <Fig {...phone('past-summaries', 1513, 662)} alt="A list of past summaries" cap={<><b>Past summaries</b> Kept in the browser, deleted after 30 days.</>} />
          <Fig {...phone('settings', 1855, 662)} alt="Talos’s settings" cap={<><b>Settings</b> The interface comes in ten languages.</>} />
        </div>}
      >
        <p>There is no database. Summaries stay in the browser. But the chat isn’t fully private: text and recordings go to Groq, and spoken replies go to ElevenLabs if that voice is on.</p>
      </Sec>

      <Sec
        title="Who did what"
        under={<Rows items={[
          ['Me, in the course', 'System architecture, AI integration, prompt design and deployment.'],
          ['Me, afterwards', 'The QR handoff, the interface in ten languages, an optional intake form, automatic deletion after 30 days, and an accessibility pass.'],
          ['Harshith Arava', 'Front-end development and responsive styling.'],
          ['Vishakha Thakur', 'Voice output and error recovery.'],
          ['Donya Davoodi', 'Local storage, privacy and evaluation measures.'],
        ]} />}
      >
        <p>We demonstrated the working app live to the course staff.</p>
        <p>Llama 4 Scout, running on Groq, asks 15 to 20 questions. It replies in a fixed JSON format, so each answer also brings the buttons for the next question. Whisper turns speech into text, and listening stops by itself after about two seconds of silence.</p>
      </Sec>

      <Sec
        title="What it doesn’t prove yet"
        under={<Rows items={[
          ['No patient testing', 'We don’t know yet whether people really share more with Talos. The next step is to compare it with a standard intake form and measure how easy it feels to open up.'],
          ['Skipping by voice', 'Voice mode has no visible skip button. The patient has to say it, which is the wrong moment to ask for extra effort.'],
          ['Outside services', 'The AI runs on a third-party service. A real clinic would need a data-processing agreement, or a model that runs on its own systems.'],
        ]} />}
      >
        <p>Writing a prompt is interaction design. Getting safe, predictable, one-question-at-a-time dialogue took weeks of small changes, not one good paragraph.</p>
        <p>I now design the unhappy path as carefully as the happy one. When someone may be anxious or in pain, an error message or a loading state is part of the care.</p>
      </Sec>
    </Case>
  )
}

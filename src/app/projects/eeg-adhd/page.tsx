import { Bars, Case, Rows, Sec } from '../../ui/parts'

export default function Eeg() {
  return (
    <Case
      slug="eeg-adhd"
      lead={<p>On six-second pieces of these recordings, yes: my best model labelled 98.53% of them correctly. That is not the same as diagnosing a child, and this page explains why.</p>}
      facts={[
        ['My part', 'Sole researcher and author, supervised by Dr. Devanjali Relan'],
        ['When', 'March to July 2024'],
        ['What', 'Final thesis (Practice School III report) for my bachelor’s degree in computer science at BML Munjal University'],
        ['Read it', <a key="pdf" href="/garv-malik-thesis-eeg-adhd.pdf" download>Download the thesis (PDF, 25 pages)</a>],
      ]}
    >
      <Sec title="Diagnosis still leans on checklists">
        <p>ADHD often continues into adulthood and affects learning, friendships and quality of life. Diagnosing it early is hard, because it relies on clinicians’ observations and reports from parents and teachers.</p>
        <p>EEG records the brain’s electrical activity from outside the head. Earlier research had found patterns that differ in children with ADHD. I wanted to see how well machine learning could pick them up.</p>
      </Sec>

      <Sec
        title="Two very different routes, the same score"
        under={<Bars label="Accuracy on six-second segments" max={100} items={[
          ['Extra Trees', 75, '75%'], ['Random Forest', 81, '81%'], ['AdaBoost', 90, '90%'], ['Logistic Regression', 91, '91%'], ['Gradient Boosting', 95, '95%'], ['XGBoost', 97.8, '97.8%'], ['LightGBM', 98.5, '98.5%'], ['CNN', 98.53, '98.53%'],
        ]} />}
      >
        <p>I tested seven classic models on features I chose and computed, and one neural network (a CNN) on the raw signal.</p>
        <p>LightGBM and the CNN ended almost level, but got there in opposite ways: one from my features, the other by finding its own. Watching a model learn its own features, instead of relying on the ones I had engineered, was a turning point for me.</p>
        <p>The CNN needed time. After 50 rounds of training it was at 78.76%. After 3,000 it reached 98.53%.</p>
      </Sec>

      <Sec title="What 98.53% does and doesn’t mean">
        <p>The accuracy is for six-second segments, not for children. Each recording was cut into many short pieces that overlap by one second, and tenfold cross-validation was run on those pieces. I kept an index of which child each piece came from, but the thesis doesn’t report keeping a child’s pieces together in one fold.</p>
        <p>So pieces from the same child may be in both the training and the test data. The result shows that the models can tell these segments apart. It doesn’t show how they would do with a child they have never seen, and that is the test that would matter in a clinic.</p>
        <p className="small-print">The numbers here come from the results chapter. The abstract gives 95% for the neural network, and LightGBM appears as both 98.5% and 98.40%.</p>
      </Sec>

      <Sec
        title="The recordings"
        under={<Rows items={[
          ['Children', '121, aged 7 to 12: 61 with ADHD and 60 without. Psychiatrists made the diagnoses using DSM-5 criteria.'],
          ['Balance', '98 boys (48 with ADHD) and 23 girls (13 with ADHD). The groups are balanced for ADHD, but not for gender.'],
          ['Task', 'The children counted cartoon characters in pictures, 5 to 16 in each. A new picture came straight after every answer, which kept their attention on the screen.'],
          ['Signal', '19 channels at 128 Hz, with electrodes in the standard 10-20 positions. Length varied, because each child worked at their own pace.'],
        ]} />}
      />

      <Sec
        title="From signal to answer"
        under={<Rows items={[
          ['1. Clean up', 'Load the files, name the channels and cut the recordings into six-second segments, using the MNE library.'],
          ['2. Describe', 'For the classic models: time-domain features for every channel, such as mean, variance, peak-to-peak, RMS, skewness and kurtosis.'],
          ['3. Compare', 'Seven classifiers, each with six ways of scaling the data. 80/20 split, with tenfold cross-validation.'],
          ['4. Learn directly', 'A CNN with five blocks (Conv1D, batch normalisation, LeakyReLU, max-pooling, dropout 0.4), then layers of 48, 32 and 1. Adam at a learning rate of 0.0003, binary cross-entropy, tenfold cross-validation.'],
        ]} />}
      />

      <Sec title="What I carried into design">
        <p>I did this before I moved to UX, but the research habits stayed with me. Taking a project from raw signal to a tested model taught me what it means to work with evidence.</p>
        <p>ADHD can affect how children use any interface: attention, impulsivity, how quickly they respond. Having studied it at the level of the signal makes me think differently about designing for people whose attention works in different ways.</p>
        <p><a className="btn" href="/garv-malik-thesis-eeg-adhd.pdf" download>Download the thesis</a></p>
      </Sec>
    </Case>
  )
}

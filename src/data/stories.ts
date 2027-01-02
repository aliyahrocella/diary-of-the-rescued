const panels = import.meta.glob('../assets/story-panels/*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
}) as Record<string, string>

const image = (name: string) => panels[`../assets/story-panels/${name}.webp`]

export type Choice = { label: string; next: string }
export type StoryNode = {
  id: string
  entry: string
  title: string
  text: string
  illustration: string
  illustrationAlt: string
  choices?: Choice[]
  next?: string
  audioSrc?: string
  ending?: boolean
  endingLabel?: string
}
export type Story = {
  id: 'alley' | 'noones'
  title: string
  subtitle: string
  traits: string[]
  catName: string
  image: string
  alt: string
  color: 'peach' | 'lavender'
  nodes: Record<string, StoryNode>
  start: string
}

export const stories: Story[] = [
  {
    id: 'alley', title: 'The Alley Cat', subtitle: 'A cautious Persian, learning the shape of home.',
    traits: ['Cautious', 'Observant'], catName: 'Raya', image: image('raya-portrait'),
    alt: 'Raya, a fluffy white Persian cat with a plum collar.', color: 'lavender', start: 'open-1',
    nodes: {
      'open-1': { id: 'open-1', entry: 'Entry 01 · Before the door', title: 'I knew every quiet corner', next: 'open-2', illustration: image('raya-01-opening'), illustrationAlt: 'Raya tucked beneath a parked tricycle in her familiar alley.', text: 'The alley had its own map: the cool patch beneath a parked tricycle, the dry ledge when rain came, the kind neighbor who left a little food by the gate. I knew where to go. I knew when to disappear.' },
      'open-2': { id: 'open-2', entry: 'Entry 02 · A new room', title: 'Then someone waited', next: 'first', illustration: image('raya-02-opening'), illustrationAlt: 'Raya in a safe but unfamiliar room, staying close to a corner.', text: 'A pair of hands carried me somewhere unfamiliar. I found the corner first. From there, I watched the room breathe: a door, a bowl, a person who moved slowly and did not ask me to be brave.' },
      'first': { id: 'first', entry: 'Branch point 1 · First choice', title: 'The food is close', illustration: image('raya-03-first-choice'), illustrationAlt: 'Food is set down close to Raya while her caretaker waits quietly.', text: 'They set a little food down close to me and stayed nearby. My stomach says yes. The rest of me is still deciding.', choices: [
        { label: 'Take one careful step toward the food', next: 'path-a' },
        { label: 'Stay tucked away and watch', next: 'path-b' },
      ] },
      'path-a': { id: 'path-a', entry: 'Path A · A careful step', title: 'I came a little closer', next: 'branch-2a', illustration: image('raya-04-path-a'), illustrationAlt: 'Raya carefully steps toward the food while the caretaker gives her space.', text: 'I came close enough to eat. The person did not reach for me or move too quickly. When the bowl was empty, I stayed in the room a little longer.' },
      'path-b': { id: 'path-b', entry: 'Path B · Keeping watch', title: 'I stayed where I felt safe', next: 'branch-2b', illustration: image('raya-05-path-b'), illustrationAlt: 'Raya watches from behind a doorway, still choosing to hide.', text: 'I watched from behind the doorway. The person left food, then went about their day. The open way outside was still there, and so was the familiar street.' },
      'branch-2a': { id: 'branch-2a', entry: 'Branch point 2A · Second choice', title: 'There are other cats here', illustration: image('raya-06-branch-2a'), illustrationAlt: 'Raya meets the cats already living in the home.', text: 'A few cats already live here. They look my way, then return to their naps. There is room for me to come closer, or to keep my own little space.', choices: [
        { label: 'Say hello and see if we might be friends', next: 'outcome-a1' },
        { label: 'Stay close, but keep a little space', next: 'outcome-a2' },
      ] },
      'branch-2b': { id: 'branch-2b', entry: 'Branch point 2B · Second choice', title: 'No one rushes me', illustration: image('raya-07-branch-2b'), illustrationAlt: 'Raya considers approaching after her caretaker has patiently given her time.', text: 'Days pass. The person leaves food, then sits a little farther away. Their patience makes the room feel safer. The open door is still there, and so is the familiar street beyond it.', choices: [
        { label: 'Let their quiet patience bring me closer', next: 'outcome-b1' },
        { label: 'Slip outside and keep my old route', next: 'outcome-b2' },
      ] },
      'outcome-a1': { id: 'outcome-a1', entry: 'Path A · Outcome A1', title: 'A gentle hello', next: 'end-home', illustration: image('raya-08-outcome-a1'), illustrationAlt: 'Raya begins to bond with the resident cats in her foster home.', text: 'I rested near the other cats. One day, I chose the sunny cushion beside them. Nobody hurried me. I was beginning to feel that this room could belong to me, too.' },
      'outcome-a2': { id: 'outcome-a2', entry: 'Path A · Outcome A2', title: 'Close, in my own way', next: 'end-community', illustration: image('raya-09-outcome-a2'), illustrationAlt: 'Raya rests by the other cats while keeping a little distance.', text: 'I stayed nearby, but kept a little space between us. The kind neighbor still left food and a dry place to rest. I could be cared for without becoming anyone’s indoor cat.' },
      'outcome-b1': { id: 'outcome-b1', entry: 'Path B · Outcome B1', title: 'The room grew familiar', next: 'end-community', illustration: image('raya-10-outcome-b1'), illustrationAlt: 'Raya accepts gentle care after her caretaker patiently waits for her trust.', text: 'At last, I came closer when the person sat quietly. I still decide when I want to be touched. Each day, there is food, a dry place to rest, and someone who knows to give me room.' },
      'outcome-b2': { id: 'outcome-b2', entry: 'Path B · Outcome B2', title: 'The street remembered me', next: 'end-reunited', illustration: image('raya-11-outcome-b2'), illustrationAlt: 'Raya returns to her familiar neighborhood route on her own.', text: 'I slipped outside and followed the route I knew. The street was familiar, but a neighbor noticed me and remembered a missing-cat post that had been shared nearby.' },
      'end-home': { id: 'end-home', entry: 'Ending 1 · Adopted into a home', ending: true, endingLabel: 'Adopted into a home', title: 'A place at the window', illustration: image('raya-12-ending-1'), illustrationAlt: 'Raya rests by a favorite window in her permanent home, with resident cats nearby.', text: 'I learned the household’s soft sounds one by one. A foster room became a home, and the cats who once watched me became my neighbors in the sun. Now I have a favorite window, a full bowl, and a name said gently.' },
      'end-community': { id: 'end-community', entry: 'Ending 2 · Community-cared animal', ending: true, endingLabel: 'Community-cared animal', title: 'A familiar face at the gate', illustration: image('raya-13-ending-2'), illustrationAlt: 'Raya has food and a dry place to rest near a familiar gate.', text: 'I still choose when to come close. Each day, there is food, a dry place to rest, and someone who knows to give me room. I am not anyone’s indoor cat. I am still cared for, and this little corner knows me.' },
      'end-reunited': { id: 'end-reunited', entry: 'Ending 3 · Reunited with an owner', ending: true, endingLabel: 'Reunited with an owner', title: 'Someone knew my face', illustration: image('raya-14-ending-3'), illustrationAlt: 'Raya is gently reunited with the owner who had been searching for her.', text: 'A neighbor recognized me from a lost-pet post and contacted the person who had been looking for me. They came with my old name. I knew that voice. This time, I followed it home.' },
    },
  },
  {
    id: 'noones', title: 'No one’s cat', subtitle: 'A Puspin known by the whole street, waiting for one hello.',
    traits: ['Streetwise', 'Independent'], catName: 'Kidlat', image: image('kidlat-portrait'),
    alt: 'Kidlat, a short-haired orange tabby Puspin.', color: 'peach', start: 'open-1',
    nodes: {
      'open-1': { id: 'open-1', entry: 'Entry 01 · The neighborhood', title: 'A little bit everyone’s', next: 'open-2', illustration: image('kidlat-01-opening'), illustrationAlt: 'Kidlat rests on a shady neighborhood step near a water bowl.', text: 'The bakery lady knew I liked the shady step. The family by the corner left water out. Someone else called me “boss” when I crossed the road. I belonged a little to everyone, and completely to no one.' },
      'open-2': { id: 'open-2', entry: 'Entry 02 · The drive', title: 'A day full of new sounds', next: 'first', illustration: image('kidlat-02-opening'), illustrationAlt: 'A rescue volunteer brings Kidlat to an adoption event in an open carrier.', text: 'A rescue volunteer brought me to an adoption day. The room is bright. People pass by in little waves. My carrier is open, and I can watch them from somewhere safe.' },
      'first': { id: 'first', entry: 'Branch point 1 · First choice', title: 'Someone stops by', illustration: image('kidlat-03-first-choice'), illustrationAlt: 'Visitors approach Kidlat’s open carrier at an adoption event.', text: 'Shoes, voices, footsteps. A few people slow down near my carrier. I lift my head and decide how much of myself to show.', choices: [
        { label: 'Greet the visitors with a curious little sniff', next: 'path-a' },
        { label: 'Wait quietly at the back and watch', next: 'path-b' },
      ] },
      'path-a': { id: 'path-a', entry: 'Path A · Meeting visitors', title: 'I showed them my curious side', next: 'branch-2a', illustration: image('kidlat-04-path-a'), illustrationAlt: 'Kidlat sniffs a visitor’s hand from the safety of his carrier.', text: 'I leaned forward for a careful sniff. The visitors smiled and gave me time. A lively family came by, then a quiet young adult sat beside my carrier.' },
      'path-b': { id: 'path-b', entry: 'Path B · Watching quietly', title: 'I stayed near the back', next: 'branch-2b', illustration: image('kidlat-05-path-b'), illustrationAlt: 'Kidlat waits quietly at the back of his carrier as visitors pass.', text: 'Most people moved along. One older man circled back again and again, grumbling about the heat, the crowd, and the adoption fee. I noticed he kept looking in.' },
      'branch-2a': { id: 'branch-2a', entry: 'Branch point 2A · Second choice', title: 'Two kinds of kind', illustration: image('kidlat-06-branch-2a'), illustrationAlt: 'Kidlat notices a lively family and a quiet young adult at the adoption event.', text: 'The lively family smiled when I came closer. Later, a quiet young adult sat by my carrier for a long while, saying little. Both left room for me to choose.', choices: [
        { label: 'Lean toward the lively family', next: 'outcome-a1' },
        { label: 'Stay near the quiet visitor', next: 'outcome-a2' },
      ] },
      'branch-2b': { id: 'branch-2b', entry: 'Branch point 2B · Second choice', title: 'The one who came back', illustration: image('kidlat-07-branch-2b'), illustrationAlt: 'A grumpy-looking older man returns to Kidlat’s carrier for a third time.', text: 'The older man came back a third time. He still complained about the heat, the crowd, and the fee. He pretended not to be interested, but I noticed that he kept looking in.', choices: [
        { label: 'Come closer and meet him', next: 'outcome-b1' },
        { label: 'Return to the shelter for now', next: 'outcome-b2' },
      ] },
      'outcome-a1': { id: 'outcome-a1', entry: 'Path A · Outcome A1', title: 'A lively hello', next: 'end-family', illustration: image('kidlat-08-outcome-a1'), illustrationAlt: 'Kidlat approaches the lively family, who greet him gently.', text: 'I leaned toward the lively family. They let me come close at my own pace, and their children listened when the volunteer showed them how to be gentle.' },
      'outcome-a2': { id: 'outcome-a2', entry: 'Path A · Outcome A2', title: 'The quiet visitor stayed', next: 'end-companion', illustration: image('kidlat-09-outcome-a2'), illustrationAlt: 'Kidlat stays near a quiet young adult who waits patiently beside his carrier.', text: 'I stayed near the quiet visitor. They sat with me without asking me to perform or hurry. When they returned, I was ready to go with them.' },
      'outcome-b1': { id: 'outcome-b1', entry: 'Path B · Outcome B1', title: 'I came to the bars', next: 'end-senior', illustration: image('kidlat-10-outcome-b1'), illustrationAlt: 'Kidlat cautiously approaches the older man at the adoption event.', text: 'I came closer to the bars. The older man stopped grumbling long enough to meet me. He returned the next week and asked for the quiet cat from the back of the carrier.' },
      'outcome-b2': { id: 'outcome-b2', entry: 'Path B · Outcome B2', title: 'Back at the shelter', next: 'end-senior', illustration: image('kidlat-11-outcome-b2'), illustrationAlt: 'Kidlat returns safely to the shelter while the older man looks back.', text: 'The event ended, and I went back to the shelter. The older man returned the following week and asked for the cat who had waited quietly at the back.' },
      'end-family': { id: 'end-family', entry: 'Ending 1 · Adopted into a home', ending: true, endingLabel: 'Adopted into a home', title: 'A home with room to play', illustration: image('kidlat-12-ending-1'), illustrationAlt: 'Kidlat plays gently with children in his new family home.', text: 'They came back with the papers finished and a carrier of their own. Their home is busy, warm, and full of new sounds. I have a sunny spot to nap in and small hands learning how to be gentle.' },
      'end-senior': { id: 'end-senior', entry: 'Ending 2 · A companion for a senior', ending: true, endingLabel: 'Becomes a companion for a grumpy senior citizen', title: 'He came back for me', illustration: image('kidlat-13-ending-2'), illustrationAlt: 'Kidlat rests beside the older man’s chair during his morning tea.', text: 'The grumpy man returned and asked for me. At home, we learned each other’s routines: his morning tea, my nap beside his chair. We keep good company.' },
      'end-companion': { id: 'end-companion', entry: 'Ending 3 · An emotional-support companion', ending: true, endingLabel: 'Becomes an emotional-support companion', title: 'We found a rhythm', illustration: image('kidlat-14-ending-3'), illustrationAlt: 'Kidlat sits close to the young adult, offering quiet company at home.', text: 'The quiet visitor came back. At home, I learned the small rituals that made difficult days easier: sitting close, sharing the calm, being there. They cared for me, and in my own cat way, I kept them company.' },
    },
  },
]

import alleyCatImage from '../assets/raya-cat-cutout.webp'
import noOnesCatImage from '../assets/kidlat-puspin-bg.webp'

export type Choice = { label: string; next: string; note?: string }
export type StoryNode = {
  id: string
  entry: string
  title: string
  text: string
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
    id: 'alley', title: 'The Alley Cat', subtitle: 'A cautious Persian, learning the shape of home.', traits: ['Cautious', 'Observant'], catName: 'Raya',
    image: alleyCatImage, alt: 'Raya, a fluffy white Persian cat with a plum collar, sitting upright.', color: 'lavender', start: 'open-1',
    nodes: {
      'open-1': { id: 'open-1', entry: 'Entry 01 · Before the door', title: 'I knew every quiet corner', next: 'open-2', text: 'The alley had its own map: the cool patch beneath a parked tricycle, the dry ledge when rain came, the kind neighbor who left a little food by the gate. I knew where to go. I knew when to disappear.' },
      'open-2': { id: 'open-2', entry: 'Entry 02 · A new room', title: 'Then someone waited', next: 'first', text: 'A pair of hands carried me somewhere unfamiliar. I found the corner first. From there, I watched the room breathe: a door, a bowl, a person who moved slowly and did not ask me to be brave.' },
      'first': { id: 'first', entry: 'A small choice · 01', title: 'The food is close', text: 'They set a little food down and stayed nearby. My stomach says yes. The rest of me is still deciding.', choices: [
        { label: 'Take one careful step toward the food', next: 'approach' },
        { label: 'Stay tucked away and watch', next: 'hide' },
      ] },
      'approach': { id: 'approach', entry: 'A small choice · 02A', title: 'There are other cats here', text: 'I have made it as far as the sunny part of the room. A few cats live here already. They look my way, then go back to their naps.', choices: [
        { label: 'Say hello and see if we might be friends', next: 'end-home' },
        { label: 'Stay close, but keep a little space', next: 'end-community' },
      ] },
      'hide': { id: 'hide', entry: 'A small choice · 02B', title: 'No one rushes me', text: 'Days pass. The person leaves food, then sits a little farther away. The open door is there, but so is the familiar street beyond it.', choices: [
        { label: 'Let their quiet patience bring me closer', next: 'end-community' },
        { label: 'Slip outside and keep my old route', next: 'end-reunited' },
      ] },
      'end-home': { id: 'end-home', entry: 'The ending · 01', ending: true, endingLabel: 'Adopted into a home', title: 'A place at the window', text: 'I learned the household’s soft sounds one by one. A foster room became a home, and the cats who once watched me became my neighbors in the sun. Now I have a favorite window, a full bowl, and a name said gently.' },
      'end-community': { id: 'end-community', entry: 'The ending · 02', ending: true, endingLabel: 'Community-cared animal', title: 'A familiar face at the gate', text: 'I still choose when to come close. Each day, there is food, a dry place to rest, and someone who knows to give me room. I am not anyone’s indoor cat. I am still cared for, and this little corner knows me.' },
      'end-reunited': { id: 'end-reunited', entry: 'The ending · 03', ending: true, endingLabel: 'Reunited with an owner', title: 'Someone knew my face', text: 'A neighbor saw a photo shared nearby and recognized the markings around my eyes. The person who had been looking for me came with my old name. I knew that voice. This time, I followed it home.' },
    },
  },
  {
    id: 'noones', title: 'No one’s cat', subtitle: 'A Puspin known by the whole street, waiting for one hello.', traits: ['Streetwise', 'Independent'], catName: 'Kidlat',
    image: noOnesCatImage, alt: 'Kidlat, a short-haired orange Puspin resting on a porch in a warm storybook illustration.', color: 'peach', start: 'open-1',
    nodes: {
      'open-1': { id: 'open-1', entry: 'Entry 01 · The neighborhood', title: 'A little bit everyone’s', next: 'open-2', text: 'The bakery lady knew I liked the shady step. The family by the corner left water out. Someone else called me “boss” when I crossed the road. I belonged a little to everyone, and completely to no one.' },
      'open-2': { id: 'open-2', entry: 'Entry 02 · The drive', title: 'A day full of new sounds', next: 'first', text: 'A rescue volunteer brought me to an adoption day. The room is bright. People pass by in little waves. My carrier is open, and I can watch them from somewhere safe.' },
      'first': { id: 'first', entry: 'A small choice · 01', title: 'Someone stops by', text: 'Shoes, voices, footsteps. A few people slow down near my carrier. I lift my head and decide how much of myself to show.', choices: [
        { label: 'Greet the visitors with a curious little sniff', next: 'curious' },
        { label: 'Wait quietly at the back and watch', next: 'quiet' },
      ] },
      'curious': { id: 'curious', entry: 'A small choice · 02A', title: 'Two kinds of kind', text: 'A lively family smiles when I come closer. Later, a quiet young adult sits by my carrier for a long while. Both leave room for me to choose.', choices: [
        { label: 'Lean toward the lively family', next: 'end-family' },
        { label: 'Stay near the quiet visitor', next: 'end-companion' },
      ] },
      'quiet': { id: 'quiet', entry: 'A small choice · 02B', title: 'The one who came back', text: 'Most people move along. One older man circles back again and again, grumbling about the heat and the crowd. He pretends not to be interested. I notice he keeps looking in.', choices: [
        { label: 'Come closer to meet him', next: 'end-senior' },
        { label: 'Return to the shelter for now', next: 'end-senior' },
      ] },
      'end-family': { id: 'end-family', entry: 'The ending · 01', ending: true, endingLabel: 'Adopted into a home', title: 'A home with room to play', text: 'They came back with the papers finished and a carrier of their own. Their home is busy, warm, and full of new sounds. I have a sunny spot to nap in and small hands learning how to be gentle.' },
      'end-senior': { id: 'end-senior', entry: 'The ending · 02', ending: true, endingLabel: 'Becomes a companion for a grumpy senior citizen', title: 'He came back for me', text: 'The grumpy man returned the next week and asked for the quiet cat from the back of the carrier. At home, we learned each other’s routines: his morning tea, my nap beside his chair. We keep good company.' },
      'end-companion': { id: 'end-companion', entry: 'The ending · 03', ending: true, endingLabel: 'Becomes an emotional-support companion', title: 'We found a rhythm', text: 'The quiet visitor came back. At home, I learned the small rituals that made difficult days easier: sitting close, sharing the calm, being there. They cared for me, and in my own cat way, I kept them company.' },
    },
  },
]






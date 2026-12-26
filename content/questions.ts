import type {Path} from './model.ts'

const paths: Record<string,Path> = {
  desert:{
    title:'The school of the desert',
    question:'What were these men and women trying to become free for?',
    art:'nile',
    intro:'A man sits down at his work and gets up from it. A woman wrings out a piece of washing. The people who kept these stories could have saved a great deal of trouble by handing down a list of rules. Watch what would have been lost.',
    steps:[
      ['antony-rope','Take the first two appeals to God together. Antony longs for help with his thoughts, then for an explanation of the way the world is run. What sort of answer does each receive?'],
      ['syncletica','A woman wants to settle once for all whether it is good to own nothing. Syncletica’s reply depends on how much wringing a piece of cloth can stand. How could the very practice that frees one person ruin another?'],
      ['moses-smoke','We have heard the argument for making distinctions. Now try making one from a distance. The neighbours can see smoke. How much can they know of Moses’ obedience to God?'],
      ['poemen-knees','Keep the anger in the first saying in mind when the elders ask a small question about keeping awake in church. What might pass for zeal in an angry man?'],
      ['poemen-mother','Keep the picture of the sleeping brother in mind. Follow the same teacher home to a door he shuts in his mother’s face. Let her speak to the very end.']
    ],
    difficulty:['Two claims on the same hands','The men mean to see their mother again. She goes away glad of that promise. To discount her joy would be a curious way of honouring her. But she has asked what harm there could be in seeing them now, and has had no answer. Does hope of the resurrection give a son the right to ask this of her? A story told in praise of renunciation gives us no leave to abandon a dependant.'],
    returnTo:['poemen-knees','Listen again for who first breaks the silence with the man who cannot bring himself to speak. Perhaps one freedom the desert offered was the freedom to be the one who has to move. Who had to move in the story at the door?'],
    longer:['syncletica','Stay with one teacher long enough for the question to come back to her. What happens when the woman who knows which cloth will tear is herself so ill that others must decide how to care for her?']
  }
}
export default paths

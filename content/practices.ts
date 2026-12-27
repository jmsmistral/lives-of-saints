import {prayer} from './prayer.ts'
import {conversion} from './conversion.ts'
import {mercy} from './mercy.ts'
import {words} from './words.ts'
import type {Term} from './model.ts'

export const terms: Record<string,Term> = {...prayer,...conversion,...mercy,...words}
export const chapters=[
  {title:'At prayer',art:'neophytos',lead:'Neophytos noticed that his monks were quicker to answer the call to dinner than the call to church.',reading:'neo-wood',keys:Object.keys(prayer)},
  {title:'A change of heart',art:'poemen',lead:'A brother has fallen asleep in church. Poemen has an unexpected use for his own knees.',reading:'poemen-knees',keys:Object.keys(conversion)},
  {title:'The work of love',art:'elizabeth',lead:'There is a difference between having bread to give away and being free to decide who will eat it.',reading:'elizabeth',keys:Object.keys(mercy)},
  {title:'Reading a Life',art:'sarahBasket',lead:'Two stories about an old woman by the river. In one she never looks at the water. In the other, nobody sees her.',reading:'sarah-calendar',keys:['life','hagiography','synaxarion','martyrology','martyrdom']},
  {title:'The life of the Church',art:'paten',lead:'A priest preparing bread for the Eucharist handles a knife. In the same few moments he remembers people by name.',reading:'cabasilas',keys:['troparion','theotokos','icons','veneration','relics','baptism','eucharist','theosis','grace']}
]
// Short secondary headings that a reader of the original sources might know.
export const headwords:Record<string,string>={
  hours:'Psalter',silence:'Hesychia',watchfulness:'Nepsis',thoughts:'Logismoi',
  asceticism:'Askesis',repentance:'Metanoia',compunction:'Penthos',elder:'Старец',
  'holy-folly':'Юродство',fasting:'Abstinence',mercy:'Works of mercy',dying:'Viaticum',remembrance:'Memento mori',
  life:'Vita',synaxarion:'Synaxarium',troparion:'Kontakion',theotokos:'Mother of God',
  veneration:'Glorification',theosis:'Deification',icons:'Iconostasis'
}

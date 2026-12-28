import {s,type Batch} from './batch.ts'
import {nyssen} from './nyssa-texts.ts'

const day='2026-12-28'
const work='nyssa-song'
const title='Homilies on the Song of Songs'
const file='https://www.sbl-site.org/wp-content/uploads/2024/11/GregoryofNyssa_Norris_SBL.pdf'
const norris='Richard A. Norris Jr.'
const volume='Writings from the Greco-Roman World 13, Society of Biblical Literature, Atlanta, 2012.'
const sources={
  zaSong:s(title,nyssen,'Tr. '+norris+' Facing Greek. '+volume+' The publisher’s complete PDF, about 3 MB. English on the odd pages from 3 to 499. For printed Arabic numbers add 54 in the PDF viewer.',file,'Free','English and Greek',day),
  zaOrder:s('Gregory of Nyssa · '+title,nyssen,'Tr. '+norris+' '+volume+' Paperback, ISBN 9781589831056.','https://cart.sbl-site.org/books/061613P','Purchase','English and Greek',day),
  zaIntro:s('Gregory of Nyssa and His Fifteen Homilies on the Song of Songs',norris,'Introduction to '+title+', pp. xiii–liv. '+volume+' The Roman page numbers match the page count of this PDF.',file,'Free','English',day)
}

export default {
  sources,
  books:{
    [work]:{title,by:nyssen,genre:'Commentary',art:'nyssa',scope:'Preface and fifteen homilies · Greek and English',
      note:'A woman writes to ask for help with a love poem. The man who undertakes to give it begins by saying how little she needs his help. [Read his letter to Olympias](#/read/olympias-request). By the end of it you will have met some of the other people who made this book possible.\n\nRead the lines of the Song at the head of each sermon before trying to follow the preacher. Keep your own sense of the lovers and their world. Gregory will ask what each of the senses can tell us about a Bridegroom whom no one can see. It is worth knowing what he has had to leave behind to get there.',
      borrow:'Norris for both languages, the references beneath the English and the life of Gregory at the front. The entire published series is here. Gregory did not get to the end of the Song. In the last sentence of the preface he names two things he would need in order to finish.',
      editions:[
        ['zaSong','The letter to Olympias on p. 3. Greek opposite. English continues on p. 5.','page=57'],
        ['zaOrder','The same edition in print. For the paperback use the number ending in 1056.'],
        ['zaIntro','Life, setting and method. On the audience for the homilies turn to pp. xx–xxii.','page=13']
      ]},
  },
  extras:{
    'nyssa-career':{title:'Two brothers in a divided province',person:'gregory-nyssa',
      reading:{source:'zaIntro',work,span:'Career and Major Writings · pp. xv–xix',anchor:'page=15',minutes:14,
        lead:'A short life by the translator of the sermons. Notice how much of what we know about the younger brother comes into focus when the elder one dies.',
        cue:'Begin below the first paragraph on p. xv at the heading on Gregory’s career. Read through p. xix. Stop as the section on the Song begins. In this introduction the page numbers are Roman.'},
      note:'Look back at the death of Basil and the two things Gregory wrote on creation. What sort of fidelity to a teacher involves taking the work further than he could? At his sister’s bedside try [the question of the machine that can speak](#/read/mac-machine). Who gets the better part in that discussion?'},
    'olympias-request':{title:'How Olympias got a book written',person:'olympias',
      reading:{source:'zaSong',work,span:'Preface to Olympias · p. 3',anchor:'page=57',minutes:3,
        lead:'The beginning and end of a letter from Gregory of Nyssa. We hear about a meeting and letters. How certain can we be about the nature of the request?',
        cue:'Read the greeting and the first paragraph of the preface on p. 3. Stop as Gregory introduces the objections of other church leaders.',
        second:{source:'zaSong',span:'The end of the preface · p. 13',anchor:'page=67',cue:'Read from Gregory’s disclaimer about writing for show to his hopes for more time. Stop before the notes.'},
        references:[['zaIntro','Norris on occasion and audience · pp. xx–xxii','page=20']]},
      note:'Someone wanted the work in writing. Other people had been taking notes while the bishop preached. He can see where those notes need supplementing. How much of a sermon that reaches us on paper belongs to a congregation? How much to the woman who asked?'}
  }
} satisfies Batch

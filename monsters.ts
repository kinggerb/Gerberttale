import { Monster } from './types';

export function createMonster(type: string): Monster {
  switch (type) {
    case 'snowdrake':
      return {
        name: 'Snowdrake', hp: 36, maxHp: 36, atk: 2, def: 7, exp: 35, gold: 18,
        sprite: 'snowdrake',
        acts: ['Check', 'Laugh', 'Heckle'],
        flavorTexts: ['* Snowdrake flutters its icy wings.','* Snowdrake is preparing a cold pun.','* The air grows chillier.','* Snowdrake is looking for an audience.'],
        mercyThreshold: 3, mercyProgress: 0,
      };
    case 'icecap':
      return {
        name: 'Ice Cap', hp: 46, maxHp: 46, atk: 2, def: 4, exp: 31, gold: 19,
        sprite: 'icecap',
        acts: ['Check', 'Compliment', 'Steal Hat'],
        flavorTexts: ['* Ice Cap struts proudly.','* Ice Cap adjusts its hat smugly.','* Ice Cap is showing off its hat.','* The ice hat gleams.'],
        mercyThreshold: 2, mercyProgress: 0,
      };
    case 'chilldrake':
      return {
        name: 'Chilldrake', hp: 50, maxHp: 50, atk: 3, def: 8, exp: 40, gold: 22,
        sprite: 'chilldrake',
        acts: ['Check', 'Ignore', 'Challenge'],
        flavorTexts: ['* Chilldrake is trying to look cool.','* Chilldrake kicks at the snow.','* Snowflakes swirl around Chilldrake.','* Chilldrake pretends not to care.'],
        mercyThreshold: 4, mercyProgress: 0,
      };
    case 'papyrus':
      return {
        name: 'PAPYRUS', hp: 680, maxHp: 680, atk: 4, def: 0, exp: 0, gold: 0,
        sprite: 'papyrus',
        acts: ['Check', 'Flirt', 'Insult', 'Spare'],
        flavorTexts: [
          '* PAPYRUS is rattling with excitement!',
          '* PAPYRUS poses heroically!',
          '* Bones are flying everywhere!',
          '* PAPYRUS is giving you a stern look!',
          '* PAPYRUS seems to be having fun.',
          '* The scent of spaghetti fills the air.',
        ],
        mercyThreshold: 8, mercyProgress: 0,
      };
    case 'woshua':
      return {
        name: 'Woshua', hp: 40, maxHp: 40, atk: 4, def: 5, exp: 40, gold: 28,
        sprite: 'woshua',
        acts: ['Check', 'Clean', 'Pet'],
        flavorTexts: [
          '* Woshua wags its tail.',
          '* Woshua is shaking water everywhere.',
          '* Woshua looks at you with big eyes.',
          '* Woshua is so fluffy and clean!',
        ],
        mercyThreshold: 2, mercyProgress: 0,
      };
    case 'shyren':
      return {
        name: 'Shyren', hp: 52, maxHp: 52, atk: 4, def: 0, exp: 45, gold: 30,
        sprite: 'shyren',
        acts: ['Check', 'Hum', 'Listen'],
        flavorTexts: [
          '* Shyren hums a melodic tune.',
          '* The music echoes through the cave.',
          '* Shyren dances in the water.',
          '* Shyren\'s song is hauntingly beautiful.',
        ],
        mercyThreshold: 3, mercyProgress: 0,
      };
    case 'onionsan':
      return {
        name: 'ONIONSAN', hp: 500, maxHp: 500, atk: 4, def: 0, exp: 0, gold: 0,
        sprite: 'onionsan',
        acts: ['Check', 'Cry', 'Hug', 'Console'],
        flavorTexts: [
          '* ONIONSAN glares at you with teary eyes.',
          '* ONIONSAN makes you cry somehow.',
          '* ONIONSAN throws onion slices!',
          '* The air smells like onions and sorrow.',
          '* ONIONSAN wipes a single tear.',
          '* ONIONSAN remembers what they lost.',
        ],
        mercyThreshold: 10, mercyProgress: 0,
      };
    case 'froggit':
      return { name:'Froggit',hp:30,maxHp:30,atk:2,def:4,exp:20,gold:10,sprite:'froggit',
        acts:['Check','Compliment','Threaten'],mercyThreshold:2,mercyProgress:0,
        flavorTexts:['* Froggit hops toward you.','* Froggit doesn\'t seem to know why it\'s fighting.','* Ribbit.','* Life is difficult for this enemy.'] };
    case 'loox':
      return { name:'Loox',hp:50,maxHp:50,atk:3,def:6,exp:30,gold:15,sprite:'loox',
        acts:['Check','Don\'t Pick On','Pick On'],mercyThreshold:2,mercyProgress:0,
        flavorTexts:['* Loox stares at you intensely.','* Loox is hoping you won\'t pick on it.','* Loox flexes its single eye menacingly.','* Stop picking on Loox!'] };
    case 'vegetoid':
      return { name:'Vegetoid',hp:42,maxHp:42,atk:3,def:6,exp:25,gold:12,sprite:'vegetoid',
        acts:['Check','Dinner','Devour'],mercyThreshold:2,mercyProgress:0,
        flavorTexts:['* Vegetoid came out of the earth!','* Vegetoid offers some healthy food.','* Plants can\'t talk, dummy.','* Vegetoid is making a strange face.'] };
    case 'toriel':
      return { name:'TORIEL',hp:440,maxHp:440,atk:4,def:0,exp:0,gold:0,sprite:'toriel_boss',
        acts:['Check','Talk','Spare','Hug'],mercyThreshold:12,mercyProgress:0,
        flavorTexts:['* TORIEL looks at you with sad eyes.','* TORIEL readies a fireball.','* TORIEL is trying to scare you away.','* Smells like butterscotch pie.','* TORIEL takes a deep breath.','* TORIEL averts her eyes.'] };
    default:
      return createMonster('froggit');
  }
}

export function getActResult(monster: Monster, act: string): { text: string[]; mercyGain: number } {
  switch (act) {
    case 'Check':
      return { text: [`* ${monster.name} — ATK ${monster.atk} DEF ${monster.def}`, `* HP: ${monster.hp}/${monster.maxHp}`], mercyGain: 0 };
    case 'Laugh':
      return { text: ['* You laugh at Snowdrake\'s joke.', '* It wasn\'t even funny... but Snowdrake looks pleased.'], mercyGain: 2 };
    case 'Heckle':
      return { text: ['* You heckle Snowdrake.', '* Its confidence wavers...'], mercyGain: 1 };
    case 'Compliment':
      return { text: ['* You tell Ice Cap its hat looks nice.', '* Ice Cap is beaming with pride!'], mercyGain: 2 };
    case 'Steal Hat':
      return { text: ['* You reach for Ice Cap\'s hat.', '* Ice Cap flinches! But seems less hostile.'], mercyGain: 1 };
    case 'Ignore':
      return { text: ['* You ignore Chilldrake completely.', '* Chilldrake seems bothered.'], mercyGain: 1 };
    case 'Challenge':
      return { text: ['* You challenge Chilldrake to a snowball fight.', '* It respects your courage.'], mercyGain: 2 };
    case 'Flirt':
      return { text: ['* You flirt with PAPYRUS.', '* PAPYRUS turns bright orange!', '* "W-WOWIE! NOBODY\'S EVER..."', '* "...FLIRTED WITH ME BEFORE!!"'], mercyGain: 2 };
    case 'Insult':
      return { text: ['* You tell PAPYRUS his puzzles were too easy.', '* "WHAT?! TOO EASY?!"', '* "I\'LL SHOW YOU! NEXT TIME..."', '* PAPYRUS looks determined to improve.'], mercyGain: 1 };
    case 'Spare':
      return { text: ['* You tell PAPYRUS you don\'t want to fight.', '* "BUT... THE FIGHT IS THE BEST PART!"', '* PAPYRUS considers your words...'], mercyGain: 3 };
    case 'Clean':
      return { text: ['* You give Woshua a bath!', '* Woshua is now the cleanest creature in the cave!'], mercyGain: 2 };
    case 'Pet':
      return { text: ['* You pet Woshua gently.', '* Woshua purrs and licks your hand.'], mercyGain: 1 };
    case 'Hum':
      return { text: ['* You hum along with Shyren.', '* Shyren blushes and sings louder.'], mercyGain: 2 };
    case 'Listen':
      return { text: ['* You listen quietly to Shyren\'s song.', '* The music fills the cave with warmth.'], mercyGain: 1 };
    case 'Cry':
      return { text: ['* You start crying too.', '* ONIONSAN looks at you, surprised.', '* "WHY... WHY ARE YOU CRYING?"'], mercyGain: 2 };
    case 'Hug':
      return { text: ['* You hug ONIONSAN.', '* ONIONSAN freezes in shock.', '* "I... I DON\'T KNOW WHAT TO SAY..."'], mercyGain: 3 };
    case 'Console':
      return { text: ['* You tell ONIONSAN it\'s okay to be sad.', '* "R-really...? You don\'t think I\'m weird?"', '* ONIONSAN\'s tears slow down a little.'], mercyGain: 3 };
    // Ruins enemies — Froggit compliment handled by existing Compliment case above
    
    case 'Threaten':
      return { text: ['* You make a scary face at Froggit.', '* Froggit trembles...'], mercyGain: 1 };
    case "Don't Pick On":
      return { text: ['* You tell Loox you won\'t pick on it.', '* Loox is relieved!'], mercyGain: 2 };
    case 'Pick On':
      return { text: ['* You pick on Loox.', '* Loox is upset...', '* But less hostile now.'], mercyGain: 1 };
    case 'Dinner':
      return { text: ['* You ask Vegetoid to join you for dinner.', '* Vegetoid offers a healthy snack.'], mercyGain: 2 };
    case 'Devour':
      return { text: ['* You take a bite of Vegetoid\'s offering.', '* It\'s... actually pretty good.'], mercyGain: 1 };
    case 'Talk':
      return { text: ['* You try to talk to TORIEL.', '* "Please, my child... just go back upstairs."', '* She looks away sadly.'], mercyGain: 1 };
    default:
      return { text: ['* Nothing happened.'], mercyGain: 0 };
  }
}

function getUclLeagueWins(career) {
  if (!career || !Array.isArray(career.leagueSchedule)) return 0;
  return career.leagueSchedule.filter((m) => m.played && m.barcaGoals > m.oppGoals).length;
}

function getYouthPromotions(career) {
  if (!career) return 0;
  const fromCounter = career.youthPromotionsCount ?? 0;
  const fromRoster = Array.isArray(career.clubRoster)
    ? career.clubRoster.filter((p) => typeof p.id === 'string' && p.id.startsWith('masia-')).length
    : 0;
  return Math.max(fromCounter, fromRoster);
}

export const MILESTONE_LETTERS = [
  {
    id: 'letter-1',
    number: 1,
    sender: 'Lucas',
    milestoneLabel: 'Win your 1st official match as FC Barcelona Manager',
    checkUnlocked: (career) => (career.wins ?? 0) >= 1,
    getProgress: (career) => {
      const cur = Math.min(1, career?.wins ?? 0);
      return { current: cur, target: 1, label: `${cur}/1 Official Win` };
    },
    paragraphs: [
      "Hi arthur, im really sorry that I couldn't come to your bday party... Nevertheless I appreciate everything you've gave for me and our friendship so far... I really do wish for an amazing bday party you will have and happy birthday!!!",
    ],
    signOff: 'Sincerely\nLucas',
  },
  {
    id: 'letter-2',
    number: 2,
    sender: 'NITHILAN',
    milestoneLabel: 'Earn 5 official victories across all competitions',
    checkUnlocked: (career) => (career.wins ?? 0) >= 5,
    getProgress: (career) => {
      const cur = Math.min(5, career?.wins ?? 0);
      return { current: cur, target: 5, label: `${cur}/5 Official Wins` };
    },
    paragraphs: [
      'Heya, seems you finally turned 15, feels like you’ve been 14 for centuries atp. But like hey, as Dani says “3 years till you can get arrested”, and like they usually say, people get wiser as they grow older, but idk about us, i feel like im losing neurons by the day. But man, really, thanks for being there with the entire group for so many years, seems like we’ve been through thick and thin together. Hope you have an unreal birthday, and an awesome time when you finally go to the USA',
    ],
    signOff: '-NITHILAN',
  },
  {
    id: 'letter-3',
    number: 3,
    sender: 'Springveil_ (Pothuri Mrudil Chowdary)',
    milestoneLabel: 'Win 3 UEFA Champions League League Phase matches',
    checkUnlocked: (career) => getUclLeagueWins(career) >= 3,
    getProgress: (career) => {
      const cur = Math.min(3, getUclLeagueWins(career));
      return { current: cur, target: 3, label: `${cur}/3 UCL League Wins` };
    },
    paragraphs: [
      'Happy birthday Arthur or had birthday i dont know anymore, i hope you had a good birthday this year heard you were turning 15 wich alot scary how quick time passes quite sad that your leaving right after 4th ESO well hope its for the best? Idk well you should spend your last few month specially or smth (“insert heart felt speech”) well anyways have a good vacation lol',
    ],
    signOff: '-Springveil_ (Pothuri Mrudil Chowdary)',
  },
  {
    id: 'letter-4',
    number: 4,
    sender: 'Sofia',
    milestoneLabel: 'Promote 1 La Masia youth player in Transfers & Scouting',
    checkUnlocked: (career) => getYouthPromotions(career) >= 1,
    getProgress: (career) => {
      const cur = Math.min(1, getYouthPromotions(career));
      return { current: cur, target: 1, label: `${cur}/1 Youth Promoted` };
    },
    paragraphs: [
      'Hey Arthur! Tbh I don’t have much to say, but I hope you have (or had) a happy birthday (I mean, I hope ur happy in general) and that everything goes well for you!! Happy birthday,',
    ],
    signOff: 'Sofia',
  },
  {
    id: 'letter-5',
    number: 5,
    sender: 'Sashtik Gokulkumar',
    milestoneLabel: 'Qualify from the UCL League Phase into the Knockouts',
    checkUnlocked: (career) =>
      career.campaignPhase === 'KNOCKOUTS' ||
      career.campaignStatus === 'CHAMPION' ||
      (career.uclTitlesWon ?? 0) >= 1,
    getProgress: (career) => {
      const done =
        career?.campaignPhase === 'KNOCKOUTS' ||
        career?.campaignStatus === 'CHAMPION' ||
        (career?.uclTitlesWon ?? 0) >= 1;
      if (done) return { current: 1, target: 1, label: 'Qualified for Knockouts' };
      const played = Array.isArray(career?.leagueSchedule)
        ? career.leagueSchedule.filter((m) => m.played).length
        : 0;
      return { current: played, target: 8, label: `${played}/8 League Matches (Top 16 Needed)` };
    },
    paragraphs: [
      'Hey Arthur, Happy Birthday!!! It is wild to think we have been friends for 5 years now, since 4th grade. We have shared many funny and chaotic moments together and of course a few arguments too.. In the end, I am really glad we stayed friends all these years. One thing I really like about you is that you have always been a real friend to me. You never were too overprotective nor acted like you do not care. You just were there as a friend. Honestly, I really value that. I am really thankful to have you as one of my friends. It is sad knowing you are moving to the USA after this school year. I am definitely going to miss you, all the random things we do at school. Even though you will be away, I will not forget you or all the memories we made together. I hope we stay in touch and do not lose our friendship. Also, I hope you like the calculator!!! I bought it because you keep asking me for one in Physics and Economy. Now you finally have your own, so no more asking me! Anyway, happy birthday again! Hope you have a year ahead.. Do not forget us when you move to the USA! And thank you very much for being my friend !!!',
    ],
    signOff: '- Sashtik Gokulkumar',
  },
  {
    id: 'letter-6',
    number: 6,
    sender: 'Daniel',
    milestoneLabel: 'Win a domestic trophy (Supercopa de España or Copa del Rey)',
    checkUnlocked: (career) => (career.cupsWon ?? 0) >= 1,
    getProgress: (career) => {
      const cur = Math.min(1, career?.cupsWon ?? 0);
      return { current: cur, target: 1, label: `${cur}/1 Domestic Trophy` };
    },
    paragraphs: [
      'Happy birthday day dude! You are finally 15 now! Time passes by really quickly doesn’t it? I am so happy to be your friend man, you are the only one that has been friends with me since the very beginning, yes we had tough years I can’t lie and we also had our own arguments but we are still here to this very day. It’s also sad that once you finish 4th of eso you will immediatly go to the US to continue with your own life, I will miss you a lot man, I mean we can still talk to each other through discord but it’s not the same. Maybe I could go visit you! Although that’s going to be kind of difficult to do so but still I will try! I also know that you are most probably going to come back at some point to visit your parents, which maybe we could see each other too. Anyway man I hope you have a great day today with all of us, I love you so much as a friend and i’ll always be there for you if you need anything really.',
    ],
    signOff: '-Daniel',
  },
  {
    id: 'letter-7',
    number: 7,
    sender: 'Cotton candy.',
    milestoneLabel: 'Reach the UEFA Champions League Final',
    checkUnlocked: (career) =>
      career.skillStats?.highestRoundReached === 'FINAL' ||
      (career.uclTitlesWon ?? 0) >= 1,
    getProgress: (career) => {
      const reached =
        career?.skillStats?.highestRoundReached === 'FINAL' ||
        (career?.uclTitlesWon ?? 0) >= 1;
      const stage = career?.skillStats?.highestRoundReached ?? 'R16';
      return {
        current: reached ? 1 : 0,
        target: 1,
        label: reached ? 'Reached UCL Final' : `Best Stage: ${stage} (Need FINAL)`,
      };
    },
    paragraphs: [
      'HAPPY BIRTHDAY ARTHUR!!! Hope you have a good day and always stay funny and cool like you are. Enjoy your day!',
    ],
    signOff: 'Cotton candy.',
  },
  {
    id: 'letter-8',
    number: 8,
    sender: 'TOBY',
    milestoneLabel: 'Win the UEFA Champions League Final',
    checkUnlocked: (career) => (career.uclTitlesWon ?? 0) >= 1,
    getProgress: (career) => {
      const cur = Math.min(1, career?.uclTitlesWon ?? 0);
      return { current: cur, target: 1, label: `${cur}/1 UCL Trophy` };
    },
    paragraphs: [
      'Hi arthur, I still dont know u that good but I still wish you a happy birthday',
    ],
    signOff: '- TOBY',
  },
];

export function evaluateUnlockedLetters(career) {
  if (!career || career.mode !== 'MANAGER') {
    return { unlockedIds: [], newlyUnlockedIds: [] };
  }
  const previousSet = new Set(career.unlockedLetterIds ?? []);
  const unlockedIds = [];
  const newlyUnlockedIds = [];

  MILESTONE_LETTERS.forEach((letter) => {
    if (letter.checkUnlocked(career)) {
      unlockedIds.push(letter.id);
      if (!previousSet.has(letter.id)) {
        newlyUnlockedIds.push(letter.id);
      }
    }
  });

  return { unlockedIds, newlyUnlockedIds };
}

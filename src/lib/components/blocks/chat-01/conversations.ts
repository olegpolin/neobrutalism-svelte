export type Message = {
  id: number;
  mine?: boolean;
  text: string;
  time: string;
  files?: { name: string; size: string }[];
};

export type Conversation = {
  id: string;
  name: string;
  initials: string;
  online?: boolean;
  unread?: number;
  messages: Message[];
};

export const samples: Conversation[] = [
  {
    id: 'mia',
    name: 'Mia Torres',
    initials: 'MT',
    online: true,
    messages: [
      { id: 1, text: 'Morning! Did you see the new poster drafts?', time: '09:12' },
      { id: 2, mine: true, text: 'Just opened them. The yellow one is loud.', time: '09:14' },
      { id: 3, text: 'Loud is the brief.', time: '09:14' },
      {
        id: 4,
        text: 'Here is the print version with the thicker borders.',
        time: '09:16',
        files: [
          { name: 'poster-final.pdf', size: '4.2 MB' },
          { name: 'poster-final-2.pdf', size: '4.3 MB' },
        ],
      },
      { id: 5, mine: true, text: 'Two finals? Which one goes to print?', time: '09:20' },
      {
        id: 6,
        text: 'The second one. The first has a shadow with a blur of one pixel, and I could not sleep.',
        time: '09:21',
      },
      {
        id: 7,
        mine: true,
        text: 'Good call. I will send it to the printer before lunch.',
        time: '09:25',
      },
    ],
  },
  {
    id: 'noah',
    name: 'Noah Kim',
    initials: 'NK',
    online: true,
    unread: 2,
    messages: [
      { id: 1, mine: true, text: 'How did the demo go?', time: '08:40' },
      { id: 2, text: 'They pressed the big button for ten minutes.', time: '08:52' },
      { id: 3, text: 'So, really well.', time: '08:52' },
    ],
  },
  {
    id: 'ada',
    name: 'Ada Okafor',
    initials: 'AO',
    messages: [
      { id: 1, text: 'The survey results are in.', time: 'Tue' },
      {
        id: 2,
        text: 'Summary attached. Page three is the good part.',
        time: 'Tue',
        files: [{ name: 'survey-summary.csv', size: '88 KB' }],
      },
      { id: 3, mine: true, text: 'Reading it now, thank you!', time: 'Tue' },
    ],
  },
  {
    id: 'leo',
    name: 'Leo Martin',
    initials: 'LM',
    messages: [
      { id: 1, mine: true, text: 'Lunch on Friday?', time: 'Mon' },
      { id: 2, text: 'Yes! Same place as last time.', time: 'Mon' },
    ],
  },
];

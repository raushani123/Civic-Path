/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  icon: string;
  details: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: { text: string; value: string | boolean }[];
  type: 'eligibility' | 'knowledge';
}

export const ELECTION_TIMELINE: TimelineEvent[] = [
  {
    id: 'registration',
    title: 'Voter Registration',
    description: 'Ensure you are on the electoral roll.',
    icon: 'user-plus',
    details: [
      'Check eligibility (Age 18+)',
      'Submit Form 6 (for new voters)',
      'Verification by Booth Level Officer (BLO)',
      'Issuance of Voter ID (EPIC)'
    ]
  },
  {
    id: 'nomination',
    title: 'Candidate Nomination',
    description: 'Candidates file their papers.',
    icon: 'file-text',
    details: [
      'Filing of affidavits',
      'Scrutiny of papers',
      'Withdrawal period',
      'Final list of contesting candidates'
    ]
  },
  {
    id: 'campaigning',
    title: 'Campaigning',
    description: 'Candidates share their vision.',
    icon: 'megaphone',
    details: [
      'Public rallies and meetings',
      'Door-to-door canvassing',
      'Model Code of Conduct (MCC) in effect',
      'End of campaign 48 hours before poll'
    ]
  },
  {
    id: 'polling',
    title: 'Polling Day',
    description: 'Citizens cast their secret ballot.',
    icon: 'vote',
    details: [
      'Verification at polling station',
      'Inking of finger',
      'Pressing button on EVM',
      'VVPAT slip verification'
    ]
  },
  {
    id: 'counting',
    title: 'Counting & Declaration',
    description: 'Votes are tallied and results announced.',
    icon: 'bar-chart',
    details: [
      'Secure transport of EVMs',
      'Counting under supervision',
      'Declaration of winner',
      'Issuance of certificate'
    ]
  }
];

export const ELIGIBILITY_QUESTIONS: QuizQuestion[] = [
  {
    id: 'age',
    question: 'Are you 18 years of age or older?',
    options: [
      { text: 'Yes', value: true },
      { text: 'No', value: false }
    ],
    type: 'eligibility'
  },
  {
    id: 'citizenship',
    question: 'Are you a citizen of this country?',
    options: [
      { text: 'Yes', value: true },
      { text: 'No', value: false }
    ],
    type: 'eligibility'
  },
  {
    id: 'residency',
    question: 'Are you an ordinary resident in your constituency?',
    options: [
      { text: 'Yes', value: true },
      { text: 'No', value: false }
    ],
    type: 'eligibility'
  }
];

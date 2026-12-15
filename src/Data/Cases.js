// case info storage for all the fictional investigations

const cases = [
    {
        id: '0145',
        title: 'The Disappearance',
        type: 'Missing Person',
        category: 'Missing Persons',
        status: 'Unsolved',
        person: 'Ciara Owens',
        age: 22,
        date: 'November 24, 2026',
        location: 'Virginia Beach, VA',
        description: `At 10:30 PM, Ciara Owens left her home to meet
        her longtime friend, Jasmine Rose. She never arrived.
        Less than an hour later, Ciara's phone went silent.
        No calls, no messages, and no sign of where she went.
        The following morning, her purse, cell phone, and a
        single embellished earring were discovered near an
        abandoned parking lot just outside the city.
        Jasmine claims Ciara never showed up.
        But someone knows what happened that night.`,
        question: 'What really happened to Ciara Owens?'
    },
    {
        id: '4381',
        title: 'The Last Call',
        type: 'Unexplained Death',
        category: 'Unexplained Deaths',
        status: 'Classified',
        person: 'Marcus Bennett',
        age: 34,
        date: 'December 7, 2026',
        location: 'Norfolk, VA',
        description: `Marcus Bennett was discovered deceased
        inside his apartment shortly after leaving a mysterious
        voicemail for his sister. His final words suggested
        that he had uncovered something he was never meant
        to know. Investigators recovered his phone, an
        unfamiliar key, and a handwritten note containing
        an address.`,
        question: 'What was Marcus trying to reveal?'
    },
    {
        id: '2377',
        title: 'The Silent Witness',
        type: 'Double Homicide',
        category: 'Homicides',
        status: 'New',
        person: 'Daniel and Olivia Hayes',
        age: '32 and 29',
        date: 'December 10, 2026',
        location: 'Chesapeake, VA',
        description: `Daniel and Olivia Hayes were discovered
        deceased inside their residence. A neighbor reported
        hearing an argument earlier that evening but refused
        to provide additional information. Investigators
        discovered a damaged security camera, an unfamiliar
        photograph, and a missing page from a personal journal.`,
        question: 'What is the witness refusing to reveal?'
    },
    {
        id: '8321',
        title: 'The Missing Barista',
        type: 'Missing Person',
        category: 'Missing Persons',
        status: 'Unsolved',
        person: 'Amelia Brooks',
        age: 24,
        date: 'October 18, 2026',
        location: 'Richmond, VA',
        description: `Amelia Brooks disappeared after closing
        the coffee shop where she worked. Her vehicle remained
        in the parking lot, and her belongings were discovered
        behind the counter. A receipt from an unfamiliar
        customer and an unfinished text message may hold
        the answers investigators are searching for.`,
        question: 'Why did Amelia never make it home?'
    },
    {
        id: '8483',
        title: 'The Mystery at Cedarwood',
        type: 'Mystery',
        category: 'Mysteries',
        status: 'Unsolved',
        person: 'Eleanor Whitmore',
        age: 67,
        date: 'September 12, 2026',
        location: 'Williamsburg, VA',
        description: `Following the death of Eleanor Whitmore,
        her family discovered a concealed room inside the
        Cedarwood estate. Inside were photographs, personal
        letters, and records documenting events that
        contradicted decades of family history. One document
        appears to have been deliberately removed.`,
        question: 'What secret was hidden inside Cedarwood?'
    },
    {
        id: '3492',
        title: 'The Ruthless Fire',
        type: 'Mystery',
        category: 'Mysteries',
        status: 'Unsolved',
        person: 'Nathan Cole',
        age: 41,
        date: 'August 23, 2026',
        location: 'Portsmouth, VA',
        description: `A fire destroyed a privately owned
        warehouse belonging to Nathan Cole. Although the
        incident was initially classified as accidental,
        investigators discovered conflicting insurance
        records, unusual financial transactions, and
        discrepancies in employee statements.`,
        question: 'Was the fire really an accident?'
    }
];

export default cases;
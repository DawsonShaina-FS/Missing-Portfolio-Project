// Organizes evidence by case ID

const evidence = {
    '0145': [
        {
            id: '235-632',
            title: 'Recovered Purse',
            type: 'Physical Evidence',
            category: 'Belongings',
            description: 'Recovered at 9:05 AM.',
            details: 'The damaged purse was discovered near an abandoned parking lot, suggesting a possible struggle.'
        },
        {
            id: '235-633',
            title: 'Recovered Phone',
            type: 'Digital Evidence',
            category: 'Belongings',
            description: 'Recovered at 9:30 AM.',
            details: 'The last outgoing message was sent to Jasmine Rose before the phone went silent.'
        },
        {
            id: '235-634',
            title: 'Recovered Earring',
            type: 'Physical Evidence',
            category: 'Belongings',
            description: 'Recovered at 9:45 AM.',
            details: 'A single embellished earring belonging to Ciara was recovered near her purse.'
        },
        {
            id: '235-635',
            title: 'Street Camera Footage',
            type: 'Video Evidence',
            category: 'Footage',
            description: 'Footage recovered from Clove Boulevard.',
            details: 'Ciara appears distressed while walking toward a local diner.'
        },
        {
            id: '235-636',
            title: 'Last Known Photograph',
            type: 'Photographic Evidence',
            category: 'Photos',
            description: 'Photograph taken before the disappearance.',
            details: 'The photograph confirms the clothing and jewelry Ciara was wearing that evening.'
        },
        {
            id: '235-637',
            title: 'Witness Statement',
            type: 'Document',
            category: 'Documents',
            description: 'Statement from a diner employee.',
            details: 'An employee recalls Ciara mentioning an argument with Jasmine.'
        }
    ],

    '4381': [
        {
            id: '438-001',
            title: 'Final Voicemail',
            type: 'Digital Evidence',
            category: 'Belongings',
            description: 'Recovered from Marcus Bennett’s phone.',
            details: 'Marcus mentions discovering fraudulent financial records involving his business partner, Adrian Wells.'
        },
        {
            id: '438-002',
            title: 'Unidentified Key',
            type: 'Physical Evidence',
            category: 'Belongings',
            description: 'Recovered inside the apartment.',
            details: 'The key belongs to a storage unit rented by Adrian Wells.'
        },
        {
            id: '438-003',
            title: 'Handwritten Note',
            type: 'Document',
            category: 'Documents',
            description: 'Recovered from Marcus’s desk.',
            details: 'The note contains the address of the storage facility and a scheduled meeting time.'
        },
        {
            id: '438-004',
            title: 'Apartment Security Footage',
            type: 'Video Evidence',
            category: 'Footage',
            description: 'Recovered from building security.',
            details: 'Adrian was recorded entering the building shortly before Marcus was discovered.'
        }
    ],

    '2377': [
        {
            id: '237-001',
            title: 'Damaged Security Camera',
            type: 'Physical Evidence',
            category: 'Belongings',
            description: 'Recovered outside the residence.',
            details: 'The camera stopped recording shortly before the incident.'
        },
        {
            id: '237-002',
            title: 'Unidentified Photograph',
            type: 'Photographic Evidence',
            category: 'Photos',
            description: 'Recovered inside the residence.',
            details: 'The photograph shows Daniel Hayes meeting his estranged brother, Vincent.'
        },
        {
            id: '237-003',
            title: 'Personal Journal',
            type: 'Document',
            category: 'Documents',
            description: 'Recovered from the bedroom.',
            details: 'Several entries describe an ongoing financial dispute involving Vincent.'
        },
        {
            id: '237-004',
            title: 'Neighbor Statement',
            type: 'Document',
            category: 'Documents',
            description: 'Recorded during questioning.',
            details: 'The neighbor recognized Vincent’s voice during an argument but initially withheld this information.'
        }
    ],

    '8321': [
        {
            id: '832-001',
            title: 'Customer Receipt',
            type: 'Document',
            category: 'Documents',
            description: 'Recovered from the coffee shop.',
            details: 'The final purchase was made by a frequent customer named Lucas Reed.'
        },
        {
            id: '832-002',
            title: 'Unfinished Text Message',
            type: 'Digital Evidence',
            category: 'Belongings',
            description: 'Recovered from Amelia’s phone.',
            details: 'Amelia expressed concern that Lucas had been waiting outside after closing.'
        },
        {
            id: '832-003',
            title: 'Parking Lot Footage',
            type: 'Video Evidence',
            category: 'Footage',
            description: 'Recovered from a nearby business.',
            details: 'Amelia was last seen speaking with Lucas near the coffee shop.'
        },
        {
            id: '832-004',
            title: 'Abandoned Vehicle',
            type: 'Photographic Evidence',
            category: 'Photos',
            description: 'Documented by investigators.',
            details: 'Amelia’s vehicle remained in the parking lot with her belongings inside.'
        }
    ],

    '8483': [
        {
            id: '848-001',
            title: 'Family Photograph',
            type: 'Photographic Evidence',
            category: 'Photos',
            description: 'Discovered inside the concealed room.',
            details: 'The photograph reveals a previously unknown member of the Whitmore family.'
        },
        {
            id: '848-002',
            title: 'Personal Letters',
            type: 'Document',
            category: 'Documents',
            description: 'Recovered from a locked cabinet.',
            details: 'The letters identify a secret daughter named Evelyn.'
        },
        {
            id: '848-003',
            title: 'Original Estate Records',
            type: 'Document',
            category: 'Documents',
            description: 'Discovered among archived documents.',
            details: 'The original records identify Evelyn as a rightful heir to Cedarwood.'
        },
        {
            id: '848-004',
            title: 'Locked Jewelry Box',
            type: 'Physical Evidence',
            category: 'Belongings',
            description: 'Recovered from the concealed room.',
            details: 'The box contains jewelry engraved with Evelyn’s initials.'
        }
    ],

    '3492': [
        {
            id: '349-001',
            title: 'Insurance Policy',
            type: 'Document',
            category: 'Documents',
            description: 'Obtained from insurance records.',
            details: 'Nathan Cole increased the warehouse insurance coverage shortly before the fire.'
        },
        {
            id: '349-002',
            title: 'Financial Records',
            type: 'Document',
            category: 'Documents',
            description: 'Recovered from company archives.',
            details: 'The business was experiencing significant financial difficulties.'
        },
        {
            id: '349-003',
            title: 'Warehouse Footage',
            type: 'Video Evidence',
            category: 'Footage',
            description: 'Recovered from neighboring security cameras.',
            details: 'Nathan was recorded visiting the warehouse shortly before the fire was reported.'
        },
        {
            id: '349-004',
            title: 'Employee Statement',
            type: 'Document',
            category: 'Documents',
            description: 'Provided by a warehouse employee.',
            details: 'Nathan instructed employees not to report to work on the evening of the fire.'
        }
    ]
};

export default evidence;
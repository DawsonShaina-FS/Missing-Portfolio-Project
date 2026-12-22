const evidenceDetails = {

    // THE DISAPPEARANCE

    '235-632': {
        recovered: '9:05 AM — November 25, 2026',
        location: 'Abandoned parking lot near Clove Boulevard',
        status: 'Collected and Processed',
        condition: 'Damaged with visible signs of wear.',
        observations: 'The purse was discovered partially open with several personal belongings scattered nearby. No identification or cash appeared to be missing.',
        findings: 'Damage to the shoulder strap suggests that significant force may have been applied. The purse was recovered within close proximity to the missing earring.',
        significance: 'The condition and location of the purse may indicate that Ciara did not voluntarily leave her belongings behind.'
    },

    '235-633': {
        recovered: '9:30 AM — November 25, 2026',
        location: 'Near the abandoned parking lot',
        status: 'Digital Analysis Completed',
        condition: 'Cracked screen with minor exterior damage.',
        observations: 'The device was recovered powered off. Investigators were able to retrieve portions of the recent communication history.',
        findings: 'The last outgoing message was sent to Jasmine Rose. Earlier messages suggest that Ciara intended to discuss a personal matter with her.',
        significance: 'The communication history may help establish Ciara’s intentions and identify individuals she expected to encounter that evening.'
    },

    '235-634': {
        recovered: '9:45 AM — November 25, 2026',
        location: 'Approximately 15 feet from the recovered purse',
        status: 'Collected and Processed',
        condition: 'Single embellished earring with a damaged clasp.',
        observations: 'The earring matches jewelry previously photographed on Ciara. The matching earring has not been recovered.',
        findings: 'The damaged clasp suggests that the earring may have been removed unexpectedly rather than intentionally.',
        significance: 'Its proximity to the purse establishes a possible connection between the two pieces of physical evidence.'
    },

    '235-635': {
        recovered: 'November 25, 2026',
        location: 'Clove Boulevard security camera',
        status: 'Footage Reviewed',
        condition: 'Low visibility due to weather conditions.',
        observations: 'The recording captures Ciara walking alone at approximately 10:45 PM. She appears distressed and repeatedly looks behind her.',
        findings: 'Ciara is observed traveling in the direction of the local diner. Poor lighting and heavy rainfall limit the visibility of surrounding individuals.',
        significance: 'The footage helps establish Ciara’s movements before her disappearance and provides a reference point for comparing witness statements.'
    },

    '235-636': {
        recovered: 'November 25, 2026',
        location: 'Personal photograph provided to investigators',
        status: 'Identity Verified',
        condition: 'Clear photographic reference.',
        observations: 'The photograph provides a visual reference of Ciara before her disappearance.',
        findings: 'Her clothing, jewelry, and personal belongings are consistent with descriptions provided by individuals who encountered her that evening.',
        significance: 'The photograph may assist investigators in identifying Ciara in surveillance footage and confirming ownership of recovered belongings.'
    },

    '235-637': {
        recovered: 'November 25, 2026',
        location: 'Local diner near Clove Boulevard',
        status: 'Pending Further Verification',
        condition: 'Recorded witness interview.',
        observations: 'A diner employee recalls Ciara entering the establishment at approximately 11:00 PM. She appeared visibly upset and distracted.',
        findings: 'The employee recalls Ciara mentioning a disagreement with Jasmine. The witness could not confirm where Ciara intended to go after leaving.',
        significance: 'The statement provides additional context regarding Ciara’s emotional state and may help establish her movements after the surveillance recording.'
    },

    // THE LAST CALL

    '438-001': {
        status: 'Digital Analysis Completed',
        location: 'Marcus Bennett’s mobile device',
        condition: 'Partially recovered audio recording.',
        observations: 'The recording contains references to financial discrepancies and an upcoming meeting.',
        findings: 'Marcus appears concerned about transactions connected to his business partner, Adrian Wells.',
        significance: 'The recording may establish a potential motive and provide context for Marcus’s final communications.'
    },

    '438-002': {
        status: 'Ownership Identified',
        location: 'Marcus Bennett’s apartment',
        condition: 'Metal key with visible wear.',
        observations: 'The key does not correspond to any locks inside the apartment.',
        findings: 'Investigators traced the key to a storage unit rented by Adrian Wells.',
        significance: 'The storage unit may contain additional information relevant to the investigation.'
    },

    '438-003': {
        status: 'Document Examined',
        location: 'Marcus Bennett’s desk',
        condition: 'Handwritten note on loose paper.',
        observations: 'The note contains an address and a scheduled meeting time.',
        findings: 'The address corresponds to the storage facility associated with the recovered key.',
        significance: 'The note establishes a possible connection between Marcus and the storage facility.'
    },

    '438-004': {
        status: 'Footage Reviewed',
        location: 'Apartment building security system',
        condition: 'Usable surveillance recording.',
        observations: 'The recording shows Adrian entering the apartment building.',
        findings: 'His arrival occurred shortly before Marcus was discovered.',
        significance: 'The recording may help verify statements concerning Adrian’s whereabouts.'
    },

    // THE SILENT WITNESS

    '237-001': {
        status: 'Technical Analysis Completed',
        location: 'Exterior of the Hayes residence',
        condition: 'Damaged security camera.',
        observations: 'The camera housing shows visible damage.',
        findings: 'Recording activity stopped shortly before the incident.',
        significance: 'The interruption may indicate an attempt to prevent surveillance of activity outside the residence.'
    },

    '237-002': {
        status: 'Individuals Identified',
        location: 'Hayes residence',
        condition: 'Intact printed photograph.',
        observations: 'The photograph shows Daniel Hayes meeting another individual.',
        findings: 'The individual was identified as Daniel’s estranged brother, Vincent.',
        significance: 'The photograph establishes recent contact between the brothers.'
    },

    '237-003': {
        status: 'Document Examined',
        location: 'Primary bedroom',
        condition: 'Personal handwritten journal.',
        observations: 'Several entries describe increasing tension within the family.',
        findings: 'The entries reference an ongoing financial dispute involving Vincent.',
        significance: 'The journal provides context regarding the relationship between Daniel and Vincent.'
    },

    '237-004': {
        status: 'Pending Further Verification',
        location: 'Neighboring residence',
        condition: 'Recorded witness interview.',
        observations: 'The witness initially provided limited information about the incident.',
        findings: 'During subsequent questioning, the witness identified a voice believed to belong to Vincent.',
        significance: 'The statement may help establish who was present during the reported argument.'
    },

    // THE MISSING BARISTA

    '832-001': {
        status: 'Document Examined',
        location: 'Coffee shop register',
        condition: 'Intact transaction receipt.',
        observations: 'The receipt documents the final customer transaction.',
        findings: 'The purchase was associated with a frequent customer named Lucas Reed.',
        significance: 'The transaction may establish who was present shortly before closing.'
    },

    '832-002': {
        status: 'Digital Analysis Completed',
        location: 'Amelia Brooks’s mobile device',
        condition: 'Recovered unsent message.',
        observations: 'The message expresses concern about someone waiting outside.',
        findings: 'Amelia specifically references Lucas in the unfinished message.',
        significance: 'The message provides insight into Amelia’s emotional state before her disappearance.'
    },

    '832-003': {
        status: 'Footage Reviewed',
        location: 'Neighboring business security camera',
        condition: 'Partially obstructed recording.',
        observations: 'Amelia is visible speaking with another individual near the coffee shop.',
        findings: 'The individual appears consistent with the description of Lucas Reed.',
        significance: 'The recording establishes a possible final interaction before Amelia disappeared.'
    },

    '832-004': {
        status: 'Vehicle Examined',
        location: 'Coffee shop parking lot',
        condition: 'Vehicle left unattended.',
        observations: 'Several personal belongings remained inside the vehicle.',
        findings: 'There was no indication that Amelia had prepared the vehicle for an extended absence.',
        significance: 'The abandoned vehicle raises questions about whether Amelia intended to leave the area.'
    },

    // THE MYSTERY AT CEDARWOOD

    '848-001': {
        status: 'Photograph Examined',
        location: 'Concealed room at Cedarwood',
        condition: 'Aged family photograph.',
        observations: 'The photograph contains an individual absent from previously reviewed family records.',
        findings: 'The unidentified individual may be connected to a previously undisclosed family relationship.',
        significance: 'The photograph challenges the established understanding of the Whitmore family history.'
    },

    '848-002': {
        status: 'Documents Examined',
        location: 'Locked cabinet',
        condition: 'Aged handwritten correspondence.',
        observations: 'The letters describe private family matters.',
        findings: 'Several references identify a previously undisclosed daughter named Evelyn.',
        significance: 'The correspondence may establish a connection between Evelyn and the Whitmore estate.'
    },

    '848-003': {
        status: 'Records Reviewed',
        location: 'Estate archives',
        condition: 'Preserved historical documents.',
        observations: 'The original records differ from more recent estate documentation.',
        findings: 'Evelyn is identified as a rightful heir to Cedarwood.',
        significance: 'The records may explain why certain aspects of the family history were concealed.'
    },

    '848-004': {
        status: 'Contents Examined',
        location: 'Concealed room',
        condition: 'Locked decorative jewelry box.',
        observations: 'The box contains several personal jewelry items.',
        findings: 'Engraved initials correspond to the name Evelyn.',
        significance: 'The contents provide physical evidence supporting information discovered in the family correspondence.'
    },

    // THE RUTHLESS FIRE

    '349-001': {
        status: 'Records Reviewed',
        location: 'Insurance provider records',
        condition: 'Official policy documentation.',
        observations: 'The warehouse insurance coverage was recently modified.',
        findings: 'Nathan Cole increased the coverage shortly before the fire.',
        significance: 'The timing of the policy modification warrants comparison with other financial evidence.'
    },

    '349-002': {
        status: 'Financial Analysis Completed',
        location: 'Company archives',
        condition: 'Business financial documentation.',
        observations: 'The records indicate declining financial stability.',
        findings: 'The company was experiencing substantial financial difficulties before the incident.',
        significance: 'The records provide context for evaluating possible financial motives.'
    },

    '349-003': {
        status: 'Footage Reviewed',
        location: 'Neighboring business security system',
        condition: 'Usable surveillance recording.',
        observations: 'Nathan is visible near the warehouse before the incident.',
        findings: 'His presence occurred shortly before the fire was reported.',
        significance: 'The recording may assist in reconstructing the events preceding the fire.'
    },

    '349-004': {
        status: 'Pending Further Verification',
        location: 'Employee interview',
        condition: 'Recorded witness statement.',
        observations: 'The employee describes an unexpected change to the work schedule.',
        findings: 'Nathan instructed employees not to report to the warehouse that evening.',
        significance: 'The statement may help determine whether the absence of employees was intentional or coincidental.'
    }
};

export default evidenceDetails;
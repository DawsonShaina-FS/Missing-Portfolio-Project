import { useEffect, useRef } from 'react';

function WitnessProfile({
    witness,
    role,
    information,
    caseId,
    onClose
}) {
    const dialogRef = useRef(null);

    useEffect(() => {
        const dialog = dialogRef.current;

        dialog.showModal();

        return () => dialog.close();
    }, []);

    return (
        <dialog
            ref={dialogRef}
            className="witness-modal"
            onCancel={onClose}
            aria-labelledby="witness-profile-title"
        >

            <header className="witness-modal-header">

                <h2 id="witness-profile-title">
                    Witness Profile
                </h2>

                <button
                    type="button"
                    className="close-witness-button"
                    onClick={onClose}
                    aria-label="Close witness profile"
                >
                    ×
                </button>

            </header>

            <section className="witness-modal-profile">

                <img
                    src={witness.picture.large}
                    alt={`${witness.name.first} ${witness.name.last}`}
                />

                <div>

                    <h2>
                        {witness.name.first}{' '}
                        {witness.name.last}
                    </h2>

                    <p className="witness-role">{role}</p>

                    <p>Case #{caseId}</p>

                </div>

            </section>

            <section className="witness-modal-information">

                <div>
                    <h3>Age</h3>
                    <p>{witness.dob.age}</p>
                </div>

                <div>
                    <h3>Credibility</h3>
                    <p>{information.credibility}</p>
                </div>

            </section>

            <section className="witness-statement">

                <h3>Witness Statement</h3>

                <p>“{information.statement}”</p>

            </section>

            <section className="witness-investigator-notes">

                <h3>Investigator Notes</h3>

                <p>{information.notes}</p>

            </section>

            <p className="witness-disclaimer">
                Fictional profile and statement created for
                investigation purposes.
            </p>

            <button
                type="button"
                className="return-investigation-button"
                onClick={onClose}
            >
                Return to Investigation
            </button>

        </dialog>
    );
}

export default WitnessProfile;
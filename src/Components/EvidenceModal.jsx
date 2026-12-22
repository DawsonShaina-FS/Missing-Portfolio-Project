import { useEffect, useRef } from 'react';

function EvidenceModal({
    item,
    image,
    information,
    onClose
}) {

    const dialogRef = useRef(null);

    useEffect(() => {

        const dialog = dialogRef.current;

        if (dialog && !dialog.open) {
            dialog.showModal();
        }

        return () => {
            if (dialog?.open) {
                dialog.close();
            }
        };

    }, []);

    return (

        <dialog
            ref={dialogRef}
            className="evidence-modal"
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            onClick={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >

            <div className="evidence-modal-content">

                <button
                    type="button"
                    className="close-evidence-modal"
                    onClick={onClose}
                    aria-label="Close evidence details"
                >
                    ×
                </button>

                <span className="evidence-modal-tag">
                    Investigation Evidence
                </span>

                <h2>{item.title}</h2>

                <p className="modal-evidence-number">
                    Evidence #{item.id}
                </p>

                <div className="evidence-modal-overview">

                    <div className="evidence-modal-image">

                        {image ? (

                            <img
                                src={image}
                                alt={item.title}
                            />

                        ) : (

                            <div className="modal-image-placeholder">

                                <svg
                                    width="64"
                                    height="64"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.2"
                                    aria-hidden="true"
                                >
                                    <rect
                                        x="4"
                                        y="3"
                                        width="16"
                                        height="18"
                                        rx="2"
                                    />

                                    <path d="M8 8h8M8 12h8M8 16h5" />
                                </svg>

                                <span>
                                    No photograph available
                                </span>

                            </div>

                        )}

                    </div>

                    <div className="evidence-modal-information">

                        <div>
                            <span>Classification</span>
                            <p>{item.type}</p>
                        </div>

                        <div>
                            <span>Category</span>
                            <p>{item.category}</p>
                        </div>

                        <div>
                            <span>Recovery Date / Time</span>

                            <p>
                                {information?.recovered ||
                                    'Not documented'}
                            </p>
                        </div>

                        <div>
                            <span>Recovery Location</span>

                            <p>
                                {information?.location ||
                                    'Not documented'}
                            </p>
                        </div>

                        <div>
                            <span>Condition</span>

                            <p>
                                {information?.condition ||
                                    'Not documented'}
                            </p>
                        </div>

                        <div>
                            <span>Evidence Status</span>

                            <p className="modal-evidence-status">
                                {information?.status ||
                                    'Under Investigation'}
                            </p>
                        </div>

                    </div>

                </div>

                <section className="evidence-report-section">

                    <h3>Evidence Description</h3>

                    <p>{item.details}</p>

                </section>

                <section className="evidence-report-section">

                    <h3>Investigator Observations</h3>

                    <p>
                        {information?.observations ||
                            'Additional observations are pending.'}
                    </p>

                </section>

                <section className="evidence-report-section">

                    <h3>Analysis & Findings</h3>

                    <p>
                        {information?.findings ||
                            'Further analysis is required.'}
                    </p>

                </section>

                <section className="evidence-report-section">

                    <h3>Investigative Significance</h3>

                    <p>
                        {information?.significance ||
                            'The significance of this evidence remains under investigation.'}
                    </p>

                </section>

                <p className="evidence-modal-disclaimer">
                    This evidence is fictional and was created
                    for an interactive investigation experience.
                </p>

                <button
                    type="button"
                    className="return-to-evidence-button"
                    onClick={onClose}
                >
                    Return to Evidence Locker
                </button>

            </div>

        </dialog>
    );
}

export default EvidenceModal;
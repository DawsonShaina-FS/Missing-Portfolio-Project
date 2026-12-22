import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';

import {
    ReactFlow,
    Background,
    Controls,
    Handle,
    Position,
    useNodesState,
    useEdgesState,
    addEdge
} from '@xyflow/react';

import '@xyflow/react/dist/style.css';
import './InvestigationBoard.css';

import Card from '../Components/Card';
import Button from '../Components/Button';

import cases from '../Data/Cases';
import evidence from '../Data/Evidence';
import solutions from '../Data/Solutions';

import Disappearance from '../assets/DisappearanceViewCasePhoto.jpeg';
import LastCall from '../assets/LastCall.png';
import Witness from '../assets/Witness.jpeg';
import MissingBarista from '../assets/MissingBarista.jpeg';
import Cedarwood from '../assets/MysteryAtCedarwood.jpeg';
import RuthlessFire from '../assets/RuthlessFire.jpeg';

import EvidenceTwo from '../assets/InvestigationBoard-2.jpeg';
import EvidenceThree from '../assets/InvestigationBoard-3.jpg';
import EvidenceFour from '../assets/InvestigationBoard-4.jpeg';
import EvidenceFive from '../assets/InvestigationBoard-5.jpeg';
import EvidenceSix from '../assets/InvestigationBoard-6.jpg';

// images for each case based on the case id
const caseImages = {
    '0145': Disappearance,
    '4381': LastCall,
    '2377': Witness,
    '8321': MissingBarista,
    '8483': Cedarwood,
    '3492': RuthlessFire
};

// assigns each piece of evidence its corresponding image
const disappearanceEvidenceImages = {
    'Recovered Purse': EvidenceFive,
    'Recovered Phone': EvidenceSix,
    'Recovered Earring': EvidenceTwo,
    'Street Camera Footage': EvidenceThree,
    'Local Diner': EvidenceFour
};

// timeline specifically for the disappearance case
const disappearanceTimeline = [
    {
        time: '10:42 PM',
        description: 'Last confirmed sighting — walking down her street.'
    },
    {
        time: '10:45 PM',
        description: 'Street camera captures Ciara Owens.'
    },
    {
        time: '11:00 PM',
        description: 'Ciara stops by the local diner frantically.'
    },
    {
        time: '12:00 AM',
        description: 'Belongings discovered.'
    }
];

// reusable node that displays the evidence image and allows users to connect it to other evidence
function EvidenceNode({ data, selected }) {
    return (
        <div
            className={`investigation-node
                ${data.subject ? 'subject-node' : ''}
                ${selected ? 'selected-node' : ''}`}
        >
            <Handle type="target" position={Position.Left} />

            {/* displays a placeholder if the evidence doesnt have an image */}

            {data.image ? (
                <img
                    src={data.image}
                    alt={data.label}
                    draggable={false}
                />
            ) : (
                <div className="node-placeholder">
                    <span>⌕</span>
                </div>
            )}

            <div className="node-label">
                {data.label}
            </div>

            <Handle type="source" position={Position.Right} />
        </div>
    );
}

const nodeTypes = {
    evidenceNode: EvidenceNode
};

// retrieves saved data from local storage, uses the default value if nothing was saved
function getSavedData(key, defaultValue) {
    try {
        const savedData = localStorage.getItem(key);

        return savedData
            ? JSON.parse(savedData)
            : defaultValue;
    } catch {
        return defaultValue;
    }
}

function InvestigationBoard() {
    const { id = '0145' } = useParams();

    // finds the case based on the id in the url
    const selectedCase = cases.find((item) => item.id === id);

    // redirects the user back to investigations if the case doesnt exist
    if (!selectedCase) {
        return (
            <main className="container investigation-board-page">
                <h1>Case Not Found</h1>

                <Link to="/cases">
                    Return to Investigations
                </Link>
            </main>
        );
    }

    return (
        <InvestigationContent
            key={id}
            selectedCase={selectedCase}
        />
    );
}

function InvestigationContent({ selectedCase }) {
    const caseId = selectedCase.id;

    // excludes evidence that i dont want displayed on the board
    // users can still view these items in the evidence locker
    const caseEvidence = (evidence[caseId] || []).filter(
        (item) => ![
            'last known photograph',
            'last known photo',
            'witness statement'
        ].includes(item.title.trim().toLowerCase())
    );

    const solution = solutions[caseId];

    // separate local storage keys so each investigation saves its own progress
    const nodesKey = `missing-nodes-${caseId}`;
    const edgesKey = `missing-edges-${caseId}`;
    const theoryKey = `missing-theory-${caseId}`;

    // positions the evidence around the main subject
    const evidencePositions = [
        { x: 30, y: 20 },
        { x: 100, y: 220 },
        { x: 590, y: 20 },
        { x: 550, y: 220 }
    ];

    // creates the main subject node and the remaining evidence nodes
    const initialNodes = [
        {
            id: 'subject',
            type: 'evidenceNode',
            position: { x: 290, y: 100 },
            data: {
                label: selectedCase.person,
                image: caseImages[caseId],
                subject: true
            }
        },

        ...caseEvidence.map((item, index) => ({
            id: item.id,
            type: 'evidenceNode',

            position: evidencePositions[index] || {
                x: 100 + (index % 4) * 180,
                y: 420 + Math.floor((index - 4) / 4) * 180
            },

            data: {
                label: item.title,
                image: caseId === '0145'
                    ? disappearanceEvidenceImages[item.title] || item.image
                    : item.image,
                subject: false
            }
        }))
    ];

    // restores the positions of the evidence so users dont lose their progress
    const storedNodes = getSavedData(nodesKey, []);

    const restoredNodes = initialNodes.map((node) => {
        const previousNode = storedNodes.find(
            (item) => item.id === node.id
        );

        return {
            ...node,
            position: previousNode?.type === 'evidenceNode'
                ? previousNode.position
                : node.position
        };
    });

    const [nodes, setNodes, onNodesChange] =
        useNodesState(restoredNodes);

    // restores saved connections and excludes connections to nodes that no longer exist
    const [edges, setEdges, onEdgesChange] = useEdgesState(
        getSavedData(edgesKey, []).filter(
            (edge) =>
                initialNodes.some((node) => node.id === edge.source) &&
                initialNodes.some((node) => node.id === edge.target)
        )
    );

    const [theory, setTheory] = useState('');

    const [savedTheory, setSavedTheory] = useState(
        () => getSavedData(theoryKey, null)
    );

    const [theoryMessage, setTheoryMessage] = useState('');

    // saves the position of the nodes whenever the user moves them
    useEffect(() => {
        localStorage.setItem(nodesKey, JSON.stringify(nodes));
    }, [nodes, nodesKey]);

    // saves the connections made between each piece of evidence
    useEffect(() => {
        localStorage.setItem(edgesKey, JSON.stringify(edges));
    }, [edges, edgesKey]);

    // adds the case to the users investigation history when they begin investigating
    useEffect(() => {
        const history = getSavedData(
            'missing-investigation-history',
            []
        );

        const existingCase = history.find(
            (item) => item.id === caseId
        );

        // prevents the same investigation from being added more than once
        if (!existingCase) {
            const updatedHistory = [
                ...history,
                {
                    id: caseId,
                    status: 'In Progress',
                    date: new Date().toLocaleDateString()
                }
            ];

            localStorage.setItem(
                'missing-investigation-history',
                JSON.stringify(updatedHistory)
            );
        }
    }, [caseId]);

    // allows users to connect different pieces of evidence using react flow
    function onConnect(connection) {
        setEdges((currentEdges) =>
            addEdge(
                {
                    ...connection,
                    type: 'straight'
                },
                currentEdges
            )
        );
    }

    // removes the connections without moving the evidence
    function clearConnections() {
        setEdges([]);
    }

    // resets the board back to its original layout
    function resetBoard() {
        setNodes(initialNodes);
        setEdges([]);
    }

    // evaluates the users theory based on keywords and evidence mentioned
    function submitTheory() {
        if (!theory.trim()) {
            setTheoryMessage(
                'Please enter a theory before submitting.'
            );
            return;
        }

        if (!solution) {
            setTheoryMessage(
                'Theory evaluation is unavailable for this case.'
            );
            return;
        }

        // converts the theory to lowercase so capitalization doesnt affect the results
        const userTheory = theory.toLowerCase();

        // checks if the user mentioned the correct suspect
        const identifiesSuspect = solution.keywords.some(
            (keyword) => userTheory.includes(keyword)
        );

        // checks how many relevant pieces of evidence were mentioned
        const evidenceCount = solution.evidence.filter(
            (group) => group.some(
                (keyword) => userTheory.includes(keyword)
            )
        ).length;

        let result;
        let feedback;
        let status;

        // determines how close the user was to solving the case
        if (identifiesSuspect && evidenceCount >= 2) {
            result = 'Correct';
            feedback = solution.explanation;
            status = 'correct';
        } else if (identifiesSuspect || evidenceCount >= 2) {
            result = 'Close';
            feedback =
                'You are on the right track. Review the evidence and provide additional details to support your theory.';
            status = 'close';
        } else {
            result = 'Incorrect';
            feedback =
                'Your theory does not sufficiently align with the available evidence. Continue investigating and try again.';
            status = 'incorrect';
        }

        // stores the theory along with the results and date it was submitted
        const submission = {
            theory: theory.trim(),
            result,
            feedback,
            status,
            date: new Date().toLocaleString()
        };

        try {
            localStorage.setItem(
                theoryKey,
                JSON.stringify(submission)
            );

            const history = getSavedData(
                'missing-investigation-history',
                []
            );

            const existingCase = history.find(
                (item) => item.id === caseId
            );

            // keeps a completed case marked as completed even if another theory is submitted
            const completed =
                result === 'Correct' ||
                existingCase?.status === 'Completed';

            const updatedHistory = [
                ...history.filter((item) => item.id !== caseId),
                {
                    id: caseId,
                    status: completed ? 'Completed' : 'In Progress',
                    date: new Date().toLocaleDateString()
                }
            ];

            localStorage.setItem(
                'missing-investigation-history',
                JSON.stringify(updatedHistory)
            );

            // adds the case to solved investigations if the theory is correct
            if (result === 'Correct') {
                const solvedCases = getSavedData(
                    'missing-solved-cases',
                    []
                );

                // prevents users from getting credit for solving the same case twice
                if (!solvedCases.includes(caseId)) {
                    localStorage.setItem(
                        'missing-solved-cases',
                        JSON.stringify([...solvedCases, caseId])
                    );
                }
            }

            setSavedTheory(submission);
            setTheory('');

            setTheoryMessage(
                'Your theory has been submitted successfully.'
            );
        } catch {
            setTheoryMessage(
                'Unable to save your theory. Please try again.'
            );
        }
    }

    return (
        <main className="container investigation-board-page">

            {/* allows users to navigate back to the case details */}

            <nav className="breadcrumb">
                <Link to={`/case-details/${caseId}`}>
                    ← {selectedCase.title}
                </Link>

                <span> / Investigation Board</span>
            </nav>

            <header className="investigation-header">
                <h1>Investigation Board</h1>

                <p>
                    Connect the evidence. Reconstruct the night.
                </p>
            </header>

            <section className="investigation-layout">

                {/* timeline displayed on the left side of the board */}

                <aside className="investigation-sidebar">

                    <Card className="timeline-card">
                        <h2>Timeline</h2>

                        {/* displays a specific timeline depending on the case */}

                        {caseId === '0145' ? (
                            disappearanceTimeline.map((item) => (
                                <div
                                    key={item.time}
                                    className="timeline-item"
                                >
                                    <h3>{item.time}</h3>
                                    <p>{item.description}</p>
                                </div>
                            ))
                        ) : (
                            <>
                                <div className="timeline-item">
                                    <h3>Incident Reported</h3>
                                    <p>{selectedCase.date}</p>
                                    <p>{selectedCase.location}</p>
                                </div>

                                {caseEvidence.map((item) => (
                                    <div
                                        key={item.id}
                                        className="timeline-item"
                                    >
                                        <h3>{item.title}</h3>
                                        <p>{item.description}</p>
                                    </div>
                                ))}
                            </>
                        )}
                    </Card>

                    {/* takes the user to the evidence locker for the current case */}

                    <Card className="evidence-locker-card">
                        <Link to={`/evidence/${caseId}`}>
                            Evidence Locker
                        </Link>
                    </Card>

                </aside>

                {/* interactive board where users can move and connect evidence */}

                <section className="investigation-workspace">

                    <Card className="evidence-board">

                        <div className="flow-board">

                            <ReactFlow
                                nodes={nodes}
                                edges={edges}
                                nodeTypes={nodeTypes}
                                onNodesChange={onNodesChange}
                                onEdgesChange={onEdgesChange}
                                onConnect={onConnect}
                                defaultEdgeOptions={{
                                    type: 'straight',
                                    style: {
                                        stroke: '#ACC6FF',
                                        strokeWidth: 2
                                    }
                                }}
                                colorMode="dark"
                                minZoom={0.2}
                                maxZoom={2}
                                fitView
                                fitViewOptions={{
                                    padding: 0.15
                                }}
                            >

                                {/* adds the background grid and zoom controls */}

                                <Background
                                    color="#242839"
                                    gap={28}
                                    size={1}
                                />

                                <Controls />

                            </ReactFlow>

                        </div>

                        {/* buttons for clearing connections or resetting the entire board */}

                        <div className="board-actions">

                            <Button
                                className="clear-connections-button"
                                onClick={clearConnections}
                            >
                                Clear Connections
                            </Button>

                            <Button
                                className="reset-board-button"
                                onClick={resetBoard}
                            >
                                Reset Board
                            </Button>

                        </div>

                    </Card>

                    {/* allows users to submit their theory after reviewing the evidence */}

                    <Card className="your-theory">
                        <h2>Your Theory</h2>

                        <p>{selectedCase.question}</p>

                        <textarea
                            value={theory}
                            placeholder="What do you think happened?"
                            aria-label="Your investigation theory"
                            onChange={(event) => {
                                setTheory(event.target.value);
                                setTheoryMessage('');
                            }}
                        />

                        <Button
                            className="submit-theory-button"
                            onClick={submitTheory}
                        >
                            Submit Theory →
                        </Button>

                        {theoryMessage && (
                            <p className="theory-message" role="status">
                                {theoryMessage}
                            </p>
                        )}

                    </Card>

                    {/* displays the last theory submitted along with feedback */}

                    {savedTheory && (
                        <Card className="saved-theory">
                            <h2>Submitted Theory</h2>

                            <p className="theory-date">
                                {savedTheory.date}
                            </p>

                            <p className="saved-theory-text">
                                {savedTheory.theory}
                            </p>

                            <h3 className={`theory-result ${savedTheory.status}`}>
                                {savedTheory.result}
                            </h3>

                            <p>{savedTheory.feedback}</p>

                            <Link to={`/evidence/${caseId}`}>
                                Review Evidence →
                            </Link>
                        </Card>
                    )}

                </section>

            </section>

        </main>
    );
}

export default InvestigationBoard;
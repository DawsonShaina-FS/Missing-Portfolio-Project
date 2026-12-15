import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';

import {
    ReactFlow,
    Background,
    Controls,
    useNodesState,
    useEdgesState,
    addEdge
} from '@xyflow/react';

import '@xyflow/react/dist/style.css';

import Card from '../Components/Card';
import Button from '../Components/Button';

import cases from '../data/cases';
import evidence from '../data/evidence';
import solutions from '../data/solutions';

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

    const selectedCase = cases.find(
        (item) => item.id === id
    );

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
    const caseEvidence = evidence[caseId] || [];
    const solution = solutions[caseId];

    const nodesKey = `missing-nodes-${caseId}`;
    const edgesKey = `missing-edges-${caseId}`;
    const theoryKey = `missing-theory-${caseId}`;

    const initialNodes = [

        {
            id: 'subject',
            position: { x: 250, y: 30 },
            data: {
                label: selectedCase.person
            }
        },

        ...caseEvidence.map((item, index) => ({
            id: item.id,

            position: {
                x: (index % 3) * 200 + 30,
                y: Math.floor(index / 3) * 130 + 180
            },

            data: {
                label: item.title
            }
        }))

    ];

    const [nodes, setNodes, onNodesChange] =
        useNodesState(
            getSavedData(nodesKey, initialNodes)
        );

    const [edges, setEdges, onEdgesChange] =
        useEdgesState(
            getSavedData(edgesKey, [])
        );

    const [theory, setTheory] = useState('');

    const [savedTheory, setSavedTheory] = useState(
        () => getSavedData(theoryKey, null)
    );

    const [theoryMessage, setTheoryMessage] =
        useState('');

    useEffect(() => {

        localStorage.setItem(
            nodesKey,
            JSON.stringify(nodes)
        );

    }, [nodes, nodesKey]);

    useEffect(() => {

        localStorage.setItem(
            edgesKey,
            JSON.stringify(edges)
        );

    }, [edges, edgesKey]);

    useEffect(() => {

        const history = getSavedData(
            'missing-investigation-history',
            []
        );

        const existingCase = history.find(
            (item) => item.id === caseId
        );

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

    function onConnect(connection) {

        setEdges((currentEdges) =>
            addEdge(connection, currentEdges)
        );

    }

    function clearConnections() {
        setEdges([]);
    }

    function resetBoard() {
        setNodes(initialNodes);
        setEdges([]);
    }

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

        const userTheory = theory.toLowerCase();

        const identifiesSuspect = solution.keywords.some(
            (keyword) => userTheory.includes(keyword)
        );

        const evidenceCount = solution.evidence.filter(
            (group) => group.some(
                (keyword) => userTheory.includes(keyword)
            )
        ).length;

        let result;
        let feedback;
        let status;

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

            const completed =
                result === 'Correct' ||
                existingCase?.status === 'Completed';

            const updatedHistory = [

                ...history.filter(
                    (item) => item.id !== caseId
                ),

                {
                    id: caseId,

                    status: completed
                        ? 'Completed'
                        : 'In Progress',

                    date: new Date().toLocaleDateString()
                }

            ];

            localStorage.setItem(
                'missing-investigation-history',
                JSON.stringify(updatedHistory)
            );

            if (result === 'Correct') {

                const solvedCases = getSavedData(
                    'missing-solved-cases',
                    []
                );

                if (!solvedCases.includes(caseId)) {

                    localStorage.setItem(
                        'missing-solved-cases',

                        JSON.stringify([
                            ...solvedCases,
                            caseId
                        ])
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

            <nav className="breadcrumb">

                <Link to="/cases">
                    Investigations
                </Link>

                <span> / </span>

                <Link to={`/case-details/${caseId}`}>
                    {selectedCase.title}
                </Link>

                <span> / Investigation Board</span>

            </nav>

            <header className="investigation-header">

                <span className="case-number">
                    Case #{caseId}
                </span>

                <h1>Investigation Board</h1>

                <h2>{selectedCase.title}</h2>

                <p>
                    Examine the evidence, establish connections,
                    and develop your theory.
                </p>

            </header>

            <section className="investigation-layout">

                <aside className="investigation-sidebar">

                    <Card className="timeline-card">

                        <h2>Investigation Timeline</h2>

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

                    </Card>

                    <Card className="evidence-locker-card">

                        <h2>Evidence Locker</h2>

                        <p>
                            Review the collected evidence
                            for this investigation.
                        </p>

                        <Link to={`/evidence/${caseId}`}>
                            View Evidence →
                        </Link>

                    </Card>

                </aside>

                <section className="investigation-workspace">

                    <Card className="evidence-board">

                        <h2>Evidence Board</h2>

                        <p>
                            Drag and connect evidence to
                            establish relationships between clues.
                        </p>

                        <div className="flow-board">

                            <ReactFlow
                                nodes={nodes}
                                edges={edges}
                                onNodesChange={onNodesChange}
                                onEdgesChange={onEdgesChange}
                                onConnect={onConnect}
                                fitView
                            >

                                <Background />
                                <Controls />

                            </ReactFlow>

                        </div>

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

                    <Card className="your-theory">

                        <h2>Your Theory</h2>

                        <p>{selectedCase.question}</p>

                        <textarea
                            value={theory}
                            placeholder="Describe your theory and the evidence that supports it..."
                            onChange={(event) => {

                                setTheory(event.target.value);
                                setTheoryMessage('');

                            }}
                        />

                        <Button
                            className="submit-theory-button"
                            onClick={submitTheory}
                        >
                            Submit Theory
                        </Button>

                        {theoryMessage && (
                            <p>{theoryMessage}</p>
                        )}

                    </Card>

                    {savedTheory && (

                        <Card className="saved-theory">

                            <h2>Submitted Theory</h2>

                            <p>{savedTheory.date}</p>

                            <p>{savedTheory.theory}</p>

                            <h3
                                className={`theory-result ${savedTheory.status}`}
                            >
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
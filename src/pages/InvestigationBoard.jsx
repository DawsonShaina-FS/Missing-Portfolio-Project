import { useCallback, useEffect } from 'react';
import { Link } from 'react-router-dom';

import {
    ReactFlow,
    Background,
    Controls,
    addEdge,
    useNodesState,
    useEdgesState
} from '@xyflow/react';

import '@xyflow/react/dist/style.css';

import Card from '../Components/Card';
import Button from '../Components/Button';

const initialNodes = [
    {
        id: '1',
        position: { x: 250, y: 150 },
        data: { label: 'Ciara Owens' }
    },
    {
        id: '2',
        position: { x: 50, y: 25 },
        data: { label: 'Recovered Purse' }
    },
    {
        id: '3',
        position: { x: 450, y: 25 },
        data: { label: 'Local Diner' }
    },
    {
        id: '4',
        position: { x: 50, y: 300 },
        data: { label: 'Street Camera Sighting' }
    },
    {
        id: '5',
        position: { x: 450, y: 300 },
        data: { label: 'Recovered Earring' }
    }
];

const initialEdges = [];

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
    const [nodes, , onNodesChange] =
        useNodesState(getSavedData('missing-nodes', initialNodes));

    const [edges, setEdges, onEdgesChange] =
        useEdgesState(getSavedData('missing-edges', initialEdges));

    const onConnect = useCallback(
        (connection) => {
            setEdges((currentEdges) =>
                addEdge(connection, currentEdges)
            );
        },
        [setEdges]
    );

    useEffect(() => {
        localStorage.setItem(
            'missing-nodes',
            JSON.stringify(nodes)
        );

        localStorage.setItem(
            'missing-edges',
            JSON.stringify(edges)
        );
    }, [nodes, edges]);

    function clearConnections() {
        setEdges([]);
    }

    return (
        <main className="container investigation-board-page">

            <nav className="crumb">
                <Link to="/case-details">← The Disappearance</Link>
                <span> / Investigation Board</span>
            </nav>

            <header className="investigation-header">
                <h1>Investigation Board</h1>
                <p>Connect the evidence and develop your theory.</p>
            </header>

            <section className="investigation-layout" aria-label="Investigation">

                <aside className="investigation-sidebar">

                    <Card className="timeline">
                        <h2>Timeline</h2>

                        <section className="timeline-list">
                            <div>
                                <h3>10:42 PM</h3>
                                <p>Last confirmed sighting</p>
                                <p>Walking down her street</p>
                            </div>

                            <div>
                                <h3>10:45 PM</h3>
                                <p>Street camera captures Ciara Owens</p>
                            </div>

                            <div>
                                <h3>11:00 PM</h3>
                                <p>Ciara stops by the local diner frantically</p>
                            </div>

                            <div>
                                <h3>12:00 AM</h3>
                                <p>Belongings discovered</p>
                            </div>
                        </section>
                    </Card>

                    <Link to="/evidence" className="evidence-locker-button">
                        Evidence Locker
                    </Link>

                </aside>

                <section className="investigation-workspace" aria-label="Investigation workspace">

                    <section className="evidence-board">

                        <header className="evidence-board-header">
                            <h2>Evidence Board</h2>

                            <Button
                                className="clear-connections-button"
                                onClick={clearConnections}
                            >
                                Clear Connections
                            </Button>
                        </header>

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

                    </section>

                    <Card className="your-theory">
                        <h2>Your Theory</h2>

                        <textarea
                            className="theory-input"
                            aria-label="Your theory"
                            placeholder="What do you think happened?"
                        />

                        <Button className="submit-theory-button">
                            Submit Theory
                        </Button>
                    </Card>

                </section>

            </section>

        </main>
    );
}

export default InvestigationBoard;
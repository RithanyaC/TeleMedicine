import React, { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import io from 'socket.io-client';
import SimplePeer from 'simple-peer'; // Peer-to-peer wrapper
import { PhoneOff, Mic, MicOff, Video as VideoIcon, VideoOff } from 'lucide-react';

const socket = io.connect('http://localhost:5000'); // Connect to Signaling Server

const VideoCall = () => {
    const { id: roomId } = useParams(); // Use Consultation ID as Room ID
    const navigate = useNavigate();

    const [stream, setStream] = useState(null);
    const [callAccepted, setCallAccepted] = useState(false);
    const [micOn, setMicOn] = useState(true);
    const [cameraOn, setCameraOn] = useState(true);

    const myVideo = useRef();
    const userVideo = useRef();
    const connectionRef = useRef();

    useEffect(() => {
        // 1. Get User Media
        navigator.mediaDevices.getUserMedia({ video: true, audio: true })
            .then((currentStream) => {
                setStream(currentStream);
                if (myVideo.current) myVideo.current.srcObject = currentStream;
            })
            .catch(err => console.error('Error accessing media devices:', err));

        // 2. Join Room
        socket.emit('join-room', roomId);

        // 3. Listen for User Connected (Initiator logic)
        socket.on('user-connected', (userId) => {
            callUser(userId);
        });

        // 4. Listen for Incoming Call (Receiver logic)
        socket.on('call-made', ({ signal }) => {
            answerCall(signal);
        });

        // 5. Listen for Answer (Initiator logic)
        socket.on('call-answered', ({ signal }) => {
            if (connectionRef.current)
                connectionRef.current.signal(signal);
        });

        return () => {
            socket.off('user-connected');
            socket.off('call-made');
            socket.off('call-answered');
        };
    }, [roomId]);

    // Initiator: Call the new user
    const callUser = (userId) => {
        const peer = new SimplePeer({ initiator: true, trickle: false, stream: stream });

        peer.on('signal', (data) => {
            socket.emit('call-user', { userToCall: userId, signalData: data, from: socket.id });
        });

        peer.on('stream', (userStream) => {
            if (userVideo.current) userVideo.current.srcObject = userStream;
        });

        socket.on('call-accepted', (signal) => {
            setCallAccepted(true);
            peer.signal(signal);
        });

        connectionRef.current = peer;
    };

    // Receiver: Answer the call
    const answerCall = (incomingSignal) => {
        setCallAccepted(true);
        const peer = new SimplePeer({ initiator: false, trickle: false, stream: stream });

        peer.on('signal', (data) => {
            socket.emit('answer-call', { signal: data, to: roomId }); // Simplified: broadcasting answer to room for demo
        });

        peer.on('stream', (userStream) => {
            if (userVideo.current) userVideo.current.srcObject = userStream;
        });

        peer.signal(incomingSignal);
        connectionRef.current = peer;
    };

    const endCall = () => {
        connectionRef.current.destroy();
        navigate('/dashboard/doctor'); // Or back to wherever
        window.location.reload(); // Quick cleanup
    };

    const toggleMic = () => {
        setMicOn(!micOn);
        stream.getAudioTracks()[0].enabled = !micOn;
    };

    const toggleCamera = () => {
        setCameraOn(!cameraOn);
        stream.getVideoTracks()[0].enabled = !cameraOn;
    };

    return (
        <div style={{ backgroundColor: '#202124', height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ position: 'relative', width: '100%', maxWidth: '800px', height: '600px', display: 'flex', gap: '20px' }}>

                {/* My Video */}
                <video playsInline muted ref={myVideo} autoPlay style={{ width: '300px', borderRadius: '12px', border: '2px solid teal' }} />

                {/* User Video */}
                {callAccepted && (
                    <video playsInline ref={userVideo} autoPlay style={{ width: '100%', borderRadius: '12px', backgroundColor: 'black' }} />
                )}

            </div>

            {/* Controls */}
            <div style={{ marginTop: '20px', display: 'flex', gap: '20px' }}>
                <button onClick={toggleMic} className="btn" style={{ borderRadius: '50%', width: '60px', height: '60px', backgroundColor: micOn ? '#3c4043' : '#ea4335', color: 'white' }}>
                    {micOn ? <Mic /> : <MicOff />}
                </button>
                <button onClick={toggleCamera} className="btn" style={{ borderRadius: '50%', width: '60px', height: '60px', backgroundColor: cameraOn ? '#3c4043' : '#ea4335', color: 'white' }}>
                    {cameraOn ? <VideoIcon /> : <VideoOff />}
                </button>
                <button onClick={endCall} className="btn" style={{ borderRadius: '50%', width: '60px', height: '60px', backgroundColor: '#ea4335', color: 'white' }}>
                    <PhoneOff />
                </button>
            </div>

            <p style={{ color: 'white', marginTop: '16px' }}>Room ID: {roomId}</p>
        </div>
    );
};

export default VideoCall;

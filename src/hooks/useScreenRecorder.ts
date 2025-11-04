 import {useState, useRef} from 'react';
 export function useScreenRecorder(){

    const [isRecording, setIsRecording]=useState(false);
    /*mediaRecorderis a built-in browser API used to record audio and/or video streams
      mediaRecorderRef.current can either be a MediaRecorder object or null
    */
     const mediaRecorderRef= useRef<MediaRecorder | null>(null);
    
    /* screenStreamRef = "The Camera"
       Think of this like the live screen feed (what you’re recording).
    */
     const screenStreamRef= useRef<MediaStream | null>(null);
    
    /* mediaRecorderRef = "The Recorder"
       This is the tool that actually records the screen stream and turns it into a downloadable file.
    */
    const mixedAudioStreamRef = useRef<MediaStream | null>(null);
  
    // the blob is a chunk of video as the recording goes on

    const chunksRef= useRef<Blob[]>([]);
    
    // this  function  starts  the  recording. 
   
    const startRecording = async ()=>{
   
        try{
      
      // 1. Ask for permission and get the screen video stream
      const screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true });
        
      // 2. Get microphone audio stream
      const micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
     
      // 3. Attempt to get system audio stream (from speakers)
      const systemStream = await navigator.mediaDevices.getUserMedia({ audio: { deviceId: 'default' } });
      
      // 4. Create an audio context so we can mix multiple audio sources
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      // 5.Output destination for mixed audio
      const destination = audioContext.createMediaStreamDestination();
      
     // 6. Create audio sources from microphone and system audio
      const micSource = audioContext.createMediaStreamSource(micStream);
      const systemSource = audioContext.createMediaStreamSource(systemStream);
      
      // 7. Create gain nodes (volume controls) for mic and system
      const micGain = audioContext.createGain();
      const systemGain = audioContext.createGain();
      
      // You can lower or raise this if needed
      micGain.gain.value = 1.0;
      systemGain.gain.value = 1.0;

            // 7. Connect mic and system audio to their gain controls,
            //  then to the output destination
      micSource.connect(micGain).connect(destination)
      
        }
    }
}
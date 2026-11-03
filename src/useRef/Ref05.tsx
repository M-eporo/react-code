import React from 'react'
import sampleVideo from '../assets/video01.mp4';
export const Ref05 = () => {
    const [isPlaying, setIsPlaying] = React.useState(false);
    const videoRef = React.useRef<HTMLVideoElement>(null);

    function handleClick() {
        if(videoRef.current) {
            console.log(videoRef)
            if(isPlaying) {
                videoRef.current.pause();
                setIsPlaying(false);
            } else {
                videoRef.current.play();
                setIsPlaying(true);
            }
        }
    }

    return (
        <div>
            <button onClick={handleClick}>
                {isPlaying ? 'Stop' : 'Play'}
            </button>
            <div>
                <video src={sampleVideo} ref={videoRef} style={style.video} loop controls playsInline></video>
            </div>
        </div>
    )
}

const style = {
    video: {
        maxWidth: '100%',
        height: 'auto',
    }
}

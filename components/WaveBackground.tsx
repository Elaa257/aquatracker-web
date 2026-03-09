import React from 'react'
import Wave from 'react-wavify'

export default function WaveBackground() {
    return (
        <div className="absolute bottom-0 left-0 w-full pointer-events-none z-0">
            <Wave fill="#8ec5ffff"
                  paused={false}
                  style={{ display: 'flex' }}
                  className="w-full h-[40vh]"
                  options={{
                      height: 20,
                      amplitude: 20,
                      speed: 0.15,
                      points: 3
                  }}
            />
        </div>
    )
}
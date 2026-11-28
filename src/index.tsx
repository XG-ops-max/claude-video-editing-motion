import React from 'react';
import {registerRoot, Composition} from 'remotion';
import {EditingMotion} from './motion';
registerRoot(() => <Composition id="EditingMotion" component={EditingMotion} width={1280} height={720} fps={30} durationInFrames={900}/>);

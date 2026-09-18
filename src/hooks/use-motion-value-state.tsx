import * as React from 'react';
import {type MotionValue} from 'motion/react';

function useMotionValueState(motionValue: MotionValue): number {
  return React.useSyncExternalStore(
    (callback) => {
        return motionValue.on('change', callback);
    },
    () => motionValue.get(),
    () => motionValue.get(),
  );
}

export { useMotionValueState };

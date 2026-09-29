import {create} from "zustand";

interface ViewportStore {
    width: number;
    height: number;
}

export const useViewport = create<ViewportStore>(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
}));

export function syncViewport() {
    const {innerWidth: width, innerHeight: height} = window;
    const state = useViewport.getState();

    if (state.width !== width || state.height !== height) {
        useViewport.setState({width, height});
    }
}

window.addEventListener("resize", syncViewport);
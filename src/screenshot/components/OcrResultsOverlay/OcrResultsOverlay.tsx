import {useEffect, useRef, useState,} from "react";
import {useResizableBounds,} from "@/screenshot/stores/ResizableBoundsStore.ts";

import {OcrHighlights,} from "./OcrHighlights";
import {
    getSelectedSpans,
    getSelectedTextFromModel,
    SpanEntry
} from "@/screenshot/components/OcrResultsOverlay/ocrSelection.ts";
import {quadBounds,} from "./ocrGeometry.ts";
import {OcrTextBoxes} from "@/screenshot/components/OcrResultsOverlay/OcrTextBoxes.tsx";
import {useActionsStore} from "@/screenshot/stores/ActionsStore.ts";

export function OcrResultsOverlay({color}: { color: string }) {
    const showMenu = useResizableBounds(state => state.showMenu);
    const ocrResults = useActionsStore(state => state.ocrResults);

    const containerRef = useRef<HTMLDivElement>(null);
    const spansRef = useRef<Map<string, SpanEntry>>(new Map(),);

    const [selectedSpans, setSelectedSpans,] = useState<SpanEntry[]>([]);

    useEffect(() => {
        const onSelectionChange = () => {
            if (!containerRef.current) {
                setSelectedSpans([]);
                return;
            }

            const selected =
                getSelectedSpans(
                    containerRef.current,
                    spansRef.current,
                );

            setSelectedSpans(selected);
        };

        const onCopy = (e: ClipboardEvent,) => {
            if (!containerRef.current) {
                return;
            }

            const selected = getSelectedSpans(containerRef.current, spansRef.current,);

            if (selected.length === 0) {
                return;
            }

            const text = getSelectedTextFromModel(ocrResults, selected,);

            if (!text) return;


            e.preventDefault();

            e.clipboardData?.setData("text/plain", text,);
        };

        document.addEventListener("selectionchange", onSelectionChange,);
        document.addEventListener("copy", onCopy,);

        return () => {
            document.removeEventListener("selectionchange", onSelectionChange,);
            document.removeEventListener("copy", onCopy,);
        };
    }, [ocrResults]);

    if (!showMenu || ocrResults.length === 0) {
        return null;
    }

    return (<div ref={containerRef} className="absolute inset-0 pointer-events-none z-5">

            <OcrTextBoxes ocrResults={ocrResults} color={color}/>

            {ocrResults.map((result, ri) =>
                result.characters.map((ch, ci) => {
                        if (!ch.points) {
                            return null;
                        }

                        const box = quadBounds(ch.points,);

                        return (<span key={`${ri}-${ci}`}
                                      ref={el => {
                                          const key = `${ri}-${ci}`;

                                          if (el)
                                              spansRef.current.set(key, {el, ri, ci, box,},);
                                          else
                                              spansRef.current.delete(key,);

                                      }}
                                      className="ocr-char absolute pointer-events-auto cursor-text select-text"
                                      style={{
                                          left: box.left,
                                          top: box.top,
                                          width: box.width,
                                          height: box.height,
                                          lineHeight: `${box.height}px`,
                                          color: "transparent",
                                      }}>
                                {ch.character}
                            </span>
                        );
                    },
                ),
            )}

            <OcrHighlights ocrResults={ocrResults} selectedSpans={selectedSpans} color={color}/>
        </div>
    );
}
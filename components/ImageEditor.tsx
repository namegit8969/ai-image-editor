import React, { useRef, useEffect, useState, useCallback } from 'react';
import BrushIcon from './icons/BrushIcon';
import EraserIcon from './icons/EraserIcon';
import UndoIcon from './icons/UndoIcon';
import RedoIcon from './icons/RedoIcon';
import VisibilityOnIcon from './icons/VisibilityOnIcon';
import VisibilityOffIcon from './icons/VisibilityOffIcon';


interface ImageEditorProps {
  imageSrc: string;
  onMaskUpdate: (mask: string | null) => void;
}

type Tool = 'brush' | 'eraser';

const ImageEditor: React.FC<ImageEditorProps> = ({ imageSrc, onMaskUpdate }) => {
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawing = useRef(false);
  const lastPos = useRef<{ x: number; y: number } | null>(null);

  const [brushSize, setBrushSize] = useState(40);
  const [tool, setTool] = useState<Tool>('brush');
  const [isMaskVisible, setIsMaskVisible] = useState(true);

  // Undo/Redo state
  const [history, setHistory] = useState<ImageData[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  
  const saveState = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx || !canvas) return;

    const newHistory = history.slice(0, historyIndex + 1);
    const newImageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    newHistory.push(newImageData);
    
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  }, [history, historyIndex]);

  const generateMaskFromHistory = useCallback(() => {
     if (history.length === 0 || historyIndex < 0) {
        onMaskUpdate(null);
        return;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;

    const currentImageData = history[historyIndex];
    if (!currentImageData) return;
    
    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = canvas.width;
    maskCanvas.height = canvas.height;
    const maskCtx = maskCanvas.getContext('2d');
    if(!maskCtx) return;

    maskCtx.fillStyle = 'black';
    maskCtx.fillRect(0, 0, maskCanvas.width, maskCanvas.height);
    
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = canvas.width;
    tempCanvas.height = canvas.height;
    const tempCtx = tempCanvas.getContext('2d');
    if (tempCtx) {
        tempCtx.putImageData(currentImageData, 0, 0);
        maskCtx.drawImage(tempCanvas, 0, 0);
    }

    onMaskUpdate(maskCanvas.toDataURL('image/png'));
  }, [history, historyIndex, onMaskUpdate]);

  // Recalculates mask when history changes
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (ctx && history.length > 0 && historyIndex >= 0) {
      const imageData = history[historyIndex];
      ctx.putImageData(imageData, 0, 0);
      generateMaskFromHistory();
    }
  }, [historyIndex, history, generateMaskFromHistory]);
  
  // --- Start of new drawing logic ---

  const getCoordinates = (e: MouseEvent | TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  };

  const startDrawing = useCallback((e: MouseEvent | TouchEvent) => {
    const coords = getCoordinates(e);
    if (!coords) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if(!ctx) return;

    isDrawing.current = true;
    lastPos.current = coords;
    
    // Draw a single dot for immediate feedback on click/tap
    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (tool === 'brush') {
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = 'rgba(255, 255, 255, 1)';
    } else { // eraser
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = 'rgba(0,0,0,1)';
    }

    ctx.beginPath();
    ctx.arc(coords.x, coords.y, brushSize / 2, 0, Math.PI * 2);
    ctx.fill();

  }, [brushSize, tool]);
  
  const draw = useCallback((e: MouseEvent | TouchEvent) => {
    if (!isDrawing.current) return;
    
    const coords = getCoordinates(e);
    if(!coords) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    
    if (tool === 'brush') {
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = 'rgba(255, 255, 255, 1)';
    } else { // eraser
        ctx.globalCompositeOperation = 'destination-out';
    }

    if (lastPos.current) {
        ctx.beginPath();
        ctx.moveTo(lastPos.current.x, lastPos.current.y);
        ctx.lineTo(coords.x, coords.y);
        ctx.stroke();
    }
    lastPos.current = coords;
  }, [brushSize, tool]);
  
  const stopDrawing = useCallback(() => {
    if(!isDrawing.current) return;
    isDrawing.current = false;
    lastPos.current = null;
    saveState();
  }, [saveState]);

  // --- End of new drawing logic ---

  // Main useEffect for initialization and event listeners
  useEffect(() => {
    const canvas = canvasRef.current;
    const image = imageRef.current;
    if (!canvas || !image) return;
    const ctx = canvas.getContext('2d');

    const handleImageLoad = () => {
      const { naturalWidth, naturalHeight, clientWidth, clientHeight } = image;
      canvas.style.width = `${clientWidth}px`;
      canvas.style.height = `${clientHeight}px`;
      canvas.width = naturalWidth;
      canvas.height = naturalHeight;
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const initialImageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        setHistory([initialImageData]);
        setHistoryIndex(0);
      }
    };

    if (image.complete) {
      handleImageLoad();
    } else {
      image.addEventListener('load', handleImageLoad);
    }
    
    const preventDefault = (e: TouchEvent) => e.preventDefault();
    
    // Attach Listeners
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseleave', stopDrawing);
    
    canvas.addEventListener('touchstart', startDrawing, { passive: false });
    canvas.addEventListener('touchmove', draw, { passive: false });
    canvas.addEventListener('touchend', stopDrawing);

    // Prevent scrolling on mobile when drawing on canvas
    canvas.addEventListener('touchstart', preventDefault, { passive: false });
    canvas.addEventListener('touchmove', preventDefault, { passive: false });


    return () => {
      image.removeEventListener('load', handleImageLoad);
      
      // Detach Listeners
      canvas.removeEventListener('mousedown', startDrawing);
      canvas.removeEventListener('mousemove', draw);
      canvas.removeEventListener('mouseup', stopDrawing);
      canvas.removeEventListener('mouseleave', stopDrawing);
      
      canvas.removeEventListener('touchstart', startDrawing);
      canvas.removeEventListener('touchmove', draw);
      canvas.removeEventListener('touchend', stopDrawing);
      
      canvas.removeEventListener('touchstart', preventDefault);
      canvas.removeEventListener('touchmove', preventDefault);
    };
  }, [imageSrc, startDrawing, draw, stopDrawing]);

  const clearMask = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (ctx && canvas) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const initialImageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      setHistory([initialImageData]);
      setHistoryIndex(0);
      onMaskUpdate(null);
    }
  };
  
  const handleUndo = () => {
    if (historyIndex > 0) {
        setHistoryIndex(historyIndex - 1);
    }
  }

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
        setHistoryIndex(historyIndex + 1);
    }
  }
  
  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative w-full max-w-full aspect-auto overflow-hidden rounded-lg shadow-lg bg-gray-200 dark:bg-gray-900 touch-none">
        <img ref={imageRef} src={imageSrc} alt="Original" className="block w-full h-auto" crossOrigin="anonymous"/>
        <canvas ref={canvasRef} className={`absolute top-0 left-0 w-full h-full opacity-50 bg-purple-500/20 ${isMaskVisible ? 'visible' : 'invisible'} cursor-crosshair`} />
      </div>
      
      <div className="w-full flex flex-wrap items-center justify-center gap-4 bg-gray-200/50 dark:bg-gray-900/50 p-3 rounded-lg border border-gray-300 dark:border-gray-700">
        <div className="flex items-center gap-2 p-1 bg-gray-300/70 dark:bg-gray-700 rounded-md">
            <button onClick={() => setTool('brush')} title="Brush" className={`p-2 rounded-md ${tool === 'brush' ? 'bg-indigo-500 text-white' : 'bg-transparent hover:bg-gray-400/50 dark:hover:bg-gray-600'}`}><BrushIcon /></button>
            <button onClick={() => setTool('eraser')} title="Eraser" className={`p-2 rounded-md ${tool === 'eraser' ? 'bg-indigo-500 text-white' : 'bg-transparent hover:bg-gray-400/50 dark:hover:bg-gray-600'}`}><EraserIcon /></button>
        </div>
        <div className="flex items-center gap-2 p-1 bg-gray-300/70 dark:bg-gray-700 rounded-md">
            <button onClick={handleUndo} disabled={!canUndo} title="Undo" className="p-2 rounded-md bg-transparent hover:bg-gray-400/50 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"><UndoIcon /></button>
            <button onClick={handleRedo} disabled={!canRedo} title="Redo" className="p-2 rounded-md bg-transparent hover:bg-gray-400/50 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"><RedoIcon /></button>
        </div>
        <div className="flex items-center gap-2">
            <BrushIcon className="w-4 h-4 text-gray-500 dark:text-gray-400" />
            <input
              type="range"
              min="5"
              max="150"
              value={brushSize}
              onChange={(e) => setBrushSize(Number(e.target.value))}
              className="w-24 sm:w-32 cursor-pointer"
            />
        </div>
        <div className="flex items-center gap-2">
             <button onClick={() => setIsMaskVisible(!isMaskVisible)} title="Toggle Mask Visibility" className="p-2 rounded-md bg-gray-300/70 dark:bg-gray-700 hover:bg-gray-400/50 dark:hover:bg-gray-600">
                {isMaskVisible ? <VisibilityOnIcon/> : <VisibilityOffIcon/>}
            </button>
            <button onClick={clearMask} className="px-3 py-2 bg-gray-500 hover:bg-gray-600 dark:bg-gray-600 dark:hover:bg-gray-500 text-white font-semibold rounded-md transition-colors duration-200 text-sm">Clear</button>
        </div>
      </div>
    </div>
  );
};

export default ImageEditor;
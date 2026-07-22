import { useRef, useState, useEffect, useCallback } from 'react';
import { Camera, RotateCcw, Sparkles, ScanText } from 'lucide-react';
import { recognizeText } from '../lib/ocr';
import { solve } from '../lib/solver/engine';
import { classify } from '../lib/classifier';
import { buildCameraExplanation } from '../lib/formatter';
import { saveExplanation } from '../lib/storage';
import ExplanationView from '../components/ExplanationView';
import type { CameraExplanation } from '../types';

export default function CameraScreen() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [photo, setPhoto] = useState<string>('');
  const [recognizedText, setRecognizedText] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [explanation, setExplanation] = useState<CameraExplanation | null>(null);
  const [topicIds, setTopicIds] = useState<{ chapterId: string; topicId: string } | null>(null);

  const startCamera = useCallback(async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      setError('Could not access camera. Please allow camera permission or type the problem below.');
    }
  }, []);

  useEffect(() => {
    startCamera();
    return () => {
      stream?.getTracks().forEach((track) => track.stop());
    };
  }, [startCamera, stream]);

  const capture = () => {
    if (!videoRef.current || !stream) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0);
    setPhoto(canvas.toDataURL('image/jpeg', 0.9));
    setExplanation(null);
    setRecognizedText('');
  };

  const runOcr = async () => {
    if (!photo) return;
    setLoading(true);
    setError('');
    try {
      const result = await recognizeText(photo);
      setRecognizedText(result.text);
    } catch (err) {
      setError('OCR failed. Please type the problem manually.');
    } finally {
      setLoading(false);
    }
  };

  const runSolve = () => {
    if (!recognizedText) return;
    const { chapterId, topicId } = classify(recognizedText);
    setTopicIds({ chapterId, topicId });
    const solverResult = solve(recognizedText);
    const full = buildCameraExplanation(photo, recognizedText, solverResult);
    setExplanation(full);
    saveExplanation(full);
  };

  const retake = () => {
    setPhoto('');
    setExplanation(null);
    setRecognizedText('');
    setTopicIds(null);
    setError('');
  };

  return (
    <div className="p-4 pb-24 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Camera</h1>

      {error && (
        <div className="bg-red-900/30 border border-red-800 text-red-200 rounded-xl p-3 mb-4 text-sm">
          {error}
        </div>
      )}

      {!photo ? (
        <div className="space-y-4">
          <div className="relative aspect-[3/4] bg-slate-900 rounded-xl overflow-hidden border border-slate-800">
            <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
          </div>
          <button
            onClick={capture}
            disabled={!stream}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 text-white rounded-xl py-3 font-semibold flex items-center justify-center gap-2"
          >
            <Camera className="w-5 h-5" /> Capture Problem
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <img src={photo} alt="Captured problem" className="w-full rounded-xl border border-slate-800" />

          {!recognizedText && (
            <button
              onClick={runOcr}
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-500 disabled:bg-slate-700 text-white rounded-xl py-3 font-medium flex items-center justify-center gap-2"
            >
              <ScanText className="w-4 h-4" /> {loading ? 'Reading...' : 'Read Text (OCR)'}
            </button>
          )}

          {recognizedText && (
            <>
              <textarea
                value={recognizedText}
                onChange={(e) => setRecognizedText(e.target.value)}
                rows={3}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-sm focus:outline-none focus:border-blue-500"
              />
              <div className="flex gap-3">
                <button
                  onClick={retake}
                  className="flex-1 bg-slate-800 hover:bg-slate-700 text-white rounded-xl py-3 font-medium flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" /> Retake
                </button>
                <button
                  onClick={runSolve}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl py-3 font-medium flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" /> Explain
                </button>
              </div>
            </>
          )}

          {explanation && <ExplanationView explanation={explanation} chapterId={topicIds?.chapterId} topicId={topicIds?.topicId} />}
        </div>
      )}
    </div>
  );
}

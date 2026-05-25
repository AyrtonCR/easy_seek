import React from 'react';

function VideoPage() {
  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6 flex flex-col items-center">
      <div className="w-full text-left">
        <h2 className="text-3xl font-bold text-brandPurpleDeep">Application Tutorial Walkthrough</h2>
        <p className="text-gray-600 mt-2">
          Learn how to easily search, filter map locations, check harvest statuses, and responsibly gather fruit across your neighborhood.
        </p>
      </div>

      <div className="w-full bg-white border border-gray-200 rounded-2xl p-4 shadow-sm flex flex-col items-center">
        <div className="w-full aspect-video rounded-xl overflow-hidden bg-gray-900 relative shadow-inner">
          <video 
            controls 
            className="w-full h-full object-cover"
            aria-label="EasySeek Platform usage tutorial video"
          >
            <source src="/assets/easyseek-tutorial.mp4" type="video/mp4" />
            Your browser does not support the HTML5 video playback standard.
          </video>
        </div>
      </div>
    </div>
  );
}

export default VideoPage;
import React, { useState, useRef, useEffect } from 'react';
import { Language, Page, Complaint, StatusUpdate } from '../types';

interface ComplaintProps {
  language: Language;
  navigate: (page: Page) => void;
  complaints: Complaint[];
}

const ComplaintScreen: React.FC<ComplaintProps> = ({ language, navigate, complaints }) => {
  const [view, setView] = useState<'form' | 'status'>('form');
  const [submitted, setSubmitted] = useState(false);
  const [expandedComplaintId, setExpandedComplaintId] = useState<string | null>(null);

  // Form state
  const [category, setCategory] = useState('Water Supply');
  const [description, setDescription] = useState('');
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [locationCords, setLocationCords] = useState<{ lat: number; lng: number } | null>(null);
  const [isFetchingLocation, setIsFetchingLocation] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  
  // Camera state
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let stream: MediaStream | null = null;
    if (isCameraOpen && videoRef.current) {
        navigator.mediaDevices.getUserMedia({ video: true })
            .then(s => {
                stream = s;
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            })
            .catch(err => {
                console.error("Error accessing camera: ", err);
                alert(language === 'en' ? 'Could not access the camera. Please check permissions.' : 'कॅमेरा ऍक्सेस करू शकलो नाही. कृपया परवानग्या तपासा.');
                setIsCameraOpen(false);
            });
    }

    return () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
        }
    };
  }, [isCameraOpen, language]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setPhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const openCamera = () => {
      setIsCameraOpen(true);
  };

  const closeCamera = () => {
      setIsCameraOpen(false);
  };
  
  const handleGetLocation = () => {
    setIsFetchingLocation(true);
    setLocationError(null);
    setLocationCords(null);

    if (!navigator.geolocation) {
        setLocationError(language === 'en' ? 'Geolocation is not supported by your browser.' : 'तुमच्या ब्राउझरद्वारे भौगोलिक स्थान समर्थित नाही.');
        setIsFetchingLocation(false);
        return;
    }
    
    navigator.geolocation.getCurrentPosition(
        (position) => {
            setLocationCords({
                lat: position.coords.latitude,
                lng: position.coords.longitude,
            });
            setIsFetchingLocation(false);
        },
        () => {
            setLocationError(language === 'en' ? 'Unable to retrieve location. Please enable location services in your browser settings.' : 'स्थान मिळवता आले नाही. कृपया तुमच्या ब्राउझर सेटिंग्जमध्ये स्थान सेवा सक्षम करा.');
            setIsFetchingLocation(false);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const capturePhoto = () => {
      if (videoRef.current && canvasRef.current) {
          const video = videoRef.current;
          const canvas = canvasRef.current;
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          const context = canvas.getContext('2d');
          if (context) {
              context.drawImage(video, 0, 0, canvas.width, canvas.height);
              const dataUrl = canvas.toDataURL('image/jpeg');
              setPhotoPreview(dataUrl);

              canvas.toBlob(blob => {
                  if (blob) {
                      const file = new File([blob], "complaint-capture.jpg", { type: "image/jpeg" });
                      setPhoto(file);
                  }
              }, 'image/jpeg');
          }
          closeCamera();
      }
  };

  const removePhoto = () => {
    setPhoto(null);
    setPhotoPreview(null);
    const fileInput = document.getElementById('photo-upload') as HTMLInputElement;
    if(fileInput) fileInput.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() || !locationCords) return;
    
    // In a real app, this would submit to a backend.
    // Here we'll just show the success animation.
    setSubmitted(true);
    setTimeout(() => {
        setSubmitted(false);
        // Reset form fields
        setCategory('Water Supply');
        setDescription('');
        removePhoto();
        setLocationCords(null);
        setLocationError(null);
        setView('status');
    }, 2000);
  };

  const getStatusChip = (status: StatusUpdate['status']) => {
    switch (status) {
      case 'Pending':
        return <span className="px-2 py-1 text-xs font-semibold text-yellow-800 bg-yellow-200 rounded-full">{language === 'en' ? 'Pending' : 'प्रलंबित'}</span>;
      case 'In Progress':
        return <span className="px-2 py-1 text-xs font-semibold text-blue-800 bg-blue-200 rounded-full">{language === 'en' ? 'In Progress' : 'प्रगतीपथावर'}</span>;
      case 'Resolved':
        return <span className="px-2 py-1 text-xs font-semibold text-green-800 bg-green-200 rounded-full">{language === 'en' ? 'Resolved' : 'निकाली काढले'}</span>;
      default:
        return null;
    }
  };
  
  const toggleComplaintDetails = (id: string) => {
    setExpandedComplaintId(prevId => prevId === id ? null : id);
  };

  if (submitted) {
    return (
      <div className="h-[calc(100vh-8rem)] flex flex-col items-center justify-center text-center p-8 animate-fade-in">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6">
            <svg className="w-16 h-16 text-green-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path className="animate-draw-check" strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-800">{language === 'en' ? 'Success!' : 'यशस्वी!'}</h2>
        <p className="text-gray-600 mt-2">{language === 'en' ? 'Your complaint has been submitted.' : 'तुमची तक्रार यशस्वीरित्या नोंदवली गेली आहे.'}</p>
      </div>
    );
  }

  return (
    <div className="p-4">
      {isCameraOpen && (
        <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center">
            <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover"></video>
            <canvas ref={canvasRef} className="hidden"></canvas>
            <div className="absolute bottom-5 left-0 right-0 flex justify-center items-center">
                 <button
                    type="button"
                    onClick={capturePhoto}
                    className="w-16 h-16 bg-white rounded-full border-4 border-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-white"
                    aria-label={language === 'en' ? 'Capture photo' : 'फोटो काढा'}
                 ></button>
            </div>
            <button
                type="button"
                onClick={closeCamera}
                className="absolute top-4 right-4 bg-black/50 text-white rounded-full p-2"
                aria-label={language === 'en' ? 'Close camera' : 'कॅमेरा बंद करा'}
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
        </div>
      )}

      <div className="flex mb-4 border-b">
        <button onClick={() => setView('form')} className={`flex-1 py-2 font-semibold ${view === 'form' ? 'text-orange-600 border-b-2 border-orange-600' : 'text-gray-500'}`}>{language === 'en' ? 'File Complaint' : 'तक्रार नोंदवा'}</button>
        <button onClick={() => setView('status')} className={`flex-1 py-2 font-semibold ${view === 'status' ? 'text-orange-600 border-b-2 border-orange-600' : 'text-gray-500'}`}>{language === 'en' ? 'Track Status' : 'स्थिती तपासा'}</button>
      </div>

      {view === 'form' && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">{language === 'en' ? 'Category' : 'श्रेणी'}</label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-orange-500 focus:border-orange-500 sm:text-sm rounded-md">
              <option value="Water Supply">{language === 'en' ? 'Water Supply' : 'पाणीपुरवठा'}</option>
              <option value="Roads">{language === 'en' ? 'Roads' : 'रस्ते'}</option>
              <option value="Waste Management">{language === 'en' ? 'Waste Management' : 'कचरा व्यवस्थापन'}</option>
              <option value="Street Lights">{language === 'en' ? 'Street Lights' : 'पथदिवे'}</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">{language === 'en' ? 'Description' : 'वर्णन'}</label>
            <textarea 
              rows={4} 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className="mt-1 shadow-sm focus:ring-orange-500 focus:border-orange-500 block w-full sm:text-sm border border-gray-300 rounded-md p-2"
             ></textarea>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              {language === 'en' ? 'Live Location' : 'थेट स्थान'}
              <span className="text-red-500">*</span>
            </label>
            <div className="mt-1">
              <button
                type="button"
                onClick={handleGetLocation}
                disabled={isFetchingLocation}
                className="w-full flex items-center justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                {isFetchingLocation 
                  ? (language === 'en' ? 'Fetching...' : 'मिळवत आहे...') 
                  : (language === 'en' ? 'Share Live Location' : 'थेट स्थान शेअर करा')
                }
              </button>
              {locationError && (
                <p className="mt-2 text-xs text-red-600">{locationError}</p>
              )}
              {locationCords && !locationError && (
                <div className="mt-2 p-2 bg-green-100 text-green-800 text-xs rounded-md">
                  <p className="font-semibold">{language === 'en' ? 'Location Captured!' : 'स्थान घेतले!'}</p>
                  <p>Lat: {locationCords.lat.toFixed(5)}, Lng: {locationCords.lng.toFixed(5)}</p>
                </div>
              )}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">{language === 'en' ? 'Attach Photo (Optional)' : 'फोटो जोडा (ऐच्छिक)'}</label>
            <div className="mt-1 flex gap-2">
              <label htmlFor="photo-upload" className="flex items-center justify-center cursor-pointer flex-1 text-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                  {language === 'en' ? 'Upload File' : 'फाईल अपलोड'}
              </label>
              <input id="photo-upload" type="file" onChange={handlePhotoChange} accept="image/*" className="hidden" />
              <button type="button" onClick={openCamera} className="flex items-center justify-center flex-1 text-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2-2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  {language === 'en' ? 'Take Photo' : 'फोटो काढा'}
              </button>
            </div>
          </div>
          
          {photoPreview && (
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">{language === 'en' ? 'Photo Preview' : 'फोटो पूर्वावलोकन'}</label>
              <div className="relative inline-block">
                <img src={photoPreview} alt={language === 'en' ? "Complaint preview" : "तक्रार पूर्वावलोकन"} className="rounded-lg w-32 h-32 object-cover border-2 border-gray-200" />
                <button 
                    type="button" 
                    onClick={removePhoto} 
                    className="absolute top-0 right-0 -mt-2 -mr-2 bg-red-600 text-white rounded-full p-1 leading-none shadow-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                    aria-label={language === 'en' ? 'Remove photo' : 'फोटो काढा'}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            </div>
          )}

          <button type="submit" disabled={submitted || !description.trim() || !locationCords} className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:bg-gray-400">
            {submitted ? (language === 'en' ? 'Submitting...' : 'सादर करत आहे...') : (language === 'en' ? 'Submit Complaint' : 'तक्रार सादर करा')}
          </button>
        </form>
      )}

      {view === 'status' && (
        <div className="space-y-4">
          {complaints.map(c => {
            const latestStatus = c.statusHistory[0];
            return (
              <div key={c.id} className="bg-white rounded-lg shadow overflow-hidden">
                <div onClick={() => toggleComplaintDetails(c.id)} className="p-4 cursor-pointer">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-bold text-gray-800">{c.category[language]}</p>
                      <p className="text-sm text-gray-600 mt-1">{c.description}</p>
                      <p className="text-xs text-gray-400 mt-2">{language === 'en' ? 'Complaint ID: ' : 'तक्रार आयडी: '}{c.id} | {latestStatus.date}</p>
                    </div>
                    {getStatusChip(latestStatus.status)}
                  </div>
                </div>
                {expandedComplaintId === c.id && (
                    <div className="bg-gray-50 px-4 pb-4 pt-2 border-t border-gray-200">
                      <h4 className="font-semibold text-sm text-gray-700 mb-3">{language === 'en' ? 'Status History' : 'स्थिती इतिहास'}</h4>
                      <div className="relative border-l-2 border-orange-200 ml-2">
                        {[...c.statusHistory].reverse().map((update, index) => (
                           <div key={index} className="mb-4 ml-6">
                             <div className="absolute -left-[9px] mt-1.5 w-4 h-4 bg-orange-500 rounded-full border-2 border-white"></div>
                             <p className="text-xs text-gray-500">{update.date}</p>
                             <p className="font-semibold text-gray-800">{getStatusChip(update.status)}</p>
                             <p className="text-sm text-gray-600">{update.details[language]}</p>
                           </div>
                        ))}
                      </div>
                    </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ComplaintScreen;

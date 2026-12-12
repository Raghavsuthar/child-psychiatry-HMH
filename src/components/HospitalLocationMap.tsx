import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { Language } from '../types';

interface HospitalLocationMapProps {
  language: Language;
  hospitalName: string;
  departmentName: string;
}

interface ResolvedHospitalPlace {
  id: string;
  displayName: string;
  formattedAddress: string;
  location: google.maps.LatLngLiteral;
  googleMapsURI: string | null;
}

const HOSPITAL_SEARCH_QUERY =
  'Hospital for Mental Health, Shahibaug, Ahmedabad, Gujarat, India';

// Broad Ahmedabad city viewport used only while live Places lookup centers on the hospital
const AHMEDABAD_VIEWPORT_CENTER: google.maps.LatLngLiteral = {
  lat: 23.035,
  lng: 72.585,
};

const MAP_LABELS: Record<
  Language,
  {
    openInGoogleMaps: string;
    getDirections: string;
    locating: string;
    recenter: string;
    retry: string;
    unavailableTitle: string;
    unavailableBody: string;
    lookupFallbackNote: string;
  }
> = {
  en: {
    openInGoogleMaps: 'Open in Google Maps',
    getDirections: 'Get Directions',
    locating: 'Locating hospital on Google Maps…',
    recenter: 'Center on hospital',
    retry: 'Try again',
    unavailableTitle: 'Interactive map is currently unavailable',
    unavailableBody:
      'You can still open Mental Health Hospital, Shahibaug, Ahmedabad directly in Google Maps using the buttons below.',
    lookupFallbackNote:
      'Showing Ahmedabad area. Open Google Maps below for exact turn-by-turn directions to the hospital.',
  },
  hi: {
    openInGoogleMaps: 'गूगल मैप्स में खोलें',
    getDirections: 'दिशा-निर्देश पाएं',
    locating: 'गूगल मैप्स पर अस्पताल खोजा जा रहा है…',
    recenter: 'अस्पताल पर केंद्रित करें',
    retry: 'पुनः प्रयास करें',
    unavailableTitle: 'इंटरैक्टिव मानचित्र अभी उपलब्ध नहीं है',
    unavailableBody:
      'आप नीचे दिए गए बटन से मेंटल हेल्थ हॉस्पिटल, शाहीबाग, अहमदाबाद को सीधे गूगल मैप्स में खोल सकते हैं।',
    lookupFallbackNote:
      'अहमदाबाद क्षेत्र दिखाया जा रहा है। सटीक दिशा-निर्देशों के लिए नीचे गूगल मैप्स खोलें।',
  },
  gu: {
    openInGoogleMaps: 'ગૂગલ મેપ્સમાં ખોલો',
    getDirections: 'દિશા-નિર્દેશ મેળવો',
    locating: 'ગૂગલ મેપ્સ પર હોસ્પિટલ શોધાઈ રહી છે…',
    recenter: 'હોસ્પિટલ પર કેન્દ્રિત કરો',
    retry: 'ફરી પ્રયાસ કરો',
    unavailableTitle: 'ઇન્ટરેક્ટિવ નકશો હાલમાં ઉપલબ્ધ નથી',
    unavailableBody:
      'તમે નીચેના બટન દ્વારા મેન્ટલ હેલ્થ હોસ્પિટલ, શાહીબાગ, અમદાવાદને સીધા ગૂગલ મેપ્સમાં ખોલી શકો છો.',
    lookupFallbackNote:
      'અમદાવાદ વિસ્તાર દર્શાવેલ છે. સચોટ દિશા-નિર્દેશો માટે નીચે ગૂગલ મેપ્સ ખોલો.',
  },
};

function isQuotaError(err: unknown): boolean {
  const text = err instanceof Error ? err.message : String(err);
  return (
    text.includes('429') ||
    text.includes('RESOURCE_EXHAUSTED') ||
    text.includes('OVER_QUERY_LIMIT') ||
    text.includes('QuotaExceeded')
  );
}

interface InnerHospitalMapProps {
  language: Language;
  hospitalName: string;
  departmentName: string;
  onPlaceResolved: (place: ResolvedHospitalPlace | null) => void;
  resolvedPlace: ResolvedHospitalPlace | null;
}

function InnerHospitalMap({
  language,
  hospitalName,
  departmentName,
  onPlaceResolved,
  resolvedPlace,
}: InnerHospitalMapProps) {
  const labels = MAP_LABELS[language];
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const [isSearching, setIsSearching] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);

  const onPlaceResolvedRef = useRef(onPlaceResolved);
  onPlaceResolvedRef.current = onPlaceResolved;

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{
    key: string;
    promise: Promise<ResolvedHospitalPlace | null>;
  } | null>(null);
  const viewportRef = useRef<google.maps.LatLngBounds | null>(null);

  const runHospitalLookup = useCallback(
    (forceRetry = false) => {
      if (!placesLib) return;
      const requestKey = `${HOSPITAL_SEARCH_QUERY}:${language}`;
      if (!forceRetry && lastFetchedKeyRef.current === requestKey) {
        return;
      }

      let activePromise: Promise<ResolvedHospitalPlace | null>;
      if (!forceRetry && inFlightRef.current?.key === requestKey) {
        activePromise = inFlightRef.current.promise;
      } else {
        setIsSearching(true);
        setLookupError(null);

        activePromise = placesLib.Place.searchByText({
          textQuery: HOSPITAL_SEARCH_QUERY,
          fields: [
            'id',
            'displayName',
            'formattedAddress',
            'location',
            'googleMapsURI',
            'viewport',
          ],
          language,
          region: 'IN',
          maxResultCount: 1,
        }).then((response) => {
          const match = response.places?.[0];
          if (!match?.location) {
            return null;
          }
          if (match.viewport) {
            viewportRef.current = match.viewport;
          }
          return {
            id: match.id,
            displayName: match.displayName || hospitalName,
            formattedAddress: match.formattedAddress || '',
            location: {
              lat: match.location.lat(),
              lng: match.location.lng(),
            },
            googleMapsURI: match.googleMapsURI ?? null,
          };
        });

        inFlightRef.current = { key: requestKey, promise: activePromise };
      }

      let cancelled = false;
      activePromise
        .then((result) => {
          if (cancelled) return;
          lastFetchedKeyRef.current = requestKey;
          onPlaceResolvedRef.current(result);
          if (!result) {
            setLookupError(labels.lookupFallbackNote);
          } else {
            setInfoOpen(true);
          }
        })
        .catch((err: unknown) => {
          if (cancelled) return;
          lastFetchedKeyRef.current = requestKey;
          if (isQuotaError(err)) {
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          }
          setLookupError(labels.lookupFallbackNote);
        })
        .finally(() => {
          if (!cancelled) {
            setIsSearching(false);
          }
        });

      return () => {
        cancelled = true;
      };
    },
    [placesLib, language, hospitalName, labels.lookupFallbackNote]
  );

  useEffect(() => {
    if (!placesLib) return;
    return runHospitalLookup(false);
  }, [placesLib, runHospitalLookup]);

  useEffect(() => {
    if (!map || !resolvedPlace?.location) return;
    if (viewportRef.current) {
      map.fitBounds(viewportRef.current);
      const currentZoom = map.getZoom();
      if (currentZoom && currentZoom > 17) {
        map.setZoom(16);
      }
    } else {
      map.setCenter(resolvedPlace.location);
      map.setZoom(16);
    }
  }, [map, resolvedPlace]);

  const handleRecenter = () => {
    if (!map || !resolvedPlace?.location) return;
    map.panTo(resolvedPlace.location);
    map.setZoom(16);
    setInfoOpen(true);
  };

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="h-[340px] sm:h-[380px] w-full bg-surface-warm flex flex-col items-center justify-center p-6 text-center gap-2">
        <span
          className="material-symbols-outlined text-primary text-[30px]"
          aria-hidden="true"
        >
          location_on
        </span>
        <p className="font-title text-[16px] font-semibold text-on-surface">
          {labels.unavailableTitle}
        </p>
        <p className="text-[14px] text-on-surface-muted max-w-md">
          {labels.unavailableBody}
        </p>
      </div>
    );
  }

  return (
    <div className="relative h-[340px] sm:h-[380px] w-full bg-surface-warm">
      <GoogleMap
        defaultCenter={AHMEDABAD_VIEWPORT_CENTER}
        defaultZoom={12}
        mapId="DEMO_MAP_ID"
        gestureHandling="cooperative"
        streetViewControl={false}
        fullscreenControl={true}
        mapTypeControl={false}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        className="w-full h-full"
      >
        {resolvedPlace?.location && (
          <AdvancedMarker
            ref={markerRef}
            position={resolvedPlace.location}
            title={resolvedPlace.displayName}
            onClick={() => setInfoOpen((prev) => !prev)}
          >
            <Pin
              background="#0F6E66"
              borderColor="#0D4A45"
              glyphColor="#FFFFFF"
            />
          </AdvancedMarker>
        )}

        {resolvedPlace?.location && marker && infoOpen && (
          <InfoWindow
            anchor={marker}
            maxWidth={270}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 flex flex-col gap-1 text-on-surface">
              <p className="text-[12px] font-semibold text-primary">
                {departmentName}
              </p>
              <p className="text-[14px] font-semibold leading-snug text-on-surface">
                {resolvedPlace.displayName}
              </p>
              {resolvedPlace.formattedAddress && (
                <p className="text-[12px] text-on-surface-muted leading-relaxed">
                  {resolvedPlace.formattedAddress}
                </p>
              )}
            </div>
          </InfoWindow>
        )}
      </GoogleMap>

      {/* Subtle status / recenter overlay */}
      {isSearching && (
        <div className="absolute top-3 left-3 bg-surface-card/95 border border-outline rounded-md px-3 py-1.5 text-[12px] font-medium text-on-surface shadow-tile">
          {labels.locating}
        </div>
      )}

      {!isSearching && resolvedPlace && (
        <button
          type="button"
          onClick={handleRecenter}
          className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-surface-card/95 border border-outline rounded-md px-3 py-1.5 text-[12px] font-semibold text-on-surface hover:border-primary hover:text-primary shadow-tile transition-colors duration-150 cursor-pointer"
        >
          <span
            className="material-symbols-outlined text-[16px] text-primary"
            aria-hidden="true"
          >
            my_location
          </span>
          <span>{labels.recenter}</span>
        </button>
      )}

      {!isSearching && lookupError && (
        <div className="absolute bottom-3 left-3 right-3 sm:right-auto bg-surface-card/95 border border-outline rounded-md px-3.5 py-2 text-[12px] text-on-surface-muted shadow-tile flex items-center justify-between gap-3">
          <span>{lookupError}</span>
          <button
            type="button"
            onClick={() => runHospitalLookup(true)}
            className="text-primary font-semibold hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            {labels.retry}
          </button>
        </div>
      )}
    </div>
  );
}

export function HospitalLocationMap({
  language,
  hospitalName,
  departmentName,
}: HospitalLocationMapProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const labels = MAP_LABELS[language];
  const [resolvedPlace, setResolvedPlace] =
    useState<ResolvedHospitalPlace | null>(null);

  const fallbackQuery = encodeURIComponent(HOSPITAL_SEARCH_QUERY);
  const openMapHref =
    resolvedPlace?.googleMapsURI ||
    `https://www.google.com/maps/search/?api=1&query=${fallbackQuery}`;

  const directionsHref = resolvedPlace?.id
    ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
        resolvedPlace.formattedAddress || HOSPITAL_SEARCH_QUERY
      )}&destination_place_id=${encodeURIComponent(resolvedPlace.id)}`
    : `https://www.google.com/maps/dir/?api=1&destination=${fallbackQuery}`;

  return (
    <div className="border-t border-outline flex flex-col">
      {apiKey ? (
        <APIProvider
          apiKey={apiKey}
          language={language}
          region="IN"
          libraries={['places', 'marker']}
        >
          <InnerHospitalMap
            language={language}
            hospitalName={hospitalName}
            departmentName={departmentName}
            resolvedPlace={resolvedPlace}
            onPlaceResolved={setResolvedPlace}
          />
        </APIProvider>
      ) : (
        <div className="h-[260px] w-full bg-surface-warm flex flex-col items-center justify-center p-6 text-center gap-2">
          <span
            className="material-symbols-outlined text-primary text-[30px]"
            aria-hidden="true"
          >
            location_on
          </span>
          <p className="font-title text-[16px] font-semibold text-on-surface">
            {hospitalName}
          </p>
          <p className="text-[14px] text-on-surface-muted max-w-md">
            {labels.unavailableBody}
          </p>
        </div>
      )}

      {/* Direct Google Maps Location & Directions Footer Strip */}
      <div className="bg-surface-warm border-t border-outline px-6 py-5 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-start gap-3 min-w-0">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-surface-card border border-outline text-primary shrink-0 mt-0.5">
            <span
              className="material-symbols-outlined text-[19px]"
              aria-hidden="true"
            >
              location_on
            </span>
          </span>
          <div className="flex flex-col gap-0.5 min-w-0">
            <span className="font-title text-[15px] font-semibold text-on-surface">
              {resolvedPlace?.displayName || hospitalName}
            </span>
            <span className="text-[13px] text-on-surface-muted leading-snug">
              {resolvedPlace?.formattedAddress ||
                `${departmentName} · ${hospitalName}`}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-tap-min px-4 py-2 rounded-md bg-primary text-on-primary text-[13px] font-semibold hover:bg-primary-soft transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy whitespace-nowrap shadow-tile"
          >
            <span
              className="material-symbols-outlined text-[17px]"
              aria-hidden="true"
            >
              directions
            </span>
            <span>{labels.getDirections}</span>
          </a>
          <a
            href={openMapHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-tap-min px-4 py-2 rounded-md bg-surface-card text-on-surface border border-outline text-[13px] font-semibold hover:border-primary hover:text-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary whitespace-nowrap"
          >
            <span
              className="material-symbols-outlined text-[17px]"
              aria-hidden="true"
            >
              open_in_new
            </span>
            <span>{labels.openInGoogleMaps}</span>
          </a>
        </div>
      </div>
    </div>
  );
}

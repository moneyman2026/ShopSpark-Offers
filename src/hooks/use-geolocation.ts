
"use client";

import { useState, useEffect } from 'react';

type GeoData = {
  country_code: string;
  country_name: string;
};

export function useGeolocation() {
  const [region, setRegion] = useState<string>('US');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchGeo() {
      try {
        const response = await fetch('https://ipapi.co/json/');
        const data: GeoData = await response.json();
        if (data.country_code) {
          setRegion(data.country_code);
        }
      } catch (error) {
        console.error('Failed to fetch geolocation:', error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchGeo();
  }, []);

  const getAffiliateLink = (baseUrl: string) => {
    // Logic to switch affiliate tag based on region
    const tags: Record<string, string> = {
      'US': 'shopspark-us-20',
      'UK': 'shopspark-uk-21',
      'CA': 'shopspark-ca-20',
      'BR': 'shopspark-br-20',
    };
    const tag = tags[region] || tags['US'];
    const separator = baseUrl.includes('?') ? '&' : '?';
    return `${baseUrl}${separator}tag=${tag}`;
  };

  return { region, isLoading, getAffiliateLink };
}

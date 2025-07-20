type Trip = {
  id: number;
  title: string;
};

type Preferences = {
  language: string;
  currency: string;
};

export const fetchUserTrips = async (email: string): Promise<Trip[]> => {
  // Use email in mock for demonstration
  console.log(`Fetching trips for: ${email}`);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, title: 'Suzhou Spring Trip' },
        { id: 2, title: 'Shanghai Weekend Plan' },
      ]);
    }, 500);
  });
};

export const saveTrip = async (tripData: Trip): Promise<boolean> => {
  // Placeholder: future backend integration
  console.log('Saving trip:', tripData);
  return Promise.resolve(true);
};

export const fetchUserPreferences = async (email: string): Promise<Preferences> => {
  // Use email in mock for demonstration
  console.log(`Fetching preferences for: ${email}`);
  return Promise.resolve({
    language: 'en',
    currency: 'USD',
  });
};
// The same code builds two apps. VITE_APP=muskel builds "Muskel": only the body
// and the exercise catalog, no login, no plan, no database. Nothing in that build
// can reach anyone's training data.
export const MUSKEL = import.meta.env.VITE_APP === 'muskel';

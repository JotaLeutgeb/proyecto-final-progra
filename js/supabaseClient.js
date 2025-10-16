// js/supabaseClient.js

// Importa la función createClient desde la librería de Supabase
const { createClient } = supabase;

// --- ¡DEBES REEMPLAZAR ESTO! ---
// Copia tu URL y tu clave "anon" desde tu panel de Supabase
// (Configuración del Proyecto > API)
const SUPABASE_URL = 'https://tuumygjuvjqvcjoscxll.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR1dW15Z2p1dmpxdmNqb3NjeGxsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY0MjEyNTMsImV4cCI6MjA3MTk5NzI1M30.fdyPP_iU57rCDa6_3wxJn_hE0kqwqCO7Desk63NdHPA';
// ---------------------------------

// Crea y exporta el cliente de Supabase
// Lo guardamos en 'window' para que sea accesible globalmente en los scripts 
// que se cargan en el HTML, o puedes usar módulos (ESM).
// Por simplicidad en este proyecto, lo hacemos global.
window.supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
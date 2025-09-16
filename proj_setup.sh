npm install @supabase/supabase-js react-router-dom

npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

mkdir -p src/components/{ui,layout,auth,simulation}
mkdir -p src/pages/Dashboard
mkdir -p src/hooks
mkdir -p src/lib/webgl/{shaders,utils}
mkdir -p src/store
mkdir -p src/styles
mkdir -p src/assets/{images,icons}

touch src/components/ui/{Button.jsx,Input.jsx,Modal.jsx,index.js}
touch src/components/layout/{Header.jsx,Sidebar.jsx,DashboardLayout.jsx,index.js}
touch src/components/auth/{LoginForm.jsx,SignupForm.jsx,AuthGuard.jsx,index.js}
touch src/components/simulation/{SimulationCanvas.jsx,ParameterPanel.jsx,SimulationCard.jsx,index.js}

touch src/pages/{LandingPage.jsx,AuthPage.jsx,NotFound.jsx}
touch src/pages/Dashboard/{Overview.jsx,Simulations.jsx,Library.jsx,Settings.jsx}

touch src/hooks/{useAuth.js,useSimulation.js,useRealtime.js,useLocalStorage.js}

touch src/lib/{supabase.js,utils.js,constants.js}
touch src/lib/webgl/{ParticleSystem.js,index.js}

touch src/store/{authStore.js,simulationStore.js,index.js}

touch src/styles/{globals.css,components.css}

touch src/router.jsx

touch .env.local

echo "✅ Project structure created!"
echo "📁 Total directories: $(find src -type d | wc -l)"
echo "📄 Total files: $(find src -type f | wc -l)"

tree src -I node_modules
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { store } from './app/store.js'
import { Provider } from 'react-redux'

// Wrap the App component with Provider to pass the Redux store
createRoot(document.getElementById('root')).render(
    <Provider store={store}>
        <App />
    </Provider>
)
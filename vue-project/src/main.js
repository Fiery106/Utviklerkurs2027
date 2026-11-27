import { createApp } from 'vue'
import App from './App.vue'

// Font Awesome core
import { library } from '@fortawesome/fontawesome-svg-core'

// Import icon packs
import { faHouse, } from '@fortawesome/free-solid-svg-icons'
import {} from '@fortawesome/free-regular-svg-icons'
import {} from '@fortawesome/free-brands-svg-icons'

// FontAwesome component
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

// Import styles
import '@/styles.css'

// Add icons to the library
library.add(
	faHouse,
)

// Register globally
App.component('font-awesome-icon', FontAwesomeIcon)

createApp(App).mount('#app')

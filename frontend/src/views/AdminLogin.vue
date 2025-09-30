<!-- src/views/AdminLogin.vue -->
<template>
  <div class="min-h-screen flex">
    <!-- Section gauche - Formulaire -->
    <div class="flex-1 flex items-center justify-center bg-white p-8">
      <div class="w-full max-w-md">
        <div class="text-center mb-8">
          <h1 class="text-3xl font-bold text-[#3C1518] mb-2">Bienvenue Administrateur !</h1>
          <p class="text-gray-600">Veuillez entrer vos identifiants pour accéder au panneau d'administration</p>
        </div>

        <form @submit.prevent="login" class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-[#3C1518] mb-2">Adresse email administrateur</label>
            <input 
              v-model="email" 
              type="email" 
              placeholder="Entrez votre adresse email administrateur" 
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D58936] focus:border-transparent transition-all duration-200"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-[#3C1518] mb-2">Mot de passe administrateur</label>
            <input 
              v-model="password" 
              type="password" 
              placeholder="Entrez votre mot de passe administrateur" 
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D58936] focus:border-transparent transition-all duration-200"
            />
          </div>

          <button 
            type="submit" 
            class="w-full bg-[#69140E] text-white py-3 px-4 rounded-lg font-semibold hover:bg-[#3C1518] transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            Se connecter en tant qu'administrateur
          </button>
        </form>

        <div class="mt-6 text-center">
          <p class="text-gray-600">
            Vous êtes un hôte ? 
            <router-link to="/host/login" class="text-[#D58936] font-semibold hover:text-[#A44200] transition-colors duration-200">
              Se connecter en tant qu'hôte
            </router-link>
          </p>
        </div>

        <!-- Options de sécurité supplémentaires -->
        <div class="mt-8">
          <div class="relative mb-6">
            <div class="absolute inset-0 flex items-center">
              <div class="w-full border-t border-gray-300"></div>
            </div>
            <div class="relative flex justify-center text-sm">
              <span class="px-2 bg-white text-gray-500">Sécurité renforcée</span>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <button 
              type="button" 
              class="w-full inline-flex justify-center items-center py-2 px-4 border border-[#A44200] rounded-lg shadow-sm bg-white text-sm font-medium text-[#A44200] hover:bg-[#FFF94F] hover:text-[#3C1518] transition-all duration-200"
            >
              <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"/>
              </svg>
              Authentification 2FA
            </button>
            <button 
              type="button" 
              class="w-full inline-flex justify-center items-center py-2 px-4 border border-[#A44200] rounded-lg shadow-sm bg-white text-sm font-medium text-[#A44200] hover:bg-[#FFF94F] hover:text-[#3C1518] transition-all duration-200"
            >
              <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
              </svg>
              Accès sécurisé
            </button>
          </div>
        </div>

        <div class="mt-6 p-4 bg-[#FFF94F] border border-[#D58936] rounded-lg">
          <div class="flex items-start">
            <svg class="w-5 h-5 text-[#A44200] mt-0.5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
            </svg>
            <p class="text-sm text-[#3C1518]">
              <strong>Accès restreint :</strong> Cette interface est réservée aux administrateurs autorisés. Toute connexion non autorisée est strictement interdite.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Section droite - Citation -->
    <div class="flex-1 bg-gradient-to-br from-[#3C1518] to-[#69140E] text-white p-12 flex items-center justify-center">
      <div class="max-w-lg text-center">
        <div class="mb-8">
          <div class="w-20 h-20 bg-[#D58936] rounded-full mx-auto mb-4 flex items-center justify-center">
            <svg class="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clip-rule="evenodd"/>
            </svg>
          </div>
        </div>
        
        <blockquote class="text-2xl font-light leading-relaxed mb-8">
          "En tant qu'administrateur, je dispose d'une vision complète de la plateforme et peux assurer la modération et la sécurité de l'ensemble du système. Le contrôle centralisé est essentiel pour maintenir la qualité de service."
        </blockquote>
        
        <div>
          <p class="font-semibold text-lg">Sarah Johnson</p>
          <p class="text-[#D58936]">Administratrice Système</p>
          <p class="text-gray-300 mt-2">Plateforme d'Hébergement Premium</p>
        </div>

        <!-- Indicateurs de sécurité -->
        <div class="mt-8 grid grid-cols-3 gap-4 text-center">
          <div>
            <div class="text-2xl font-bold text-[#FFF94F]">99.9%</div>
            <div class="text-xs text-gray-300">Disponibilité</div>
          </div>
          <div>
            <div class="text-2xl font-bold text-[#FFF94F]">256-bit</div>
            <div class="text-xs text-gray-300">Chiffrement</div>
          </div>
          <div>
            <div class="text-2xl font-bold text-[#FFF94F]">24/7</div>
            <div class="text-xs text-gray-300">Surveillance</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'AdminLogin',
  data() {
    return {
      email: '',
      password: ''
    }
  },
  methods: {
    login() {
      if (!this.email || !this.password) {
        alert("Veuillez remplir tous les champs")
        return
      }

      axios.post('http://localhost/soutenance/api/loginAdmin.php', {
        email: this.email,
        motDePasse: this.password
      })
      .then(res => {
        if (res.data.success) {
          this.$router.push('/admin/dashboard')
        } else {
          alert("Identifiants administrateur invalides")
        }
      })
      .catch(err => {
        console.error(err)
        alert("Erreur de connexion au serveur")
      })
    }
  }
}
</script>
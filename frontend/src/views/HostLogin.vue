<!-- src/views/HostLogin.vue -->
<!-- src/views/HostLogin.vue -->
<template>
  <div class="min-h-screen flex">
    <!-- Section gauche - Formulaire -->
    <div class="flex-1 flex items-center justify-center bg-white p-8">
      <div class="w-full max-w-md">
        <div class="text-center mb-8">
          <h1 class="text-3xl font-bold text-[#3C1518] mb-2">Bienvenue !</h1>
          <p class="text-gray-600">Veuillez entrer vos détails pour vous connecter</p>
        </div>

        <form @submit.prevent="login" class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-[#3C1518] mb-2">Adresse email</label>
            <input 
              v-model="email" 
              type="email" 
              placeholder="Entrez votre adresse email" 
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D58936] focus:border-transparent transition-all duration-200"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-[#3C1518] mb-2">Mot de passe</label>
            <input 
              v-model="motDePasse" 
              type="password" 
              placeholder="Entrez votre mot de passe" 
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D58936] focus:border-transparent transition-all duration-200"
            />
          </div>

          <button 
            type="submit" 
            class="w-full bg-[#69140E] text-white py-3 px-4 rounded-lg font-semibold hover:bg-[#3C1518] transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            Se connecter
          </button>
        </form>

        <div class="mt-6 text-center">
          <p class="text-gray-600">
            Pas encore de compte ? 
            <router-link to="/host/register" class="text-[#D58936] font-semibold hover:text-[#A44200] transition-colors duration-200">
              S'inscrire
            </router-link>
          </p>
        </div>

        <div class="mt-6 text-center">
          <router-link to="/admin/login" class="text-sm text-[#A44200] hover:text-[#69140E] transition-colors duration-200">
            Se connecter en tant qu'administrateur
          </router-link>
        </div>
      </div>
    </div>

    <!-- Section droite - Citation -->
    <div class="flex-1 bg-gradient-to-br from-[#3C1518] to-[#69140E] text-white p-12 flex items-center justify-center">
      <div class="max-w-lg text-center">
        <div class="mb-8">
          <div class="w-20 h-20 bg-[#D58936] rounded-full mx-auto mb-4 flex items-center justify-center">
            <svg class="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd"/>
            </svg>
          </div>
        </div>
        
        <blockquote class="text-2xl font-light leading-relaxed mb-8">
          "Avec notre plateforme, je peux gérer mon portfolio immobilier et compléter des transactions sécurisées en quelques minutes. C'est la fusion parfaite entre l'immobilier et l'innovation technologique."
        </blockquote>
        
        <div>
          <p class="font-semibold text-lg">Liam Smith</p>
          <p class="text-[#D58936]">Investisseur</p>
          <p class="text-gray-300 mt-2">Global Real Estate Investment Firm</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'HostLogin',
  data() {
    return {
      email: '',
      motDePasse: ''
    }
  },
  methods: {
    login() {
      if (!this.email || !this.motDePasse) {
        alert("Veuillez remplir tous les champs")
        return
      }

      axios.post('http://localhost/soutenance/api/loginHost.php', {
        email: this.email,
        motDePasse: this.motDePasse
      })
      .then(res => {
        if (res.data.success) {
          localStorage.setItem('hostId', res.data.id)
          localStorage.setItem('hostName', res.data.nom)
          this.$router.push('/host/dashboard')
        } else {
          alert("Identifiants invalides")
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
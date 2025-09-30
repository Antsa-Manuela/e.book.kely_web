<!-- src/views/HostRegister.vue -->
<!-- src/views/HostRegister.vue -->
<template>
  <div class="min-h-screen flex">
    <!-- Section gauche - Formulaire -->
    <div class="flex-1 flex items-center justify-center bg-white p-8">
      <div class="w-full max-w-md">
        <div class="text-center mb-8">
          <h1 class="text-3xl font-bold text-[#3C1518] mb-2">Bienvenue !</h1>
          <p class="text-gray-600">Veuillez remplir les détails pour créer votre compte hôte</p>
        </div>

        <form @submit.prevent="submitForm" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-[#3C1518] mb-2">Nom de l'établissement</label>
            <input 
              v-model="nomComplet" 
              placeholder="Entrez le nom de votre établissement" 
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D58936] focus:border-transparent transition-all duration-200"
            />
          </div>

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
            <label class="block text-sm font-medium text-[#3C1518] mb-2">Téléphone</label>
            <input 
              v-model="telephone" 
              placeholder="Entrez votre numéro de téléphone" 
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

          <div>
            <label class="block text-sm font-medium text-[#3C1518] mb-2">Confirmer le mot de passe</label>
            <input 
              v-model="confirmation" 
              type="password" 
              placeholder="Confirmez votre mot de passe" 
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D58936] focus:border-transparent transition-all duration-200"
            />
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-[#3C1518] mb-2">Ville</label>
              <input 
                v-model="ville" 
                placeholder="Ville" 
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D58936] focus:border-transparent transition-all duration-200"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-[#3C1518] mb-2">Quartier</label>
              <input 
                v-model="quartier" 
                placeholder="Quartier" 
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D58936] focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-[#3C1518] mb-2">Type d'hébergement</label>
            <select 
              v-model="type" 
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D58936] focus:border-transparent transition-all duration-200"
            >
              <option disabled value="">-- Sélectionnez le type --</option>
              <option>Hôtel</option>
              <option>GuestHouse</option>
              <option>Bungalow</option>
              <option>Villa</option>
              <option>Maison d'hôtes</option>
              <option>Lodge</option>
            </select>
          </div>

          <div>
            <label class="block text-sm font-medium text-[#3C1518] mb-2">Justificatif</label>
            <input 
              type="file" 
              name="justificatif" 
              @change="handleFileUpload" 
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D58936] focus:border-transparent file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-[#69140E] file:text-white hover:file:bg-[#3C1518] transition-all duration-200"
            />
          </div>

          <button 
            type="submit" 
            class="w-full bg-[#69140E] text-white py-3 px-4 rounded-lg font-semibold hover:bg-[#3C1518] transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            Créer le compte
          </button>
        </form>

        <div class="mt-6 text-center">
          <p class="text-gray-600">
            Déjà inscrit ? 
            <router-link to="/host/login" class="text-[#D58936] font-semibold hover:text-[#A44200] transition-colors duration-200">
              Se connecter
            </router-link>
          </p>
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
  name: 'HostRegister',
  data() {
    return {
      nomComplet: '',
      email: '',
      telephone: '',
      motDePasse: '',
      confirmation: '',
      ville: '',
      quartier: '',
      type: '',
      justificatifFile: null
    }
  },
  methods: {
    handleFileUpload(event) {
      this.justificatifFile = event.target.files[0]
    },
    submitForm() {
      if (!this.nomComplet || !this.email || !this.telephone || !this.motDePasse || !this.ville || !this.quartier || !this.type || !this.justificatifFile) {
        alert("Veuillez remplir tous les champs")
        return
      }

      if (this.motDePasse !== this.confirmation) {
        alert("Les mots de passe ne correspondent pas")
        return
      }

      const formData = new FormData()
      formData.append('nom', this.nomComplet)
      formData.append('email', this.email)
      formData.append('telephone', this.telephone)
      formData.append('motDePasse', this.motDePasse)
      formData.append('ville', this.ville)
      formData.append('quartier', this.quartier)
      formData.append('type', this.type)
      formData.append('justificatif', this.justificatifFile)

      axios.post('http://localhost/soutenance/api/registerHost.php', formData)
        .then(res => {
          if (res.data.success) {
            alert("Compte créé avec succès ! Vous pouvez maintenant vous connecter.")
            this.$router.push('/host/login')
          } else {
            const message = res.data.message || res.data.error || "Erreur inconnue"
            alert("Erreur : " + message)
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
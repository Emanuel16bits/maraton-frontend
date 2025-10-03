<template>
  <header>
    <div class="header-content">
      <h1>🏃‍♂️ Maratón App</h1>
      <p class="subtitle">Gestión de carreras y participantes</p>
      <nav>
        <router-link to="/ciudades" class="nav-button">Gestionar Ciudades</router-link>
        <router-link to="/atletas" class="nav-button">Gestionar Atletas</router-link>
      </nav>
    </div>
  </header>

  <main>
    <router-view />
  </main>
</template>

<style>
body {
  min-height: 100vh;
  background-image: url('/maraton-fondo.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;
}
body::before {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 0;
  pointer-events: none;
}

#app {
  position: relative;
  z-index: 1;
}

nav {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 1.5rem;
}

.nav-button {
  display: inline-block;
  background-color: #42b983;
  color: white;
  padding: 10px 24px;
  border-radius: 6px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  font-size: 1rem;
  border: none;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.nav-button:hover {
  background-color: #3aa876;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.nav-button:active {
  transform: translateY(0);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
</style>

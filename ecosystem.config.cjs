module.exports = {
  apps: [{
    name: 'astro-app',
    script: 'npm',
    args: 'run dev -- --host 0.0.0.0',
    cwd: '/usr/hhl/blog/astroblog/virtual-venus',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    env: {
      NODE_ENV: 'development',
      PORT: 4321
    }
  }]
};

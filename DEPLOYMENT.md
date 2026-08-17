# Deployment Guide for Rathna Fence Management System

## Development Environment

### Prerequisites
- Node.js v14+
- MongoDB v4.4+
- npm or yarn

### Local Development Setup

```bash
# Backend
cd backend
npm install
cp .env.example .env
npm run dev

# Frontend (in another terminal)
cd frontend
npm install
npm start
```

## Production Deployment

### Option 1: Docker Deployment

```bash
docker-compose -f docker-compose.yml up -d
```

### Option 2: Traditional VPS Deployment

#### Server Requirements
- Ubuntu 20.04 LTS or similar
- 2GB+ RAM
- 20GB+ disk space
- Node.js v14+
- MongoDB v4.4+
- Nginx reverse proxy

#### Step 1: Install Dependencies

```bash
sudo apt update
sudo apt install -y nodejs npm mongodb nginx
```

#### Step 2: Clone Repository

```bash
cd /var/www
git clone <your-repo-url> rathna-fence
cd rathna-fence
```

#### Step 3: Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with production values
npm run build
pm2 start src/server.js --name "rathna-backend"
```

#### Step 4: Frontend Setup

```bash
cd frontend
npm install
npm run build
# Copy build to nginx
sudo cp -r build /var/www/rathna-frontend
```

#### Step 5: Configure Nginx

```nginx
upstream backend {
    server localhost:5000;
}

server {
    listen 80;
    server_name yourdomain.com;

    # Frontend
    location / {
        root /var/www/rathna-frontend;
        try_files $uri $uri/ /index.html;
    }

    # API
    location /api {
        proxy_pass http://backend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Reload Nginx:
```bash
sudo nginx -s reload
```

#### Step 6: SSL Certificate (Let's Encrypt)

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

### Option 3: Heroku Deployment

#### Backend

```bash
cd backend
heroku login
heroku create rathna-fence-api
heroku addons:create mongolab
git push heroku main
```

#### Frontend

```bash
cd frontend
npm install -g create-react-app
vercel deploy
```

### Option 4: AWS Deployment

#### EC2 Instance Setup

1. Launch EC2 instance (Ubuntu 20.04)
2. Security Groups: Allow ports 80, 443, 22
3. Create Elastic IP

#### Deployment

```bash
# SSH into instance
ssh -i your-key.pem ubuntu@your-elastic-ip

# Install dependencies
sudo apt update
sudo apt install -y nodejs npm mongodb nginx

# Clone and setup
git clone <repo-url>
cd rathna-fence
# Follow traditional VPS setup above
```

#### Use RDS for MongoDB

Update `.env`:
```
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/rathna-fence
```

#### Use S3 for File Storage

Install AWS SDK and configure in backend code for file uploads.

## Environment Variables

### Backend (.env)

```
# Database
MONGODB_URI=mongodb://localhost:27017/rathna-fence

# JWT
JWT_SECRET=your_production_secret_key_min_32_chars
JWT_EXPIRE=7d

# Server
PORT=5000
NODE_ENV=production
API_URL=https://yourdomain.com

# Frontend
CLIENT_URL=https://yourdomain.com

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password

# Google Maps
GOOGLE_MAPS_API_KEY=your_production_key

# Cloudinary
CLOUDINARY_NAME=your_name
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
```

### Frontend (.env)

```
REACT_APP_API_URL=https://yourdomain.com/api
REACT_APP_GOOGLE_MAPS_API_KEY=your_production_key
REACT_APP_ENV=production
```

## Monitoring & Maintenance

### Log Management

```bash
# View logs
pm2 logs rathna-backend

# Or with journalctl
journalctl -u rathna-fence -f
```

### Database Backup

```bash
# MongoDB backup
mongodump --uri "mongodb://localhost:27017/rathna-fence" --out /backups/

# Restore
mongorestore --uri "mongodb://localhost:27017/rathna-fence" /backups/rathna-fence/
```

### Performance Optimization

1. **Enable Caching**
   - Redis for session caching
   - CDN for static assets

2. **Database Indexing**
   ```javascript
   db.users.createIndex({ email: 1 });
   db.projects.createIndex({ customerId: 1 });
   ```

3. **Image Optimization**
   - Use Cloudinary for image hosting
   - Compress images on upload

4. **API Rate Limiting**
   - Already implemented via express-rate-limit

## Security Checklist

- [ ] Change default MongoDB password
- [ ] Enable SSL/TLS certificate
- [ ] Configure firewall rules
- [ ] Set up regular backups
- [ ] Enable MongoDB authentication
- [ ] Use strong JWT secret
- [ ] Configure CORS properly
- [ ] Set up email verification
- [ ] Enable two-factor authentication (optional)
- [ ] Regular security updates
- [ ] Monitor for suspicious activities
- [ ] Use HTTPS only
- [ ] Hide sensitive data in .env
- [ ] Set up DDoS protection

## Scaling Considerations

### Horizontal Scaling

1. **Multiple Backend Instances**
   - Use Nginx load balancing
   - Share session with Redis

2. **Database Replication**
   - MongoDB replica sets
   - Automatic failover

3. **Static Content CDN**
   - CloudFlare or AWS CloudFront
   - Cache frontend assets

### Vertical Scaling

- Upgrade server RAM/CPU
- Optimize database queries
- Implement database indexing

## Troubleshooting

### Backend Connection Issues

```bash
# Check MongoDB
sudo systemctl status mongod

# Check if port 5000 is in use
lsof -i :5000

# Kill process
kill -9 <PID>
```

### Frontend Build Issues

```bash
# Clear node_modules and cache
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Certificate Issues

```bash
# Renew certificate
sudo certbot renew --dry-run
sudo certbot renew
```

## Performance Benchmarks

Target metrics:
- API Response Time: < 500ms
- Frontend Load Time: < 3s
- Database Query Time: < 100ms
- Uptime: > 99.5%

## Support

For deployment issues, contact: support@rathnafence.com

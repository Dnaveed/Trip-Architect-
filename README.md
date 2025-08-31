# Trip Architect - Travel Package Booking Website

A modern, responsive travel package booking website built with Node.js, Express.js, and vanilla HTML/CSS/JavaScript. Trip Architect provides an all-inclusive travel experience with user authentication, package browsing, shopping cart functionality, and secure payment processing.

## 🌟 Features

### Core Functionality
- **User Authentication**: Secure registration and login system with OTP verification
- **Travel Packages**: Browse and explore various travel destinations and packages
- **Shopping Cart**: Add packages to cart and manage bookings
- **Payment Processing**: Secure payment system with OTP verification
- **Responsive Design**: Mobile-first design that works on all devices
- **Email Notifications**: OTP delivery via email for security

### User Experience
- **Modern UI/UX**: Clean, intuitive interface with Bootstrap styling
- **Featured Destinations**: Showcase of popular travel locations
- **Package Details**: Comprehensive information about travel packages
- **Easy Navigation**: Simple and intuitive user flow

## 🚀 Technology Stack

### Backend
- **Node.js**: JavaScript runtime environment
- **Express.js**: Web application framework
- **Nodemailer**: Email functionality for OTP delivery
- **bcrypt**: Password hashing and security
- **CORS**: Cross-origin resource sharing support

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Custom styling with responsive design
- **JavaScript**: Client-side functionality
- **Bootstrap 5**: Responsive UI framework
- **Font Awesome**: Icon library

### Data Storage
- **JSON Files**: Local data storage for users and packages
- **File System**: Node.js fs module for data persistence

## 📁 Project Structure

```
Wad 2/
├── Wad/                          # Main application directory
│   ├── server.js                # Express server and API endpoints
│   ├── index.html               # Homepage with featured destinations
│   ├── packages.html            # Travel packages listing page
│   ├── cart.html                # Shopping cart functionality
│   ├── payment.html             # Payment processing page
│   ├── register.html            # User registration page
│   ├── registerbs.html          # Bootstrap-styled registration
│   ├── login.html               # User login page
│   ├── loginbs.html             # Bootstrap-styled login
│   ├── co.html                  # Checkout page
│   ├── index.css                # Main stylesheet
│   ├── packages.css             # Packages page styles
│   ├── cart.css                 # Cart page styles
│   ├── images/                  # Image assets
│   └── data/                    # Data storage (users.json)
├── routes/                       # API route definitions
├── controllers/                  # Business logic controllers
├── middleware/                   # Custom middleware functions
├── models/                       # Data models
├── server.js                     # Root server configuration
├── package.json                  # Project dependencies
└── README.md                     # Project documentation
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)
- Gmail account for email functionality

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "Wad 2"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure email settings**
   - Update the Gmail credentials in `Wad/server.js`:
     ```javascript
     const transporter = nodemailer.createTransport({
         service: 'gmail',
         auth: {
             user: 'your-email@gmail.com',
             pass: 'your-app-password'
         }
     });
     ```
   - Note: Use Gmail App Password, not your regular password

4. **Start the application**
   ```bash
   npm start
   ```

5. **Access the application**
   - Open your browser and navigate to `http://localhost:3000`

## 🔧 Available Scripts

- **`npm start`**: Start the production server
- **`npm run dev`**: Start the development server with nodemon (auto-restart on changes)

## 🌐 API Endpoints

### Authentication
- `POST /send-otp` - Send OTP for email verification
- `POST /register` - User registration
- `POST /login` - User authentication

### User Management
- `GET /users` - Get all users (admin only)
- `DELETE /users/:id` - Delete user account

### Payment
- `POST /verify-otp` - Verify OTP for payment
- `POST /process-payment` - Process payment transaction

## 🎨 Key Features in Detail

### 1. User Authentication System
- Secure password hashing with bcrypt
- Email-based OTP verification
- Session management
- User data persistence in JSON format

### 2. Travel Package Management
- Dynamic package listing
- Package categorization
- Pricing information
- Package details and descriptions

### 3. Shopping Cart
- Add/remove packages
- Quantity management
- Price calculations
- Persistent cart data

### 4. Payment Processing
- OTP verification for security
- Email confirmation
- Transaction logging
- Payment status tracking

## 🔒 Security Features

- **Password Hashing**: Bcrypt encryption for user passwords
- **OTP Verification**: Time-based one-time passwords for sensitive operations
- **Input Validation**: Server-side validation for all user inputs
- **CORS Protection**: Cross-origin request security
- **Secure Headers**: Express.js security middleware

## 📱 Responsive Design

The website is built with a mobile-first approach and includes:
- Bootstrap 5 responsive grid system
- Custom CSS media queries
- Touch-friendly interface elements
- Optimized layouts for all screen sizes

## 🚀 Deployment

### Local Development
```bash
npm run dev
```

### Production Deployment
```bash
npm start
```

### Environment Variables
Create a `.env` file for production:
```env
PORT=3000
GMAIL_USER=your-email@gmail.com
GMAIL_PASS=your-app-password
NODE_ENV=production
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Trip Architect Team**
- A modern travel booking solution for wanderlust enthusiasts

## 🙏 Acknowledgments

- Bootstrap for the responsive UI framework
- Font Awesome for the icon library
- Unsplash for the beautiful travel images
- Express.js community for the excellent web framework

## 📞 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation for common solutions

---

**Happy Traveling! ✈️🌍**

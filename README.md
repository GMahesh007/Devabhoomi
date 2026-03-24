# 🕉️ Devabhumi — Sacred Temples of India

[![Node.js](https://img.shields.io/badge/Node.js-LTS-green?style=for-the-badge&logo=node.js)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-v4.18-blue?style=for-the-badge&logo=express)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-success?style=for-the-badge&logo=mongodb)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-orange?style=for-the-badge)](LICENSE)

**Devabhumi** is a premium, modern single-page application (SPA) designed to celebrate and document the rich temple heritage of India. From the majestic Dravidian gopurams of the South to the ancient shrines of the Himalayas, Devabhumi brings the divine stories of India to life with a cutting-edge digital experience.

---

## ✨ Key Features

### 🏛️ Divine Temple Exploration
- **Modern SPA Architecture**: Smooth, responsive, and fast-loading single-page experience.
- **Glassmorphic UI**: Stunning dark-theme design with vibrant gradients and smooth animations.
- **Temple Grid**: Interactive cards with hover-based history previews and detailed modals.

### 🔍 Advanced Temple Search
- **RapidAPI Integration**: Real-time search powered by the *Hindu Temple Info API*, giving users access to thousands of temples across India.
- **Category Filters**: Quick filters for major states like Tamil Nadu, Karnataka, Kerala, and Andhra Pradesh.

### 📜 Sacred Knowledge Quiz
- **Interactive Quiz**: Test your knowledge with 10 challenging questions about Indian temple heritage.
- **Dynamic Scoring**: Real-time progress tracking and score calculation.
- **E-Certification**: Pass with a score of 6 or above to receive a **personalized achievement certificate**.
- **PDF Download**: Instantly download your high-resolution certificate using `jsPDF`.

### 🛠️ Management Features
- **Booking System**: Streamlined pooja and service booking (requires MongoDB).
- **Public Announcements**: Keep track of events and temple news.
- **Contact Integration**: Modern contact form with automated email notification support.

---

## 🚀 Tech Stack

- **Frontend**: EJS (Embedded JavaScript Templates), Vanilla CSS (Custom Design System), JavaScript (ES6+).
- **Styling**: Modern CSS3 (Variables, Flexbox, Grid, Glassmorphism, Animations).
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB Atlas (Optional/Configurable).
- **APIs**: RapidAPI (Hindu Temple Info), Google Maps Embed.
- **Tools**: jsPDF (Certificate Generation), Font Awesome 6.

---

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/amitamrutiya2210/GSFC-Temple-Management.git
   cd GSFC-Temple-Management
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   MONGO_URL=your_mongodb_connection_string (Optional)
   # RapidAPI Key is configured in public/js/devabhumi.js
   ```

4. **Run the Application**
   ```bash
   node index.js
   ```

5. **Access Locally**
   Open your browser and visit: `http://localhost:3000`

---

## 🖌️ Design System

Devabhumi uses a custom CSS architecture (`devabhumi.css`):
- **Primary Color**: `#e67e22` (Sacred Orange)
- **Secondary Color**: `#f1c40f` (Divine Gold)
- **Background**: `#0a0a0f` (Deep Cosmic Dark)
- **Typography**: *Outfit* for modern sans-serif feel and *Playfair Display* for elegant display headings.

---

## 🤝 Contributing

We welcome contributions to preserve and promote India's heritage!
1. Fork the Project.
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`).
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the Branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

## 📩 Contact

**Amit Amrutiya**  
✉️ [Email](mailto:amitamrutiya2210@gmail.com)  
🔗 [LinkedIn](https://www.linkedin.com/in/amit-amrutiya/)

---

<p align="center">
  <b>🙏 Made with devotion for the Sacred Land 🇮🇳</b>
</p>

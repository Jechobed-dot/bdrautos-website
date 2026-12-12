# BDR AUTOS 🚘

### Luxury Cars. Exceptional Experiences.

BDR Autos is a modern, responsive automobile dealership website designed to showcase premium vehicles and provide customers with a seamless vehicle browsing and enquiry experience.

The platform includes a public-facing website and a secure administration dashboard for managing vehicle inventory.

## 🌐 Live Website

[Visit BDR Autos](https://main.d1j59duzvf15k0.amplifyapp.com/)
---

## 📌 Project Overview

BDR Autos provides customers with an online platform to explore available vehicles, search inventory and make enquiries.

The administration dashboard allows authorised personnel to manage vehicle listings, upload vehicle images and update inventory information without editing website code.

## ✨ Features

### Public Website
- Professional, responsive dealership website.
- Premium vehicle collection display.
- Vehicle search and filtering by:
  - Brand
  - Model
  - Year
  - Condition
  - Price range
- Vehicle images and descriptions.
- WhatsApp contact integration.
- Customer enquiry form powered by Formspree.
- Dynamic vehicle inventory retrieved from Supabase.

### Admin Dashboard
- Secure administrator login.
- Authentication using Supabase Auth.
- Add new vehicles.
- Upload vehicle images.
- Manage vehicle information.
- Set vehicle availability.
- Store vehicle records in Supabase.

### Cloud & Backend Integration
- Supabase database for vehicle inventory.
- Supabase Storage for vehicle images.
- Row Level Security (RLS) for database access control.
- AWS Amplify for website hosting and deployment.
- GitHub for source-code management.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Search and dynamic functionality |
| Supabase | Database, authentication and storage |
| AWS Amplify | Website hosting and deployment |
| GitHub | Version control |
| Formspree | Customer enquiry submissions |

## 🏗️ Project Structure

```text
bdr-autos-website/
│
├── index.html
├── style.css
├── script.js
├── bdr-logo.png
│
├── admin.html
├── admin.js
│
├── dashboard.html
├── dashboard.js
│
├── add-vehicle.html
├── add-vehicle.js
│
├── supabase.js
│
└── README.md
```

## 🔄 How the System Works

1. The administrator logs into the admin dashboard.
2. The administrator adds vehicle details and uploads an image.
3. Vehicle information is saved in the Supabase database.
4. Vehicle images are stored in Supabase Storage.
5. The public website retrieves available vehicles from Supabase.
6. Customers can browse and search the updated vehicle collection.

## 🔐 Security

- Supabase Authentication protects administrator access.
- Database Row Level Security restricts vehicle management operations.
- Public visitors can view available inventory.
- Only authorised administrators should be permitted to add, update or delete vehicle records.
- Supabase secret and service-role keys must never be exposed in frontend code.

## ☁️ Deployment

The website is hosted using **AWS Amplify** and connected to the GitHub repository.

Deployment workflow:

```text
Local Development
       |
       v
     GitHub
       |
       v
  AWS Amplify
       |
       v
 Live BDR Autos Website
```

Updates pushed to the connected deployment branch can trigger automatic deployments through AWS Amplify.

## 🚀 Local Setup

1. Clone the repository:

```bash
git clone https://github.com/Jechobed-dot/bdr-autos-website.git
```

2. Open the project folder in Visual Studio Code.

3. Configure your Supabase project URL and publishable key in `supabase.js`.

4. Open `index.html` using a local development server.

5. Access the administrator login through `admin.html`.

## 🎯 Project Objectives

- Establish a professional online presence for BDR Autos.
- Provide customers with an easy vehicle discovery experience.
- Simplify inventory management.
- Automate the connection between the administration dashboard and public website.
- Demonstrate practical cloud hosting, database integration and access-control implementation.

## 👩‍💻 Developer

**Developed by:** Jocy

**Project:** BDR Autos

**GitHub:** [Jechobed-dot](https://github.com/Jechobed-dot)

---

*BDR Autos — Luxury. Quality. Excellence.*

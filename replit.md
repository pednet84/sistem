# Overview

BG Remover Pro is a Flask-based web application that uses AI technology to automatically remove backgrounds from uploaded images. The application provides user authentication, image processing capabilities using the rembg library, and a modern, responsive web interface with Portuguese localization. Users can register accounts, upload images, and download processed results with transparent backgrounds.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Template Engine**: Flask's Jinja2 templating system
- **UI Framework**: TailwindCSS for responsive styling with custom CSS animations
- **Interactive Elements**: Alpine.js for client-side interactions
- **Design System**: Glass morphism design with gradient backgrounds, neon text effects, and floating animations
- **File Upload**: Drag-and-drop interface with preview functionality

## Backend Architecture
- **Framework**: Flask (Python) with modular structure
- **Database ORM**: SQLAlchemy with Flask-SQLAlchemy integration
- **Authentication**: Session-based authentication with bcrypt password hashing
- **File Handling**: Werkzeug for secure file uploads with size and type restrictions
- **Image Processing**: rembg library for AI-powered background removal
- **Application Structure**: 
  - `run.py` - Application entry point
  - `server/server.py` - Main Flask application and routes
  - `models/database.py` - Database models and configuration
  - `templates/` - HTML templates
  - `static/` - Static assets

## Data Storage
- **Database**: SQLAlchemy-based with configurable database URI (supports multiple database backends)
- **File Storage**: Local filesystem with separate directories for uploads and processed images
- **User Data Model**: Users table with authentication fields and timestamps
- **Image Tracking**: ProcessedImage model linking users to their processed files

## Security Features
- **Password Security**: bcrypt hashing with salt generation
- **Session Management**: Flask sessions with configurable secret key
- **File Upload Security**: 
  - Filename sanitization using Werkzeug's secure_filename
  - File type validation (png, jpg, jpeg, gif, bmp, webp)
  - File size limits (16MB maximum)
- **Environment Configuration**: Secret keys and database URLs from environment variables

# External Dependencies

## Core Libraries
- **Flask**: Web framework and routing
- **SQLAlchemy/Flask-SQLAlchemy**: Database ORM and Flask integration
- **rembg**: AI-powered background removal library
- **bcrypt**: Password hashing and verification
- **Werkzeug**: WSGI utilities and secure file handling

## Frontend Libraries
- **TailwindCSS**: CSS framework via CDN
- **Alpine.js**: Lightweight JavaScript framework via CDN
- **Google Fonts**: Inter font family for typography

## File Processing
- **PIL/Pillow**: Image processing (implicit dependency of rembg)
- **UUID**: Unique filename generation for processed images

## Configuration
- **Environment Variables**: 
  - `SESSION_SECRET` - Flask session encryption key
  - `DATABASE_URL` - Database connection string
- **File System**: Local directories for upload and processed image storage
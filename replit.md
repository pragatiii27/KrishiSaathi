# AI-Powered Crop Recommendation Platform

## Overview

This is a full-stack web application that provides AI-powered crop recommendations for climate-resilient agriculture. The platform helps farmers make informed decisions about crop selection based on soil data, weather conditions, and machine learning insights. It features a modern React frontend with a comprehensive UI component library, an Express.js backend with AI integration, and supports multiple languages (English, Hindi, Marathi) for accessibility to farmers in different regions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Components**: Comprehensive design system based on shadcn/ui with Radix UI primitives
- **Styling**: Tailwind CSS with custom green-focused color palette for agricultural theme
- **State Management**: React Query (TanStack Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Internationalization**: Custom i18n system supporting English, Hindi, and Marathi languages

### Backend Architecture
- **Server**: Express.js with TypeScript running on Node.js
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Storage**: Configurable storage layer with in-memory implementation for development
- **API Design**: RESTful endpoints for crop recommendations, weather data, and chat functionality
- **Development**: Hot module replacement and development middleware integration

### Data Layer
- **Database Schema**: 
  - Users table for authentication
  - Farm data table storing soil metrics and location data
  - Crop recommendations table with AI-generated suggestions
  - Chat sessions table for conversational AI interactions
- **ORM**: Drizzle ORM with PostgreSQL dialect providing type-safe database queries
- **Validation**: Zod schemas for runtime type checking and API input validation

### AI Integration
- **ML Services**: Custom crop suitability scoring algorithms based on soil parameters
- **OpenAI Integration**: GPT-4 for generating natural language crop recommendations and chat responses
- **Weather API**: Integration with OpenWeatherMap for real-time weather data
- **Multi-language Support**: AI responses generated in English, Hindi, and Marathi

### Authentication & Security
- **Session Management**: Express sessions with PostgreSQL session store
- **Input Validation**: Comprehensive validation using Zod schemas
- **Error Handling**: Centralized error handling with proper HTTP status codes

## External Dependencies

### Core Backend Services
- **Database**: PostgreSQL with Neon serverless database connection
- **AI Services**: OpenAI API for crop recommendations and conversational AI
- **Weather Data**: OpenWeatherMap API for current weather and forecasts

### UI Component Library
- **Design System**: Radix UI primitives for accessible components
- **Icons**: Lucide React for consistent iconography
- **Styling**: Tailwind CSS with PostCSS for utility-first styling

### Development Tools
- **Build System**: Vite for fast development and optimized production builds
- **Type Checking**: TypeScript with strict configuration
- **Code Quality**: ESBuild for server-side bundling
- **Development Experience**: Replit-specific plugins for enhanced development workflow

### Third-party Libraries
- **Date Handling**: date-fns for date manipulation
- **Carousel Components**: Embla Carousel for interactive UI elements
- **Class Management**: clsx and class-variance-authority for conditional styling
- **Command Interface**: cmdk for command palette functionality
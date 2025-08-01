import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "wouter";
import { useLanguage } from "@/hooks/use-language";
import { t } from "@/lib/i18n";
import { ArrowLeft, Mail, Phone, MapPin, Clock } from "lucide-react";

export default function Contact() {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-grey-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/">
              <Button variant="ghost" className="flex items-center space-x-2">
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Home</span>
              </Button>
            </Link>
            <h1 className="text-xl font-bold text-grey-800">Contact Support</h1>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-grey-900 mb-6">Contact Support</h1>
          <p className="text-xl text-grey-700 max-w-3xl mx-auto">
            Get help with CropAI or share your feedback with our team
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card>
            <CardHeader>
              <CardTitle>Send us a message</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-grey-700 mb-2">Name</label>
                  <Input placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-grey-700 mb-2">Phone</label>
                  <Input placeholder="Your phone number" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-grey-700 mb-2">Email</label>
                <Input placeholder="your.email@example.com" type="email" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-grey-700 mb-2">Subject</label>
                <Input placeholder="How can we help you?" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-grey-700 mb-2">Message</label>
                <Textarea 
                  placeholder="Please describe your question or feedback in detail..."
                  rows={6}
                />
              </div>
              
              <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                Send Message
              </Button>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Get in Touch</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Mail className="h-6 w-6 text-green-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-grey-900">Email Support</h3>
                    <p className="text-grey-600">support@cropai.com</p>
                    <p className="text-sm text-grey-500">We respond within 24 hours</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-green-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-grey-900">Phone Support</h3>
                    <p className="text-grey-600">+91 1800-CROP-AI</p>
                    <p className="text-sm text-grey-500">Available in English, Hindi, Marathi</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-green-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-grey-900">Office Address</h3>
                    <p className="text-grey-600">
                      Agricultural Technology Center<br />
                      Mumbai, Maharashtra, India
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <Clock className="h-6 w-6 text-green-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-grey-900">Support Hours</h3>
                    <p className="text-grey-600">
                      Monday - Saturday: 8:00 AM - 8:00 PM<br />
                      Sunday: 10:00 AM - 6:00 PM
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* FAQ */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Help</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-grey-900">How accurate are the recommendations?</h4>
                    <p className="text-sm text-grey-600">Our AI achieves 95% accuracy based on local conditions and historical data.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-grey-900">Is the service free?</h4>
                    <p className="text-sm text-grey-600">Basic recommendations are free. Premium features available with subscription.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-grey-900">Which languages are supported?</h4>
                    <p className="text-sm text-grey-600">Currently English, Hindi, and Marathi with more languages coming soon.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
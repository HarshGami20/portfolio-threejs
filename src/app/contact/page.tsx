"use client"

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { FadeIn } from '@/components/motion/fade-in'
import { 
  Mail, 
  MapPin, 
  Phone, 
  Clock, 
  Github, 
  Linkedin, 
  Twitter,
  MessageSquare,
  Send
} from 'lucide-react'
import { ContactForm } from '@/components/forms/contact-form'

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-background via-muted/20 to-background">
        <div className="max-w-6xl mx-auto text-center">
          <FadeIn direction="up">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Let's <span className="gradient-text">Connect</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Ready to start your next project? I'd love to hear about your ideas and 
              discuss how we can work together to bring them to life.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <FadeIn direction="right">
                <ContactForm />
              </FadeIn>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <FadeIn direction="left">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl">Get In Touch</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Email */}
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-brand-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 text-brand-500" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Email</h3>
                        <p className="text-muted-foreground">hello@yourportfolio.com</p>
                        <p className="text-sm text-muted-foreground">I typically respond within 24 hours</p>
                      </div>
                    </div>

                    {/* Location */}
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-purple-500" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Location</h3>
                        <p className="text-muted-foreground">San Francisco, CA</p>
                        <p className="text-sm text-muted-foreground">Available for remote work worldwide</p>
                      </div>
                    </div>

                    {/* Availability */}
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Clock className="w-5 h-5 text-green-500" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Availability</h3>
                        <p className="text-muted-foreground">Open to new opportunities</p>
                        <p className="text-sm text-muted-foreground">Flexible scheduling for calls</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </FadeIn>

              {/* Social Links */}
              <FadeIn direction="left" delay={0.2}>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-xl">Follow Me</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex space-x-3">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Github className="w-4 h-4 mr-2" />
                        GitHub
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Linkedin className="w-4 h-4 mr-2" />
                        LinkedIn
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Twitter className="w-4 h-4 mr-2" />
                        Twitter
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </FadeIn>

              {/* Quick Response */}
              <FadeIn direction="left" delay={0.4}>
                <Card className="bg-gradient-to-br from-brand-500/10 to-purple-500/10 border-brand-500/20">
                  <CardContent className="pt-6">
                    <div className="text-center">
                      <MessageSquare className="w-12 h-12 text-brand-500 mx-auto mb-3" />
                      <h3 className="font-semibold mb-2">Quick Response</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Need a quick answer? I'm usually available for urgent inquiries.
                      </p>
                      <Button variant="outline" size="sm" className="w-full">
                        <Send className="w-4 h-4 mr-2" />
                        Send Quick Message
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <FadeIn direction="up" className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Common questions about working together
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                question: "What's your typical project timeline?",
                answer: "Most projects take 4-12 weeks depending on complexity. I'll provide a detailed timeline during our initial discussion."
              },
              {
                question: "Do you work with international clients?",
                answer: "Absolutely! I work with clients worldwide and am flexible with time zones for meetings and communication."
              },
              {
                question: "What's your development process?",
                answer: "I follow an agile approach: discovery, planning, development, testing, and deployment with regular client check-ins."
              },
              {
                question: "Do you provide ongoing support?",
                answer: "Yes, I offer maintenance packages and can provide ongoing support for projects after launch."
              },
              {
                question: "What technologies do you specialize in?",
                answer: "I focus on modern web technologies: Next.js, React, Three.js, TypeScript, and scalable backend solutions."
              },
              {
                question: "How do you handle project communication?",
                answer: "I use tools like Slack, email, and video calls to keep you updated throughout the development process."
              }
            ].map((faq, index) => (
              <FadeIn key={index} direction="up" delay={index * 0.1}>
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="text-lg">{faq.question}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </CardContent>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn direction="up">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's discuss your ideas and see how we can work together to create something amazing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="px-8 py-3 text-lg bg-gradient-to-r from-brand-500 to-purple-500 hover:from-brand-600 hover:to-purple-600"
                onClick={() => document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Start a Conversation
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-3 text-lg"
                onClick={() => window.location.href = '/work'}
              >
                View My Work
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}

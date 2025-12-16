
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Phone, Mail, Send, Github, Linkedin, MapPin } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters.").max(50),
  email: z.string().email("Invalid email address."),
  message: z.string().min(10, "Message must be at least 10 characters.").max(500),
});

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);

    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. I'll get back to you as soon as possible.",
    });
    form.reset();
  }

  return (
    <section id="contact" className="py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary transition-colors hover:text-primary">
            Get In Touch
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-4">
            I'm currently seeking new opportunities and would love to hear from you. Whether you have a question or just want to connect, feel free to reach out.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-10 max-w-5xl mx-auto">
            <div className="md:col-span-2">
                <h3 className="font-headline text-2xl font-semibold mb-6">Contact Info</h3>
                <div className="border border-border/50 rounded-lg p-6 bg-background">
                  <div className="space-y-6">
                      <a href="mailto:deebadharshinie31@gmail.com" className="flex items-center gap-4 group">
                          <div className="p-3 bg-secondary rounded-md border border-border group-hover:border-primary group-hover:text-primary transition-colors">
                              <Mail className="h-5 w-5"/>
                          </div>
                          <div>
                              <p className="text-muted-foreground text-sm">Email</p>
                              <p className="font-medium group-hover:text-primary transition-colors">deebadharshinie31@gmail.com</p>
                          </div>
                      </a>
                      <div className="flex items-center gap-4">
                          <div className="p-3 bg-secondary rounded-md border border-border">
                              <Phone className="h-5 w-5"/>
                          </div>
                          <div>
                              <p className="text-muted-foreground text-sm">Phone</p>
                              <p className="font-medium">+91 8608697626</p>
                          </div>
                      </div>
                      <div className="flex items-center gap-4">
                          <div className="p-3 bg-secondary rounded-md border border-border">
                              <MapPin className="h-5 w-5"/>
                          </div>
                          <div>
                              <p className="text-muted-foreground text-sm">Location</p>
                              <p className="font-medium">Theni</p>
                          </div>
                      </div>
                  </div>
                  <div className="mt-8 pt-6 border-t border-border flex flex-col items-center">
                     <h4 className="font-semibold mb-4">Find me on</h4>
                     <div className="flex items-center gap-4">
                        <a href="https://www.linkedin.com/in/deeba-dharshinie-8971132a4" target="_blank" rel="noopener noreferrer" className="p-3 bg-secondary rounded-md border border-border hover:border-primary hover:text-primary transition-colors">
                            <Linkedin className="h-5 w-5" />
                            <span className="sr-only">LinkedIn</span>
                        </a>
                        <a href="https://github.com/deebadharshinie" target="_blank" rel="noopener noreferrer" className="p-3 bg-secondary rounded-md border border-border hover:border-primary hover:text-primary transition-colors">
                            <Github className="h-5 w-5" />
                            <span className="sr-only">GitHub</span>
                        </a>
                    </div>
                </div>
                </div>
            </div>
            <div className="md:col-span-3">
                 <Card className="p-6 sm:p-8 border-border/50 bg-background">
                    <CardContent className="p-0">
                         <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Your Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Enter your name" {...field} className="bg-secondary focus-visible:ring-primary"/>
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                                <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Your Email</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Enter your email address" {...field} className="bg-secondary focus-visible:ring-primary"/>
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                                <FormField
                                control={form.control}
                                name="message"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Message</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="How can I help you?" {...field} rows={5} className="bg-secondary focus-visible:ring-primary"/>
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                                <Button type="submit" className="w-full" disabled={isSubmitting}>
                                {isSubmitting ? "Sending..." : "Send Message"}
                                {!isSubmitting && <Send className="ml-2 h-4 w-4" />}
                                </Button>
                            </form>
                        </Form>
                    </CardContent>
                 </Card>
            </div>
        </div>
      </div>
    </section>
  );
}

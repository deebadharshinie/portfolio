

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
import { useFirestore } from "@/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";
import { firebaseConfig } from "@/firebase/config";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters.").max(50),
  email: z.string().email("Invalid email address."),
  message: z.string().min(10, "Message must be at least 10 characters.").max(500),
});

const isFirebaseConfigured = () => {
    return firebaseConfig && firebaseConfig.apiKey && firebaseConfig.projectId;
}

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const firestore = useFirestore();
  const firebaseReady = isFirebaseConfigured() && !!firestore;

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
    if (!firebaseReady || !firestore) {
        toast({
            variant: "destructive",
            title: "Contact form not configured",
            description: "The contact form is not yet connected to a database. Please add Firebase credentials.",
        });
        setIsSubmitting(false);
        return;
    }

    try {
        const contactsCollection = collection(firestore, 'contacts');
        const messageData = {
            ...values,
            sentAt: serverTimestamp(),
        };
        
        addDoc(contactsCollection, messageData)
          .catch(async (serverError) => {
            if (serverError.code === 'permission-denied') {
                const permissionError = new FirestorePermissionError({
                    path: `contacts`,
                    operation: 'create',
                    requestResourceData: { ...values, sentAt: new Date() }
                });
                errorEmitter.emit('permission-error', permissionError);
            } else {
                console.error("Unexpected error during form submission:", serverError);
                toast({
                    variant: "destructive",
                    title: "An unexpected error occurred.",
                    description: "Please try again later.",
                });
            }
        });
        
        toast({
            title: "Message Sent!",
            description: "Thank you for reaching out. I'll get back to you as soon as possible.",
        });
        form.reset();

    } catch (error) {
        // This outer catch is for synchronous errors in the onSubmit function itself,
        // though most errors will be caught by the .catch() on addDoc.
        console.error("Error setting up form submission:", error);
        toast({
            variant: "destructive",
            title: "An unexpected error occurred.",
            description: "Please try again later.",
        });
    } finally {
        setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
            Get In Touch
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-4">
            I'm currently seeking new opportunities and would love to hear from you. Whether you have a question or just want to connect, feel free to reach out.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-10 max-w-5xl mx-auto">
            <div className="md:col-span-2">
                <div className="border border-border/50 rounded-lg p-6 bg-background h-full flex flex-col">
                  <h3 className="font-headline text-2xl font-semibold mb-6">Contact Info</h3>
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
                      <a href="https://wa.me/918608697626" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                          <div className="p-3 bg-secondary rounded-md border border-border group-hover:border-primary group-hover:text-primary transition-colors">
                              <WhatsAppIcon className="h-5 w-5"/>
                          </div>
                          <div>
                              <p className="text-muted-foreground text-sm">WhatsApp</p>
                              <p className="font-medium group-hover:text-primary transition-colors">+91 8608697626</p>
                          </div>
                      </a>
                      <a href="https://www.google.com/maps/search/45,Adaikalam+Compound,Church+Street,Royappanpatti,Theni-625526+map+location/@9.7756996,77.3174767,14z/data=!3m1!4b1?entry=ttu" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                          <div className="p-3 bg-secondary rounded-md border border-border group-hover:border-primary group-hover:text-primary transition-colors">
                              <MapPin className="h-5 w-5"/>
                          </div>
                          <div>
                              <p className="text-muted-foreground text-sm">Location</p>
                              <p className="font-medium group-hover:text-primary transition-colors">Theni</p>
                          </div>
                      </a>
                  </div>
                  <div className="mt-8 pt-6 border-t border-border flex flex-col items-center flex-grow justify-center">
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
                        <a href="https://wa.me/918608697626" target="_blank" rel="noopener noreferrer" className="p-3 bg-secondary rounded-md border border-border hover:border-primary hover:text-primary transition-colors">
                            <WhatsAppIcon className="h-5 w-5" />
                            <span className="sr-only">WhatsApp</span>
                        </a>
                        <a href="mailto:deebadharshinie31@gmail.com" className="p-3 bg-secondary rounded-md border border-border hover:border-primary hover:text-primary transition-colors">
                            <Mail className="h-5 w-5" />
                            <span className="sr-only">Email</span>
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
                                <Button type="submit" className="w-full" disabled={isSubmitting || !firebaseReady}>
                                {isSubmitting ? "Sending..." : "Send Message"}
                                {!isSubmitting && <Send className="ml-2 h-4 w-4" />}
                                </Button>
                                {!firebaseReady && <p className="text-xs text-center text-muted-foreground mt-2">Contact form is not fully configured.</p>}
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

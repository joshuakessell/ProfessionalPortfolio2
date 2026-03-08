import { useRef, useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Info,
  Send,
} from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { sendContactForm } from "@/lib/hooks";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { PrivacyPolicyModal } from "@/components/ui/privacy-policy-modal";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Name must be at least 2 characters." })
    .max(100, { message: "Name must be under 100 characters." })
    .regex(/^[a-zA-Z\s'-]+$/, {
      message: "Name can only contain letters, spaces, apostrophes, and hyphens.",
    }),
  email: z
    .string()
    .email({ message: "Please enter a valid email address." })
    .max(254, { message: "Email must be under 254 characters." }),
  subject: z
    .string()
    .min(5, { message: "Subject must be at least 5 characters." })
    .max(200, { message: "Subject must be under 200 characters." }),
  message: z
    .string()
    .min(10, { message: "Message must be at least 10 characters." })
    .max(5000, { message: "Message must be under 5000 characters." }),
  privacy: z.boolean().refine((value) => value === true, {
    message: "You must agree to the privacy policy.",
  }),
});

/* ─────────────── Contact Info Items ─────────────── */

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@joshuakessell.com",
    href: "mailto:hello@joshuakessell.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (469) 278-5289",
    href: "tel:+14692785289",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Dallas, Texas",
  },
];

const socialLinks = [
  { icon: Github, href: "https://github.com/joshuakessell", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com/in/joshuakessell", label: "LinkedIn" },
];

/* ─────────────── Contact Section ─────────────── */

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);
  const { toast } = useToast();
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      privacy: false,
    },
    mode: "onChange",
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (isSubmitting) return;

    try {
      setIsSubmitting(true);
      await sendContactForm({
        name: values.name,
        email: values.email,
        subject: values.subject,
        message: values.message,
      });

      toast({
        title: "Message sent!",
        description: "Thank you for your message. I'll get back to you soon.",
      });

      form.reset();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error occurred";
      console.error("Contact form submission error:", errorMessage);

      toast({
        title: "Something went wrong.",
        description: "Your message couldn't be sent. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div ref={sectionRef}>
      <div className="w-full">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
            {/* Left side — Info */}
            <motion.div
              className="w-full lg:w-5/12"
              initial={{ opacity: 0, x: -24 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="h-1 w-8 rounded-full bg-gradient-to-r from-blue-500 to-violet-500" />
                <span className="text-sm font-medium text-muted-foreground">
                  Get in Touch
                </span>
              </div>

              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                Let's work together on your next project
              </h2>

              <p className="text-muted-foreground mb-8 max-w-lg leading-relaxed">
                I'm currently available for freelance work or full-time opportunities.
                If you're interested in working together, have a question, or just want
                to say hi, feel free to reach out!
              </p>

              {/* Contact info */}
              <div className="space-y-5 mb-8">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/10 to-violet-500/10 flex items-center justify-center shrink-0">
                      <item.icon className="h-4.5 w-4.5 text-blue-500 dark:text-blue-400" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground uppercase tracking-wider font-medium">
                        {item.label}
                      </div>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-sm font-medium hover:text-gradient transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <div className="text-sm font-medium">{item.value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social links */}
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200",
                      "bg-accent/50 hover:bg-accent text-muted-foreground hover:text-foreground",
                      "hover:scale-105 hover:shadow-sm"
                    )}
                    aria-label={social.label}
                  >
                    <social.icon className="h-4.5 w-4.5" />
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Right side — Form */}
            <motion.div
              className="w-full lg:w-7/12"
              initial={{ opacity: 0, x: 24 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <div className="glass-card rounded-2xl p-6 md:p-8 gradient-border">
                <h3 className="text-xl font-semibold mb-6">Send a Message</h3>

                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                    <div className="grid md:grid-cols-2 gap-5">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-sm">Name</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Your name"
                                {...field}
                                className="bg-background/50 focus-glow transition-shadow"
                              />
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
                            <FormLabel className="text-sm">Email</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Your email"
                                type="email"
                                {...field}
                                className="bg-background/50 focus-glow transition-shadow"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="subject"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm">Subject</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="How can I help you?"
                              {...field}
                              className="bg-background/50 focus-glow transition-shadow"
                            />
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
                          <FormLabel className="text-sm">Message</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Your message..."
                              rows={5}
                              className="resize-none bg-background/50 focus-glow transition-shadow"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="privacy"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel className="text-sm">
                              I agree to the{" "}
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.preventDefault();
                                  setPrivacyModalOpen(true);
                                }}
                                className="text-blue-500 hover:text-blue-400 underline underline-offset-2"
                              >
                                privacy policy
                              </button>
                            </FormLabel>
                            <FormMessage />
                          </div>
                        </FormItem>
                      )}
                    />

                    <div className="flex items-center justify-between pt-1">
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white shadow-md hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300"
                      >
                        {isSubmitting ? (
                          "Sending..."
                        ) : (
                          <>
                            <Send className="h-4 w-4 mr-2" />
                            Send Message
                          </>
                        )}
                      </Button>

                      <div className="hidden sm:flex items-center text-xs text-muted-foreground gap-1">
                        <Info className="h-3.5 w-3.5 text-blue-500" />
                        <span>Response within 24hrs</span>
                      </div>
                    </div>
                  </form>
                </Form>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <PrivacyPolicyModal
        open={privacyModalOpen}
        onOpenChange={setPrivacyModalOpen}
      />
    </div>
  );
}

export default ContactSection;
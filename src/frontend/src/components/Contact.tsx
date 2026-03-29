import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Instagram, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import { SiWhatsapp } from "react-icons/si";
import { toast } from "sonner";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

export default function Contact() {
  const ref = useScrollAnimation<HTMLElement>();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setForm({ name: "", email: "", message: "" });
      toast.success("Message sent! I'll get back to you shortly.");
    }, 1200);
  }

  return (
    <section id="contact" ref={ref} className="section-reveal py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs tracking-widest uppercase gradient-text font-semibold mb-2">
            Get In Touch
          </p>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-muted-foreground mt-3 max-w-md mx-auto">
            Open to new opportunities, partnerships, and conversations. Drop me
            a message below.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 glass rounded-2xl p-8 flex flex-col gap-5"
            data-ocid="contact.modal"
          >
            <div className="flex flex-col gap-2">
              <Label htmlFor="name" className="text-sm text-muted-foreground">
                Full Name
              </Label>
              <Input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Alexander Reed"
                className="bg-white/5 border-white/10 focus:border-primary text-foreground placeholder:text-muted-foreground"
                data-ocid="contact.input"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="email" className="text-sm text-muted-foreground">
                Email Address
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="alex@email.com"
                className="bg-white/5 border-white/10 focus:border-primary text-foreground placeholder:text-muted-foreground"
                data-ocid="contact.input"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label
                htmlFor="message"
                className="text-sm text-muted-foreground"
              >
                Message
              </Label>
              <Textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project or opportunity..."
                rows={5}
                className="bg-white/5 border-white/10 focus:border-primary text-foreground placeholder:text-muted-foreground resize-none"
                data-ocid="contact.textarea"
              />
            </div>
            <Button
              type="submit"
              disabled={sending}
              className="gradient-bg text-white font-semibold rounded-full py-3 shadow-glow hover:shadow-glow-lg transition-all duration-300 flex items-center gap-2 w-fit px-8"
              data-ocid="contact.submit_button"
            >
              {sending ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={15} />
                  Send Message
                </>
              )}
            </Button>
          </form>

          {/* Contact info */}
          <div className="lg:col-span-2 glass rounded-2xl p-8 flex flex-col gap-8">
            <div>
              <h3 className="font-display font-bold text-xl text-foreground mb-1">
                Contact Details
              </h3>
              <p className="text-sm text-muted-foreground">
                Reach out through any of these channels.
              </p>
            </div>

            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center shadow-glow-blue shrink-0">
                  <Mail size={16} className="text-white" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Email</div>
                  <div className="text-sm text-foreground font-medium">
                    alex.reed@executive.com
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center shadow-glow shrink-0">
                  <Phone size={16} className="text-white" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Phone</div>
                  <div className="text-sm text-foreground font-medium">
                    +1 (555) 234-5678
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center shadow-glow shrink-0">
                  <MapPin size={16} className="text-white" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Location</div>
                  <div className="text-sm text-foreground font-medium">
                    San Francisco, CA
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/8">
              <p className="text-xs text-muted-foreground mb-4">Follow Me</p>
              <div className="flex gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-foreground hover:shadow-glow transition-all duration-300"
                  aria-label="Instagram"
                  data-ocid="contact.link"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="https://wa.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-foreground hover:shadow-glow transition-all duration-300"
                  aria-label="WhatsApp"
                  data-ocid="contact.link"
                >
                  <SiWhatsapp size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

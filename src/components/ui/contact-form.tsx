
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface ContactFormProps {
  title?: string;
  description?: string;
  phone?: string;
  email?: string;
  web?: { label: string; url: string };
}

 const ContactForm = ({
  title = "Get In Touch",
  description = "We'd love to hear from you. Whether you have a question about our projects, services, or anything else, our team is ready to answer all your questions.",
  phone = "+91 98765 43210",
  email = "info@dsquareconstructions.com",
  web = { label: "dsquareconstructions.com", url: "https://dsquareconstructions.com" },
}: ContactFormProps) => {
  return (
    <section className="py-32 bg-gradient-to-b from-transparent via-black/50 to-black">
      <div className="container px-4 md:px-6">
        <div className="mx-auto flex max-w-screen-xl flex-col justify-between gap-10 lg:flex-row lg:gap-20">
          <div className="mx-auto flex max-w-sm flex-col justify-between gap-10">
            <div className="text-center lg:text-left">
              <h2 className="mb-4 text-5xl font-semibold text-white lg:mb-2 lg:text-6xl">
                {title}
              </h2>
              <p className="text-gray-300 text-lg">{description}</p>
            </div>
            <div className="mx-auto w-fit lg:mx-0">
              <h3 className="mb-6 text-center text-2xl font-semibold text-white lg:text-left">
                Contact Details
              </h3>
              <ul className="ml-4 list-disc space-y-3 text-gray-300">
                <li>
                  <span className="font-bold text-white">Phone: </span>
                  <a href={`tel:${phone}`} className="hover:text-purple-400 transition-colors">
                    {phone}
                  </a>
                </li>
                <li>
                  <span className="font-bold text-white">Email: </span>
                  <a href={`mailto:${email}`} className="underline hover:text-purple-400 transition-colors">
                    {email}
                  </a>
                </li>
                <li>
                  <span className="font-bold text-white">Web: </span>
                  <a href={web.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-purple-400 transition-colors">
                    {web.label}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="relative z-10 mx-auto flex max-w-screen-md flex-col gap-6 rounded-lg border border-zinc-500/20 bg-black/40 backdrop-blur-sm p-8 md:p-10 shadow-2xl">
            <div className="flex gap-4">
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="firstname" className="text-white">First Name</Label>
                <Input type="text" id="firstname" placeholder="First Name" className="bg-black/50 border-zinc-500/30 text-white placeholder:text-gray-500" />
              </div>
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="lastname" className="text-white">Last Name</Label>
                <Input type="text" id="lastname" placeholder="Last Name" className="bg-black/50 border-zinc-500/30 text-white placeholder:text-gray-500" />
              </div>
            </div>
            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="email" className="text-white">Email</Label>
              <Input type="email" id="email" placeholder="your.email@example.com" className="bg-black/50 border-zinc-500/30 text-white placeholder:text-gray-500" />
            </div>
            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="subject" className="text-white">Subject</Label>
              <Input type="text" id="subject" placeholder="How can we help you?" className="bg-black/50 border-zinc-500/30 text-white placeholder:text-gray-500" />
            </div>
            <div className="grid w-full gap-1.5">
              <Label htmlFor="message" className="text-white">Message</Label>
              <Textarea placeholder="Tell us more about your project or inquiry..." id="message" className="bg-black/50 border-zinc-500/30 text-white placeholder:text-gray-500 min-h-[150px]" />
            </div>
            <Button className="w-full bg-gradient-to-r from-black to-gray-400-600 hover:from-slate-300 hover:to-slate-800 text-white font-semibold py-6 text-lg">
              Send Message
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default  ContactForm
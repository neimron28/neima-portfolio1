import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  Briefcase,
  GraduationCap,
  Award,
  Mail,
  Linkedin,
  ExternalLink,
  Shield,
  Users,
  BookOpen,
  Globe,
} from "lucide-react";

export default function Home() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32">
        <div className="container">
          <div className="max-w-4xl">
            <p className="text-sm font-medium text-muted-foreground mb-4 tracking-wide uppercase">
              The Digital Ethics Professional
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-none">
              AI Governance
              <br />
              Meets Human
              <br />
              Rights
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 mb-8 max-w-2xl leading-relaxed serif">
              Bridging technology, ethics, and policy to build transparent,
              equitable, and human-centered AI ecosystems. Over a decade of
              experience across public, private, and NGO sectors.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                className="rounded-full px-8 text-base"
                onClick={scrollToContact}
              >
                Let's Talk
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-8 text-base"
                onClick={() => {
                  const element = document.getElementById("projects");
                  element?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                View Work
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-card">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12">About</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold mb-4">My Journey</h3>
                <p className="text-foreground/80 leading-relaxed mb-6 serif">
                  From human rights education in rural Uganda to digital
                  transformation at global tech companies, my career has been
                  defined by a commitment to equity, transparency, and ethical
                  innovation.
                </p>
                <p className="text-foreground/80 leading-relaxed serif">
                  Today, I focus on AI governance and compliance, leveraging my
                  unique background in psychology, communications, and
                  anti-racist research to ensure technology serves humanity—not
                  the other way around.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-4">Core Values</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Shield className="text-primary mt-1 flex-shrink-0" size={20} />
                    <div>
                      <h4 className="font-semibold mb-1">Ethical Technology</h4>
                      <p className="text-sm text-foreground/70">
                        Building AI systems that respect human dignity and
                        rights
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="text-primary mt-1 flex-shrink-0" size={20} />
                    <div>
                      <h4 className="font-semibold mb-1">Inclusive Design</h4>
                      <p className="text-sm text-foreground/70">
                        Centering marginalized voices in policy and practice
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Globe className="text-primary mt-1 flex-shrink-0" size={20} />
                    <div>
                      <h4 className="font-semibold mb-1">Global Perspective</h4>
                      <p className="text-sm text-foreground/70">
                        Cross-cultural collaboration for responsible innovation
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold mb-12">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Project 1 */}
            <Card className="bg-secondary text-secondary-foreground border-0 overflow-hidden group hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <Badge variant="outline" className="bg-primary/20 text-primary border-primary/30">
                    Research
                  </Badge>
                  <ExternalLink size={20} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <CardTitle className="text-2xl mb-2">
                  The Future of AI Compliance in Textiles
                </CardTitle>
                <CardDescription className="text-secondary-foreground/70">
                  2025 Research Essay
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-secondary-foreground/80 leading-relaxed mb-4 serif">
                  Exploring the intersection of XR training, ethical automation,
                  and data transparency in garment manufacturing. This research
                  examines how AI governance frameworks can transform supply
                  chain accountability.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-xs">
                    AI Ethics
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Supply Chain
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    XR Technology
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Project 2 */}
            <Card className="bg-secondary text-secondary-foreground border-0 overflow-hidden group hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <Badge variant="outline" className="bg-primary/20 text-primary border-primary/30">
                    Prototype
                  </Badge>
                  <ExternalLink size={20} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <CardTitle className="text-2xl mb-2">
                  Digital Trust & Civic Data Literacy
                </CardTitle>
                <CardDescription className="text-secondary-foreground/70">
                  Platform Concept
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-secondary-foreground/80 leading-relaxed mb-4 serif">
                  Conceptualized an open-source platform promoting public
                  understanding of data ethics and AI governance in low-literacy
                  communities. Focused on accessibility and cultural relevance.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-xs">
                    Data Literacy
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Public Education
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Open Source
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Project 3 */}
            <Card className="bg-secondary text-secondary-foreground border-0 overflow-hidden group hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <Badge variant="outline" className="bg-primary/20 text-primary border-primary/30">
                    Consulting
                  </Badge>
                  <ExternalLink size={20} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <CardTitle className="text-2xl mb-2">
                  Digital HR Transformation
                </CardTitle>
                <CardDescription className="text-secondary-foreground/70">
                  SuccessDay, 2021-2022
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-secondary-foreground/80 leading-relaxed mb-4 serif">
                  Supported clients through digital HR and IT transformation
                  projects, ensuring GDPR compliance and data management
                  standards. Developed knowledge acquisition frameworks for
                  system adoption.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-xs">
                    GDPR
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Change Management
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Digital Transformation
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Project 4 */}
            <Card className="bg-secondary text-secondary-foreground border-0 overflow-hidden group hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <Badge variant="outline" className="bg-primary/20 text-primary border-primary/30">
                    Field Work
                  </Badge>
                  <ExternalLink size={20} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <CardTitle className="text-2xl mb-2">
                  Human Rights Education & IT Literacy
                </CardTitle>
                <CardDescription className="text-secondary-foreground/70">
                  Global Affairs Canada, Uganda 2015-2016
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-secondary-foreground/80 leading-relaxed mb-4 serif">
                  Led civic education and IT literacy programs in partnership
                  with local NGOs, promoting equitable access to technology in
                  rural communities. Fundraised for infrastructure development.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-xs">
                    Human Rights
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Digital Inclusion
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    Community Development
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-card">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold mb-12">Experience</h2>
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Experience Item */}
            <div className="border-l-2 border-primary pl-6 pb-8">
              <div className="flex items-start gap-3 mb-2">
                <Briefcase className="text-primary mt-1" size={20} />
                <div>
                  <h3 className="text-xl font-bold">Junior Consultant</h3>
                  <p className="text-foreground/70">
                    SuccessDay | Mar 2021 – Feb 2022
                  </p>
                </div>
              </div>
              <p className="text-foreground/80 leading-relaxed serif">
                Supported digital HR and IT transformation projects with focus
                on GDPR compliance, data management standards, and knowledge
                acquisition frameworks.
              </p>
            </div>

            <div className="border-l-2 border-primary pl-6 pb-8">
              <div className="flex items-start gap-3 mb-2">
                <Briefcase className="text-primary mt-1" size={20} />
                <div>
                  <h3 className="text-xl font-bold">
                    People Operations Coordinator
                  </h3>
                  <p className="text-foreground/70">
                    Uber | Aug 2019 – Apr 2020
                  </p>
                </div>
              </div>
              <p className="text-foreground/80 leading-relaxed serif">
                Coordinated HR documentation and onboarding for EMEA operations,
                maintaining compliance with employment, payroll, and data
                management protocols.
              </p>
            </div>

            <div className="border-l-2 border-primary pl-6 pb-8">
              <div className="flex items-start gap-3 mb-2">
                <Briefcase className="text-primary mt-1" size={20} />
                <div>
                  <h3 className="text-xl font-bold">Guest Services Specialist</h3>
                  <p className="text-foreground/70">
                    Booking.com | Jun 2017 – Jul 2019
                  </p>
                </div>
              </div>
              <p className="text-foreground/80 leading-relaxed serif">
                Resolved complex data privacy cases aligned with GDPR and
                customer service policies. Mentored team members in ethical
                communication and cross-cultural negotiation.
              </p>
            </div>

            <div className="border-l-2 border-primary pl-6">
              <div className="flex items-start gap-3 mb-2">
                <Briefcase className="text-primary mt-1" size={20} />
                <div>
                  <h3 className="text-xl font-bold">
                    Human Rights Education Facilitator
                  </h3>
                  <p className="text-foreground/70">
                    Global Affairs Canada | Sep 2015 – Apr 2016
                  </p>
                </div>
              </div>
              <p className="text-foreground/80 leading-relaxed serif">
                Led civic education and IT literacy programs in Uganda,
                promoting equitable technology access and community development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold mb-12">
            Skills & Expertise
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* AI Governance */}
            <Card>
              <CardHeader>
                <Shield className="text-primary mb-3" size={32} />
                <CardTitle>AI Governance & Ethics</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-foreground/80">
                  <li>• AI Compliance Frameworks</li>
                  <li>• Data Privacy (GDPR)</li>
                  <li>• Policy Development</li>
                  <li>• Risk Assessment</li>
                  <li>• Responsible AI Design</li>
                </ul>
              </CardContent>
            </Card>

            {/* Learning & Development */}
            <Card>
              <CardHeader>
                <BookOpen className="text-primary mb-3" size={32} />
                <CardTitle>Learning Design</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-foreground/80">
                  <li>• Instructional Design</li>
                  <li>• Digital Learning Tools</li>
                  <li>• Knowledge Management</li>
                  <li>• Training Programs</li>
                  <li>• Change Management</li>
                </ul>
              </CardContent>
            </Card>

            {/* Research & Analysis */}
            <Card>
              <CardHeader>
                <Users className="text-primary mb-3" size={32} />
                <CardTitle>Research & Collaboration</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-foreground/80">
                  <li>• Qualitative Research</li>
                  <li>• Stakeholder Engagement</li>
                  <li>• Cross-Cultural Communication</li>
                  <li>• DEI Frameworks</li>
                  <li>• Community Building</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Technical Skills */}
          <div className="mt-12">
            <h3 className="text-2xl font-bold mb-6">Technical Tools</h3>
            <div className="flex flex-wrap gap-3">
              {[
                "MS Office",
                "RStudio",
                "Miro",
                "Notion",
                "Power BI",
                "Airtable",
                "Articulate",
                "Trello",
              ].map((tool) => (
                <Badge key={tool} variant="outline" className="px-4 py-2">
                  {tool}
                </Badge>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="mt-8">
            <h3 className="text-2xl font-bold mb-6">Languages</h3>
            <div className="flex flex-wrap gap-3">
              <Badge variant="outline" className="px-4 py-2">
                English (Fluent)
              </Badge>
              <Badge variant="outline" className="px-4 py-2">
                Dutch (Intermediate)
              </Badge>
              <Badge variant="outline" className="px-4 py-2">
                Somali (Fluent)
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-20 bg-card">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold mb-12">
            Education & Certifications
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Education */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <GraduationCap className="text-primary" size={28} />
                <h3 className="text-2xl font-bold">Education</h3>
              </div>
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-lg">
                    Pre-Master in Educational Science & Technology
                  </h4>
                  <p className="text-foreground/70">
                    University of Twente, Netherlands | 2024-2025
                  </p>
                  <p className="text-sm text-foreground/60 mt-1">
                    Focus: Learning Design, Research Methods, Digital
                    Transformation
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-lg">
                    BA (Honours) Human Rights & Equity Studies
                  </h4>
                  <p className="text-foreground/70">York University, Canada</p>
                  <p className="text-sm text-foreground/60 mt-1">
                    Certificates: Indigenous Studies, Anti-Racist Research
                  </p>
                </div>
                <div>
                  <h4 className="font-bold text-lg">
                    BA Psychology & Communications
                  </h4>
                  <p className="text-foreground/70">
                    University of Ottawa, Canada
                  </p>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Award className="text-primary" size={28} />
                <h3 className="text-2xl font-bold">Certifications</h3>
              </div>
              <div className="space-y-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">AI for Everyone</CardTitle>
                    <CardDescription>Coursera - Andrew Ng</CardDescription>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">
                      GDPR & Data Protection Foundations
                    </CardTitle>
                    <CardDescription>LinkedIn Learning</CardDescription>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">
                      Responsible AI Design
                    </CardTitle>
                    <CardDescription>In Progress</CardDescription>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">
                      Learning Design Certificate
                    </CardTitle>
                    <CardDescription>
                      University of Toronto | 2023
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Let's Work Together
            </h2>
            <p className="text-lg text-foreground/80 mb-12 serif">
              Interested in collaborating on AI governance, ethical technology,
              or digital transformation projects? I'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="rounded-full px-8"
                asChild
              >
                <a href="mailto:neima@example.com">
                  <Mail className="mr-2" size={20} />
                  Email Me
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-8"
                asChild
              >
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="mr-2" size={20} />
                  Connect on LinkedIn
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

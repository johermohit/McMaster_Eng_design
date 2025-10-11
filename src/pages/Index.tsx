import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import SectionCard from "@/components/SectionCard";
import ImpactGrid from "@/components/ImpactGrid";
import InitiativeCard from "@/components/InitiativeCard";

// High-quality placeholder images from Picsum Photos - Academic/Professional theme
const teamImage = "https://picsum.photos/id/1027/800/600"; // Professional team meeting
const workshopImage = "https://picsum.photos/id/1061/800/600"; // Workshop/classroom setting  
const communityImage = "https://picsum.photos/id/1043/800/600"; // Community collaboration

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      <Hero />
      
      <SectionCard id="who" title="Who are we?">
        <p>
          We are a collective of faculty, students, and community partners at McMaster 
          University reimagining what it means to teach and learn engineering. Our team 
          brings together diverse lived experiences and disciplines to pioneer new models 
          of education that bridge theory and practice.
        </p>
        <p className="mt-4">
          Through community-based design projects, research on inclusive pedagogy, and 
          student-led initiatives, we create learning environments where empathy, equity, 
          and collaboration are central. Together, we are cultivating a culture of 
          engineering that is as human-centred as it is technically rigorous.
        </p>
      </SectionCard>

      <SectionCard id="believe" title="What do we believe?" className="bg-secondary/10">
        <p>
          We believe engineering means more than technical mastery and engineering education 
          should be reimagined to reflect the complexity of the world it serves. Our students 
          are not only skilled scientists, problem-solvers, and communicators - they are 
          curious, agile thinkers who bring a diversity of ideas and perspectives to the table.
        </p>
        <p className="mt-4">
          True innovation happens when analytical precision meets empathy, when human-centred 
          perspectives are valued alongside technical expertise. By embracing this diversity 
          of thought, we can prepare engineers who design not just solutions, but meaningful 
          change in the world.
        </p>
      </SectionCard>

      <SectionCard id="do" title="What do we do?">
        <h3 className="text-2xl font-bold mb-4 text-primary">
          Community-Based Experiential Learning
        </h3>
        <p>
          Our design work completed in partnership with diverse members of the educational 
          team demonstrates a robust community-based, experiential learning approach within 
          the Master of Engineering Design Program at McMaster University, emphasizing 
          healthcare design.
        </p>
        <p className="mt-4">
          Through partnerships with St. Joseph's Healthcare Hamilton, Patient and Family 
          Advisors (PFAs), and interdisciplinary collaborations, students gain firsthand 
          insights into patient needs, reframing healthcare design challenges from a 
          patient-centered perspective. Projects such as myIPF, which supports patients 
          with Idiopathic Pulmonary Fibrosis, showcase how students co-design practical 
          solutions informed by patient experiences, yielding both educational and 
          community impact.
        </p>
        <p className="mt-4">
          This co-design model nurtures a culture of empathy, trust, and innovation in 
          healthcare education, preparing students to address real-world challenges with 
          a human-centered mindset.
        </p>
      </SectionCard>

      <ImpactGrid />

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent animate-fade-in">
              Our Initiatives
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
              Explore our key programs and research areas
            </p>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <InitiativeCard
                title="Empathetic Design with Students as Partners"
                description="Highlighting an evolving focus on empathetic, student-centered learning in engineering education, emphasizing the role of identity, vulnerability, and reflection in fostering a transformative mindset."
                image={teamImage}
                highlights={[
                  "ISSOTL presentations November 2022, 2023",
                  "ASEE paper presentation June 2023",
                  "Teaching and Learning Inquiry journal (in progress)",
                ]}
              />
              
              <InitiativeCard
                title="Inclusive Innovation"
                description="Equity-based co-design and facilitation of student-centered workshops that foster a more inclusive engineering culture by helping students recognize their diverse identities."
                image={workshopImage}
                highlights={[
                  "CEEA-ACEG Conference papers 2022-2024",
                  "Student-led workshop design",
                  "Building trust within design teams",
                ]}
              />
              
              <InitiativeCard
                title="Advancing Inclusive Engineering Education"
                description="Exploring the integration of equity, diversity, inclusion, and accessibility (EDIA) in engineering education through design thinking as a tool for fostering inclusivity."
                image={communityImage}
                highlights={[
                  "Canadian Engineering Education Conference papers",
                  "McMaster Grand Grant Event 2023",
                  "ONWiE panel presentations",
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-secondary/20 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              McMaster University
            </h3>
            <p className="text-muted-foreground">
              School of Engineering Practice and Technology
            </p>
            <p className="text-muted-foreground mt-2">
              Master of Engineering Design Program
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;

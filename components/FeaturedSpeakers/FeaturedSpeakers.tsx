import Image from "next/image";
import "./featuredSpeakers.css";

export default function FeaturedSpeakers() {
  return (
    <section className="speakers">
      <div className="speakers-container">
        <h2 className="speakers-title">Featured Speakers</h2>

        <div className="speaker-card">
          <Image
            src="/featurespeaker/rob.png"
            alt="Rob Lauber"
            width={120}
            height={120}
            className="speaker-img"
          />
          <div className="speaker-content">
            <h3>Rob Lauber</h3>
            <p>
             Rob Lauber is a global workforce and capability-building leader with over 25 years of experience helping organizations prepare leaders and frontline teams for change. Most recently, he served as SVP and Chief Learning Officer at McDonald’s, leading learning and development across 37,000+ restaurants worldwide. His perspective is especially relevant as organizations rethink leadership and capability models in the age of AI.
            </p>
          </div>
        </div>

        <div className="speaker-card">
          <Image
            src="/featurespeaker/krishna.png"
            alt="Krishna Kumar"
            width={120}
            height={120}
            className="speaker-img"
          />
          <div className="speaker-content">
            <h3>Krishna Kumar</h3>
            <p>
              Krishna Kumar is the Founder and CEO of Simplilearn, working closely with enterprises navigating workforce transformation driven by AI and digital change. At the center of the learning and skills ecosystem, he brings a unique perspective on how roles, leadership expectations, and capabilities are evolving across industries. Through direct engagement with enterprise leaders and education partners, he sees what scales, and what doesn’t, in building workforce readiness for the AI era, offering a cross-enterprise view of the priorities shaping workforce strategy today.
            </p>
          </div>
        </div>

        <div className="speaker-card">
          <Image
            src="/featurespeaker/sudipto.png"
            alt="Sudipto Mitra"
            width={120}
            height={120}
            className="speaker-img"
          />
          <div className="speaker-content">
            <h3>Sudipto Mitra</h3>
            <p>
              Sudipto Mitra is a senior transformation and growth leader with over 20 years of experience helping enterprises navigate large-scale change across technology, operations, and talent. As Chief Revenue Officer at Simplilearn, he works with executive teams to address workforce capability gaps as AI reshapes roles and operating models. He previously held leadership roles at Accenture, IBM Consulting, and WorkFusion.
            </p>
          </div>
        </div>

        <div className="speaker-footer">
            <div>
          <h4>Additional Expert Perspectives</h4>
          <p>
          Invited experts from leading consulting and enterprise learning organizations will contribute short perspectives, offering insight into how large organizations are evolving skills and leadership models in the AI era.
          </p>
          </div>
        </div>
      </div>
    </section>
  );
}

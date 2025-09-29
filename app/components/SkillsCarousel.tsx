import { skills } from "~/dummies/dummyDatas";

export default function SkillsCarousel() {
  return (
    <div className="relative overflow-hidden px-22.5 py-16">
      <div className="flex animate-scroll gap-23">
        {skills.concat(skills).map((item, idx) => (
          <img
            className="size-32 shrink-0"
            key={idx}
            src={item.stackImage}
            alt="stack"
          />
        ))}
      </div>
    </div>
  );
}

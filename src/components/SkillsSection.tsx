const skills = [
  "HTML",
  "CSS",
  "Tailwind",
  "Javascript",
  "Typescript",
  "React",
  "Nextjs",
  "React Native",
  "Nodejs",
  "Express",
  "Nestjs",
];

const SkillsSection = () => {
  return (
    <div
      className="w-full overflow-hidden py-4 border-t border-b border-secondary/50 "
      id="skills"
    >
      <div className="flex w-max animate-marquee gap-12">
        {[...skills, ...skills].map((skill, index) => (
          <div key={index} className="flex items-center gap-12 min-w-fit">
            <div className="rounded-full bg-secondary h-1 w-1" />
            <span className="text-primaryText whitespace-nowrap">{skill}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export { SkillsSection };

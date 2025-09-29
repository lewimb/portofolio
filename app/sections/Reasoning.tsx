export default function Reasoning() {
  return (
    <section className="px-22.5 relative py-22.5 flex flex-col items-center">
      <h3 className="text-header-3">Why Hire Me</h3>

      <p className="absolute text-[200px] font-semibold -top-10 text-transparent -left-36 text-stroke -z-10">
        WHY HIRE ME
      </p>

      <div className="grid grid-cols-4 gap-22.5 mt-22.5">
        <div className="space-y-16.75 group">
          <div className="p-5 border group-hover:animate-bounce border-PrGrey rounded-full">
            <div className="p-20 rounded-full bg-PrLavender/10 border border-PrLavender">
              <img loading="lazy" src="/briefcase.svg" alt="workaholic" />
            </div>
          </div>

          <div className="space-y-5">
            <h4 className="text-header-4 text-center">Workaholic</h4>
            <p>
              I’m a kind of person who can’t just stand around and doing
              nothing. I have a tendency to do something productive.
            </p>
          </div>
        </div>

        <div className="space-y-16.75 group">
          <div className="p-5 border border-PrGrey rounded-full group-hover:animate-bounce">
            <div className="p-20 rounded-full bg-PrLavender/10 border border-PrLavender">
              <img loading="lazy" src="/chat_bubble.svg" alt="Communicative" />
            </div>
          </div>
          <div className="space-y-5">
            <h4 className="text-header-4 text-center">Communicative</h4>
            <p>
              I have a broad understanding of verbal vocabulary. Therefore, I
              can convey a message well to the receiver.
            </p>
          </div>
        </div>

        <div className="group space-y-16.75">
          <div className="p-5 border border-PrGrey rounded-full group-hover:animate-bounce">
            <div className="p-20 rounded-full bg-PrLavender/10 border border-PrLavender">
              <img loading="lazy" src="/thumbs_up.svg" alt="Cooperative" />
            </div>
          </div>

          <div className="space-y-5">
            <h4 className="text-header-4 text-center">Cooperative</h4>
            <p>
              Behind the successful project, there’s a great team. I can build a
              good cooperation and remain consistent with the goal.
            </p>
          </div>
        </div>

        <div className="group space-y-16.75">
          <div className="p-5 border border-PrGrey rounded-full group-hover:animate-bounce">
            <div className="p-20 rounded-full bg-PrLavender/10 border border-PrLavender">
              <img
                loading="lazy"
                src="/perfectionist.svg"
                alt="Perfectionist"
              />
            </div>
          </div>
          <div className="space-y-5">
            <h4 className="text-header-4 text-center">Perfectionist</h4>
            <p>
              I have a strong intuition. I have remained consistent with high
              quality standards to present a most worthy result.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

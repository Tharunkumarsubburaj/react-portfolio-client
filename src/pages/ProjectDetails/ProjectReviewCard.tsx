import { useState } from "react";

type ReviewForm = {
  name: string;
  mailid: string;
  message: string;
  rating: number;
};

export default function ProjectReviewCard() {
  const [userReviewData, setUserReviewData] = useState<ReviewForm>({
    name: "",
    mailid: "",
    message: "",
    rating: 0,
  });

  const userFeedbackData = [
    {
      name: "John Doe",
      mailid: "johndoe@example.com",
      message: "Great project! Really enjoyed using it.",
      rating: 3,
    },
    {
      name: "John Doe",
      mailid: "johndoe@example.com",
      message: "Great project! Really enjoyed using it.",
      rating: 3,
    },
    {
      name: "John Doe",
      mailid: "johndoe@example.com",
      message: "Great project! Really enjoyed using it.",
      rating: 3,
    },
    {
      name: "John Doe",
      mailid: "johndoe@example.com",
      message: "Great project! Really enjoyed using it.",
      rating: 3,
    },
  ];

  const handleFormChange = (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setUserReviewData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRatingClick = (value: number) => {
    setUserReviewData((prev) => ({
      ...prev,
      rating: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // here you can send userReviewData to backend / firebase etc.
    console.log("Review submitted:", userReviewData);
  };

  return (
    <section className="bg-darkGray/95 flex flex-col md:flex-row justify-center px-[3%] py-16 gap-8">
      {/* Left: existing feedback list */}
      <div className="md:w-1/2 px-[3%] py-[2%] space-y-3">
        <h2 className="tracking-[0.3em] text-brownOrange/80 p-2">
          USER FEEDBACK
        </h2>
        <div className="h-112 overflow-y-auto scrollbar-thin scrollbar-thumb-brownOrange/80 scrollbar-track-darkGray/50 pr-2">
          {userFeedbackData.map((feedback, index) => (
            <div
              key={index}
              className="bg-lightGray/5 border border-lightGray/50 rounded-2xl p-4 mb-4"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-semibold text-brownOrange/80">
                    {feedback.name}
                  </h3>
                  <p className="text-sm text-gray-400 mb-2">
                    {feedback.mailid}
                  </p>
                </div>
                <p className="text-lightGray/90">
                  {"★".repeat(feedback.rating)}
                  {"☆".repeat(5 - feedback.rating)}
                </p>
              </div>
              <p className="text-base text-lightGray mb-2">
                {feedback.message}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Right: review form with rating */}
      <form
        className="flex flex-col h-150 md:w-1/2 border-t-2 md:border-t-0 md:border-l-2 border-dotted border-lightGray/50 px-[3%] py-[2%] space-y-3"
        onSubmit={handleSubmit}
      >
        <h2 className="tracking-[0.3em] text-brownOrange/80 flex justify-between items-center p-2">
          REVIEW THIS PROJECT
            <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                    key={star}
                    type="button"
                    value={star}
                    onClick={() => handleRatingClick(star)}
                    className="text-2xl focus:outline-none"
                    aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                    >
                    <span
                        className={
                        star <= userReviewData.rating
                            ? "text-brownOrange/80"
                            : "text-lightGray/50"
                        }
                    >
                        ★
                    </span>
                    </button>
                ))}
            </div>
        </h2>

        {/* Name */}
        <div className="flex flex-col space-y-2">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            name="name"
            value={userReviewData.name}
            placeholder="Enter Your Name"
            onChange={handleFormChange}
            className="bg-lightGray/10 border border-lightGray/50 rounded-lg p-3 text-white outline-0 focus:border-brownOrange/80 focus:ring-1 focus:ring-brownOrange/80"
          />
        </div>

        {/* Email */}
        <div className="flex flex-col space-y-2">
          <label htmlFor="mailid">Email Id</label>
          <input
            type="email"
            name="mailid"
            value={userReviewData.mailid}
            placeholder="Enter Your Email Id"
            onChange={handleFormChange}
            className="bg-lightGray/10 border border-lightGray/50 rounded-lg p-3 text-white outline-0 focus:border-brownOrange/80 focus:ring-1 focus:ring-brownOrange/80"
          />
        </div>

        {/* Message */}
        <div className="flex flex-col space-y-2">
          <label htmlFor="message">Message</label>
          <textarea
            name="message"
            value={userReviewData.message}
            placeholder="Enter Your Message"
            onChange={handleFormChange}
            className="bg-lightGray/10 border h-40 border-lightGray/50 rounded-lg p-3 text-white outline-0 focus:border-brownOrange/80 focus:ring-1 focus:ring-brownOrange/80"
          />
        </div>

        <button className="bg-brownOrange/80 rounded-lg p-3 m-2 text-white hover:bg-brownOrange/90 transition-colors duration-300">
          Submit
        </button>
      </form>
    </section>
  );
}

const reviews = [
  {
    name: "Jordan M.",
    date: "October 12, 2026",
    rating: 5,
    title: "A great everyday pick",
    body: "Comfortable to use throughout the day, and the details feel thoughtfully designed.",
  },
  {
    name: "Casey R.",
    date: "September 28, 2026",
    rating: 4,
    title: "Works just as expected",
    body: "Easy to get started with and a solid fit for my daily routine.",
  },
  {
    name: "Avery T.",
    date: "September 04, 2026",
    rating: 5,
    title: "Would recommend",
    body: "The quality has been impressive so far. I would happily recommend giving it a try.",
  },
];

const ratingBreakdown = [
  { stars: 5, percentage: 72 },
  { stars: 4, percentage: 20 },
  { stars: 3, percentage: 6 },
  { stars: 2, percentage: 1 },
  { stars: 1, percentage: 1 },
];

export default function Reviews() {
  return (
    <div id="product-reviews">
      <p className="review-rating" aria-label="Average rating: 4.7 out of 5">
        ★★★★★ <strong>4.7 out of 5</strong> · Sample rating breakdown
      </p>

      <div className="rating-breakdown" aria-label="Sample rating distribution">
        {ratingBreakdown.map(({ stars, percentage }) => (
          <div className="rating-row" key={stars}>
            <span>{stars} star</span>
            <span className="rating-track" aria-hidden="true">
              <span className="rating-fill" style={{ width: `${percentage}%` }} />
            </span>
            <span>{percentage}%</span>
          </div>
        ))}
      </div>

      <ul className="review-list">
        {reviews.map((review) => (
          <li className="review-item" key={review.name}>
            <span
              className="review-rating"
              aria-label={`${review.rating} out of 5 stars`}
            >
              {"★".repeat(review.rating)}
              {"☆".repeat(5 - review.rating)}
            </span>
            <h3>{review.title}</h3>
            <span className="review-date">
              {review.name} · {review.date}
            </span>
            <p>{review.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

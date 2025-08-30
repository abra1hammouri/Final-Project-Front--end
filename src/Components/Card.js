import "../Styles/Card.css";
import { Button2 } from "./Button";

export default function Card({ iconClass, title, line1, line2 }) {
  return (
    <div className="contact-card text-center px-4 my-6">
      <div className="mb-3">
       <i className= {` cardicon ${iconClass} `} ></i>
      </div>
      <h5>{title}</h5>
      <p className="text-muted mb-1">{line1}</p>
      <p className="text-muted ">{line2}</p>
    </div>
  );
}

export function CourseCard({title2, description }) {
  return (
    <div className="about-card">
      <h3>{title2}</h3>
      <p className="text-muted mb-4">{description}</p>
      <Button2 title="EXPLORE COURSES" />
    </div>
  );
}

export function CourseCardNew({ 
  image, 
  price, 
  category, 
  title, 
  lessons, 
  duration, 
  rating, 
  difficulty 
}) {
  return (
    <div className="course-card-new-horizontal">
      <div className="course-image-wrapper">
        <img src={image} alt={title} className="course-image-horizontal" />
        <div className="price-tag-horizontal">
          {price === "Free" ? "Free" : `$${price}`}
        </div>
      </div>
      <div className="course-info-horizontal">
        <div className="course-category">{category}</div>
        <h4 className="course-title-horizontal ">{title}</h4>
        <div className="course-details-horizontal" style={{ marginTop: '16px' }}>
          <i className="fa fa-file-text"></i>
          <span className="icon-text">{lessons} Lessons</span>
          <i className="fa fa-clock"></i>
          <span className="icon-text">{duration}</span>
          <i className="fa fa-star detail-icon"></i>
          <span className="icon-text">{rating}</span>
          <i className="fa fa-signal detail-icon"></i>
          <span className="icon-text">{difficulty}</span>
        </div>
      </div>
    </div>
  );
}

export function FeatureCard({ icon, title, text }) {
  return (
    <div className="col-md-4 mb-4">
      <div className="feature-card">
        <div className="feature-icon">
          <i className={icon}></i>
        </div>
        <div className="feature-content">
          <h3 className="h-card">{title}</h3>
          <p>{text}</p>
        </div>
      </div>
    </div>
  );
}

export function StatCard({ icon, number, label}) {
  return (
    <div className="col-md-3 col-lg-3 mb-4">
      <div className="stat-card d-flex align-items-center gap-3">
        <i className={`ti ${icon} stat-icon`}></i>
        <div className="text-start">
          <div className="stat-number">{number}</div>
          <div className="stat-label">{label}</div>
        </div>
      </div>
    </div>

  );
}
export function InstructorCard({
  name,
  role,
  image,
  courses = 0,
  students = 0,
  socials = {},
  colClass = "col-md-6 col-lg-3 mb-4",
}) {
  return (
    <div className={colClass}>
      <div className="instructor-card card h-100 border-0 shadow-sm position-relative text-center mt-5">
        <div className="position-relative">
          <img src={image} className="card-img-top instructor-img" alt={name} />
          <div className="social-rail d-flex flex-column align-items-center justify-content-center">
            <i className="ti-facebook  social-link"></i>
             <i className="ti-twitter-alt  social-link"></i>
             <i className="ti-linkedin  social-link"></i>
          </div>
        </div>
        <div className="card-body">
          <h5 className="mb-1 name-card ">{name}</h5>
          <div className="name-decoration d-flex align-items-center justify-content-center gap-2">
          <span className="line"></span>
          <span className="dot"></span>
          <span className="line"></span>
        </div>
          <div className="role-card mb-3">{role}</div>
          <div className="stat-row d-flex justify-content-center gap-4">
            <div className="d-flex align-items-center gap-2 ">
              <i className="ti-file"></i>
              <span className="ins-card">{courses} Courses</span>
            </div>
            <div className="d-flex align-items-center gap-2">
              <i className="ti-user ti2 "></i>
              <span className="ins-card">{students} Students</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CategoryCard({ image, title, coursesCount, iconClass }) {
  return (
    <div className="category-card">
      <div className="category-icon">
        {image ? (
          <img src={image} alt={title} className="category-image" />
        ) : (
          <i className={`${iconClass} category-icon-element`}></i>
        )}
      </div>
      <div className="category-content">
        <h4 className="category-title">{title}</h4>
        <p className="category-courses">{coursesCount} Courses</p>
      </div>
    </div>
  );
}

export function TopCourseCard({ 
  title, 
  price, 
  duration, 
  additionalInfo, 
  features, 
  buttonText = "Start Now",
  isPopular = false 
}) {
  return (
    <div className={`top-course-card ${isPopular ? 'popular' : ''}`}>
      <div className="card-header">
        <h3 className="card-title">{title}</h3>
        <div className="price-section">
          <span className="price">${price}</span>
          <span className="duration">/{duration}</span>
        </div>
        {additionalInfo && (
          <p className="additional-info">{additionalInfo}</p>
        )}
      </div>
      
      <div className="card-features">
        {features.map((feature, index) => (
          <div key={index} className="feature-item">
            <i className={`feature-icon ${feature.icon}`}></i>
            <span className="feature-text">{feature.text}</span>
          </div>
        ))}
      </div>
      
      <div className="card-action">
        <button className="start-button">{buttonText}</button>
      </div>
      
      <div className="card-decoration"></div>
    </div>
  );
}

export function BlogCard({ 
  image, 
  date, 
  category, 
  title, 
  hasImage = true 
}) {
  return (
    <div className="blog-card">
      {hasImage && (
        <div className="blog-image-container">
          <img src={image} alt={title} className="blog-image" />
        </div>
      )}
      <div className="blog-content">
        <div className="blog-meta">
          <span className="blog-date">{date}</span>
          <span className="blog-category">{category}</span>
        </div>
        <h4 className="blog-title">{title}</h4>
        <Button2  className = "read" title="READ MORE " />
      </div>
    </div>
  );
}


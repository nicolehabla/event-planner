import React from 'react';
import './EventPlanner.css'; // Import CSS file for styling

const EventPlanner = () => {
  return (
    <div className="event-planner-container">
      {/* Header */}
      <header>
        <h1>Welcome to Event Planner</h1>
      </header>

      {/* Description Section */}
      <section className="description">
        <p>
          Plan and organize your events effortlessly with Event Planner. From birthdays to
          corporate meetings, we've got you covered.
        </p>
        {/* Primary Call to Action Button */}
        <button className="get-started-button">Get Started</button>
      </section>

      {/* Events Categories Section */}
      <section className="events_categories">
        <div>
          <h2>Social Events:</h2>
          <ul>
            <li>Birthday Parties</li>
            <li>Weddings</li>
            <li>Anniversaries</li>
            <li>Family Reunions</li>
            <li>Graduation Parties</li>
          </ul>
        </div>

        <div>
          <h2>Entertainment Events:</h2>
          <ul>
            <li>Concerts</li>
            <li>Festivals</li>
            <li>Movie Nights</li>
            <li>Comedy Shows</li>
            <li>Theater Performances</li>
          </ul>
        </div>

        <div>
          <h2>Community Events:</h2>
          <ul>
            <li>Charity Events</li>
            <li>Fundraisers</li>
            <li>Volunteer Activities</li>
            <li>Local Markets</li>
            <li>Public Lectures</li>
          </ul>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Features</h2>
        <ul>
          <li>Event Creation: Easily create and customize events with details such as date, time, location, and description.</li>
          <li>Guest Management: Invite guests, track RSVPs, and manage guest lists efficiently.</li>
          <li>Task Management: Create and assign tasks related to event planning, ensuring nothing is overlooked.</li>
          <li>Budget Tracking: Monitor expenses and stay within budget with built-in budget tracking tools.</li>
          <li>Reminders and Notifications: Set reminders for important dates and receive notifications for upcoming events.</li>
          <li>Collaboration: Share event details and collaborate with co-organizers in real-time.</li>
        </ul>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <h2>Testimonials</h2>

        <div className="testimonial">
          <p>"Event Planner made organizing my wedding a breeze! The guest management feature was a lifesaver."</p>
          <p>"I used Event Planner for my company's annual meeting, and it helped me stay on top of every detail."</p>
          <p>"The task management feature ensured that I didn't forget anything important for my birthday party."</p>
          <p className="author">— Emily Johnson</p>
        </div>

        <div className="testimonial">
          <p>"Event Planner is a game-changer for anyone looking to organize events without the stress."</p>
          <p>"The budget tracking feature helped me stay within my limits while planning my charity event."</p>
          <p>"I love how easy it is to collaborate with my team on event planning using this app."</p>
          <p className="author">— Michael Smith</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact">
        <h2>Contact Us</h2>
        <form>
          <input type="text" placeholder="Name" />
          <input type="email" placeholder="Email" />
          <textarea placeholder="Message"></textarea>
          <button className="submit-button">Send</button>
        </form>
      </section>
    </div>
  );
};

export default EventPlanner;

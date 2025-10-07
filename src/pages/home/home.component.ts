import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface Testimonial {
  name: string;
  location: string;
  quote: string;
  imageSrc: string; // Placeholder for image URL
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})

export class HomeComponent {
   activeIndex: number = 1; // Pradeep Kumar is the active one in the image (index 1)

  testimonials: Testimonial[] = [
    {
      name: 'Navjot Singh',
      location: 'Punjab, India',
      quote: 'They went above and beyond to ensure our safety and comfort throughout the trip and thanks to Success Tour & Travels',
      imageSrc: 'images/male1.png' // Replace with actual path
    },
    {
      name: 'Pradeep Kumar',
      location: 'Haryana, India',
      quote: 'Our family had the most memorable vacation thanks to Success Tour & Travels. They took care of every detail.',
      imageSrc: 'images/male2.png' // Replace with actual path
    },
    {
      name: 'Mohd Hanif',
      location: 'Mumbai, India',
      quote: 'Absolutely stunning experience with Success Tour & Travels in Kashmir[Paradise on Earth] Highly recommend!',
      imageSrc: 'images/male3.png' // Replace with actual path
    }
  ];

  /**
   * Sets the currently active testimonial based on the index.
   * @param index The index of the testimonial to activate.
   */
  setActiveTestimonial(index: number) {
    this.activeIndex = index;
  }
    showScrollButton: boolean = false;

  // Listen for the 'window:scroll' event
  @HostListener('window:scroll', [])
  onWindowScroll() {
    // Show the button when the user has scrolled down at least 200px
    this.showScrollButton = window.pageYOffset > 200;
  }

  // Method to handle the click event
  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  
}

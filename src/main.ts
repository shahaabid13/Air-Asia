import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { ContactComponent } from './pages/contact/contact.component';
import { HomeComponent } from './pages/home/home.component';
import { AboutComponent } from './pages/about/about.component';
import { ServicesComponent } from './pages/services/services.component';
import { AppComponent } from './app/app.component';
import path from 'path';
import { PackagesComponent } from './pages/packages/packages.component';
import { GalleryComponent } from './pages/gallery/gallery.component';
import { GalleryDetailsComponent } from './pages/gallery-details/gallery-details.component';
import { TermsConditionsComponent } from './pages/terms-conditions/terms-conditions.component';
import { Component } from '@angular/core';
import { FaqsComponent } from './pages/faqs/faqs.component';

const routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'packages', component: PackagesComponent },
  { path: 'services', component: ServicesComponent },
  { path: 'gallery', component: GalleryComponent },
  { path: 'gallery/:category', component: GalleryDetailsComponent },
  { path: 'privacy-policy', loadComponent: () => import('./pages/privacy-policy/privacy-policy.component').then(m => m.PrivacyPolicyComponent) },
  { path: 'terms-conditions', component: TermsConditionsComponent },
  { path: 'faqs', component: FaqsComponent}
];


bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes)]
}).catch(err => console.error(err));

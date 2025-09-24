import { Component, inject, OnInit } from '@angular/core';
import { LayoutComponent } from "../../../shared/components/layout/layout.component";
import { ActivatedRoute, Router } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-videos',
  imports: [LayoutComponent, CommonModule],
  templateUrl: './videos.component.html',
  styleUrl: './videos.component.scss'
})
export class VideosComponent implements OnInit {

  route = inject(ActivatedRoute);
  router = inject(Router);
  sanitizer = inject(DomSanitizer);

  topic: string | null = null;
  videoId: string = 'dQw4w9WgXcQ'; // placeholder
  videoUrlSafe!: SafeResourceUrl;

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      this.topic = params.get('topic');
      this.videoId = this.getVideoIdForTopic(this.topic);
      this.videoUrlSafe = this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${this.videoId}`);
    });
  }

  getVideoIdForTopic(topic: string | null): string {
    switch (topic) {
      case 'present-simple': return 'Bf-oSV3sx_0';
      case 'pronouns': return '8x4-yfS8GYs';
      case 'articles': return 'viL0pUYQnmM';
      default: return 'dQw4w9WgXcQ';
    }
  }

  markComplete(): void {
    // TODO: call API to mark topic as complete
    console.log('Completed topic:', this.topic);
  }

  goNext(): void {
    const order = ['present-simple', 'pronouns', 'articles'];
    const currentIndex = order.indexOf(this.topic || '');
    const next = order[(currentIndex + 1) % order.length];
    this.router.navigate(['/student/videos'], { queryParams: { topic: next } });
  }
}

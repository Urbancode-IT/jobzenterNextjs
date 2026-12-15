'use client';

import { usePathname } from 'next/navigation';
import Questions from '@/components/courses/Questions';

export default function ConditionalQuestions() {
    const pathname = usePathname();

    const normalizedPath = pathname.toLowerCase();
    const isHomeOrLocationPage =
      normalizedPath === '/' || normalizedPath === '/pallikaranai';
    const isCoursesListing = pathname === '/courses';
    const isCourseDetailPage =
      (pathname.startsWith('/courses/') && pathname.split('/').length > 2) ||
      pathname.endsWith('-course-in-chennai') ||
      pathname.endsWith('-training-in-chennai') ||
      pathname.endsWith('-course-in-pallikaranai') ||
      pathname.endsWith('-training-in-pallikaranai');
    const isStudyAbroadPage = pathname.startsWith('/study-abroad');
    const isAboutUsPage = pathname === '/aboutus';
    const isReachUsPage = pathname.startsWith('/reach-us');
    const isResumeBuildingPage = pathname === '/career-lab/resume-building';
    const isPlacementPreparationPage = pathname === '/career-lab/placement-preparation';
    const isPlacementPage = pathname === '/placement';

    // Hide global FAQ on /courses listing + category/detail pages.
    // /courses?category=Testing also has pathname "/courses" so FAQ won't flash.
    if (
        isHomeOrLocationPage ||
        isCoursesListing ||
        isCourseDetailPage ||
        isStudyAbroadPage ||
        isAboutUsPage ||
        isReachUsPage ||
        isResumeBuildingPage ||
        isPlacementPreparationPage ||
        isPlacementPage
    ) {
        return null;
    }

    return <Questions />;
}

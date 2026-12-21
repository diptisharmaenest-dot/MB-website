import { createPageMetadata, ROUTES } from '@/shared/seo'
import BuildsTrustAndIndependence from '@/app/home/sections/BuildsTrustAndIndependence'
import { AboutHero, CommunityManager, CompanyClosing, WhatWeBelieve, WomenWhoCook } from './sections'

export const metadata = createPageMetadata({
  title: 'About',
  description:
    'Meet the founder of Mother Bhojan, the home chefs behind every meal, and the promise we make with every order.',
  path: ROUTES.about,
})

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <WomenWhoCook />
      <WhatWeBelieve />
      <CommunityManager />
      <BuildsTrustAndIndependence source="about-bottom-banner" />
      <CompanyClosing />
    </>
  )
}

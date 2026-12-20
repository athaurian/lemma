---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q35"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 35
question_label: "13.4 Exercise 35"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 704)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Consider the ring $A$ of height $2b$ obtained from a sphere of radius $a$ when a hole of radius $c$ $(c<a)$ is bored through the center of the sphere (Figure 12). Show that the volume of $A$ is $4\pi b^3/3$, which is remarkable for two reasons. It is independent of the radius $a$, and it is the same as the volume of a sphere of radius $b$.

## Hint

The ring has height $2b$ with $b^2=a^2-c^2$. Slice at height $z$ and integrate the area of the annulus.

## Solution

Since the hole has radius $c$ and the sphere radius $a$, the half-height of the ring is $b=\sqrt{a^2-c^2}$. At height $z$, $|z|\le b$, the sphere section has radius $\sqrt{a^2-z^2}$, so the ring's cross-section is an annulus of area $$\pi\left(a^2-z^2-c^2\right) = \pi\left(b^2-z^2\right).$$ The volume is $$V = \int_{-b}^{b}\pi\left(b^2-z^2\right)dz = \pi\left[b^2z-\frac{z^3}{3}\right]_{-b}^{b} = \boxed{\frac{4\pi b^3}{3}}$$

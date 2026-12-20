---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q087"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps145"
question_number: 26
question_label: "14.5 Exercise 26"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q087.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 773)"
rubric_files: []
has_diagram: false
---

## Problem

Find the mass of the surface in Problem 24 if the density is proportional to (a) the distance from the $z$-axis, and (b) the distance from the $xy$-plane.

## Hint

On the cone of Problem 24, $\sqrt{x^2+y^2} = z = \cos u$ and $dS = \sqrt{2}\sin u\cos u\,du\,dv$.

## Solution

On the cone of Problem 24, $z = \cos u$ and $\sqrt{x^2 + y^2} = \cos u$, with $dS = \sqrt{2}\sin u\cos u\,du\,dv$.

(a) Distance from the $z$-axis is $\cos u$, so
$$m = \int_0^{2\pi}\int_0^{\pi/2} k\cos u\cdot\sqrt{2}\sin u\cos u\,du\,dv = 2\pi k\sqrt{2}\int_0^{\pi/2}\sin u\cos^2 u\,du = \boxed{\frac{2\pi k\sqrt{2}}{3}}.$$

(b) Distance from the $xy$-plane is also $z = \cos u$, so the mass is the same: $\boxed{\dfrac{2\pi k\sqrt{2}}{3}}$.

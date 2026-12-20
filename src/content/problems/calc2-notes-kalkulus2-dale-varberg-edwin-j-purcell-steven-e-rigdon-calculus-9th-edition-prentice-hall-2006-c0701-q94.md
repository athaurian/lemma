---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q94"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 20
question_label: "13.6 Exercise 20"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 714)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the polar cap (Figure 9) on a sphere of radius $a$ determined by the spherical angle $\phi$ has area $2\pi a^2(1-\cos\phi)$.

## Hint

In spherical coordinates the cap is $0\le\theta\le 2\pi$, $0\le\psi\le\phi$, with area element $a^2\sin\psi\,d\psi\,d\theta$.

## Solution

On the sphere the area element is $a^2\sin\psi\,d\psi\,d\theta$, so the cap $0\le\psi\le\phi$ has area $$A = \int_0^{2\pi}\int_0^{\phi}a^2\sin\psi\,d\psi\,d\theta = 2\pi a^2\left[-\cos\psi\right]_0^{\phi} = 2\pi a^2(1-\cos\phi).$$

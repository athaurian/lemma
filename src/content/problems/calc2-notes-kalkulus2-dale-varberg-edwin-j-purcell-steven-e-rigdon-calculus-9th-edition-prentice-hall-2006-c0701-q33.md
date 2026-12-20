---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q33"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 33
question_label: "13.4 Exercise 33"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q33.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 704)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the volume of the solid cut from the sphere $r^2+z^2=a^2$ by the cylinder $r=a\sin\theta$.

## Hint

For fixed $(r,\theta)$ inside the cylinder, $z$ runs from $-\sqrt{a^2-r^2}$ to $\sqrt{a^2-r^2}$, and the cylinder is swept for $0\le\theta\le\pi$.

## Solution

The solid has $0\le\theta\le\pi$ and $0\le r\le a\sin\theta$, with $-\sqrt{a^2-r^2}\le z\le\sqrt{a^2-r^2}$. $$V = \int_0^{\pi}\int_0^{a\sin\theta}2\sqrt{a^2-r^2}\,r\,dr\,d\theta = \frac{2a^3}{3}\int_0^{\pi}\left(1-|\cos\theta|^3\right)d\theta.$$ Since $\int_0^{\pi}|\cos\theta|^3\,d\theta = 2\int_0^{\pi/2}\cos^3\theta\,d\theta = \frac{4}{3}$, $$V = \frac{2a^3}{3}\left(\pi-\frac{4}{3}\right) = \boxed{\frac{2a^3}{3}\left(\pi-\frac{4}{3}\right)}$$

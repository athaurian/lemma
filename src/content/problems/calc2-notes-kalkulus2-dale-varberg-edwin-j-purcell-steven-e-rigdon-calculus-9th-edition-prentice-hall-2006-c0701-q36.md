---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q36"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 36
question_label: "13.4 Exercise 36"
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

There is a simple explanation for the remarkable result in Problem 35. Show that a horizontal plane that intersects the region in Figure 12 and a sphere of radius $b$ next to it will intersect in equal areas. Then apply Cavalieri's Principle for volume. (See Problem 40 in Section 5.2.)

## Hint

Compare the annulus at height $z$ with the disk at height $z$ of the sphere of radius $b$.

## Solution

At height $z$, with $b^2=a^2-c^2$, the ring from Problem 35 has an annular section with outer radius $\sqrt{a^2-z^2}$ and inner radius $c$, so its area is $$\pi\left(a^2-z^2-c^2\right) = \pi\left(b^2-z^2\right).$$ A sphere of radius $b$ centered at the same height has, at the same level $z$, a circular section of area $\pi(b^2-z^2)$. The two areas agree for every $z$ with $|z|\le b$. By Cavalieri's Principle the two solids have equal volume, and the ring has volume $\frac{4}{3}\pi b^3$.

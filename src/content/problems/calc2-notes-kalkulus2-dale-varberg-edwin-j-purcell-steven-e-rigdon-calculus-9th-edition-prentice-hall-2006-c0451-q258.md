---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q258"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 32
question_label: "9.2 Exercise 32"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q258.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 470)"
rubric_files: []
has_diagram: true
has_illegible: false
---
## Problem

32. Circles are inscribed in the triangles of Problem 31 as indicated in Figure 5. If the original triangle is equilateral, what fraction of the area is eventually painted?

![Circles inscribed in the corner triangles at every level](/diagrams/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q258-fig1.svg)

## Hint

For an equilateral triangle the incircle takes up a fixed fraction of the area. Combine that with the total area of the corner triangles.

## Solution

For an equilateral triangle of side $s$, the inradius is $r = \frac{s\sqrt{3}}{6}$, so the incircle has area

$$\pi r^2 = \pi\frac{s^{2}}{12},$$

while the triangle has area $\frac{\sqrt{3}}{4}s^{2}$. The ratio is

$$\frac{\pi s^{2}/12}{\sqrt{3}s^{2}/4} = \frac{\pi}{3\sqrt{3}}.$$

Every triangle in the chain is equilateral (the corner triangles of an equilateral triangle are equilateral), so each inscribed circle is always this same fraction $\frac{\pi}{3\sqrt{3}}$ of its triangle.

The corner triangles at all levels have total area $\frac{3}{4}K\left(1 + \frac{1}{4} + \frac{1}{16} + \cdots\right) = \frac{3}{4}K\cdot\frac{4}{3} = K$. Therefore the circles have total area $\frac{\pi}{3\sqrt{3}}K$.

The fraction of the original triangle painted is

$$\frac{\pi}{3\sqrt{3}} \approx 0.605.$$

---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q346"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 28
question_label: "5.2 Exercise 28"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q346.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 287)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the volume inside the "+" shown in Figure 16. Assume that both cylinders have radius 2 inches and length 12 inches. Hint: The volume is equal to the volume of the first cylinder plus the volume of the second cylinder minus the volume of the region common to both. Use the result of Problem 27.

## Hint

Each cylinder has volume $\pi(2^2)(12) = 48\pi$, and the common region is eight octants, each $\frac23 r^3 = \frac{16}{3}$ for $r = 2$.

## Solution

Each cylinder has volume $\pi r^2L = \pi\cdot 4\cdot 12 = 48\pi$. The common region is eight octants (Problem 27), each of volume $\int_0^{r}(r^2-z^2)dz = \frac{2r^3}{3} = \frac{16}{3}$, so the common volume is $\frac{128}{3}$. Hence
$$V = 48\pi+48\pi-\frac{128}{3} = \boxed{96\pi-\frac{128}{3}}\approx 258.9\text{ in}^3.$$

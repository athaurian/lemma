---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q17"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 17
question_label: "13.4 Exercise 17"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q17.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 704)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 13-18, an iterated integral in polar coordinates is given. Sketch the region whose area is given by the iterated integral and evaluate the integral, thereby finding the area of the region.

$$\int_0^{\pi}\int_0^{\sin\theta} r\,dr\,d\theta$$

## Hint

$r=\sin\theta$ is the circle of radius $\frac{1}{2}$ centered at $(0,\frac{1}{2})$. The limits describe its upper half.

## Solution

The region is the upper half of the disk bounded by $r=\sin\theta$, a disk of radius $\frac{1}{2}$ centered at $(0,\frac{1}{2})$. $$\int_0^{\pi}\int_0^{\sin\theta} r\,dr\,d\theta = \frac{1}{2}\int_0^{\pi}\sin^2\theta\,d\theta = \frac{1}{2}\cdot\frac{\pi}{2} = \boxed{\frac{\pi}{4}}$$

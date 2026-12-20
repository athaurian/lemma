---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q16"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 16
question_label: "13.4 Exercise 16"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q16.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 704)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 13-18, an iterated integral in polar coordinates is given. Sketch the region whose area is given by the iterated integral and evaluate the integral, thereby finding the area of the region.

$$\int_0^{\pi/2}\int_0^{\cos\theta} r\,dr\,d\theta$$

## Hint

$r=\cos\theta$ is the circle of radius $\frac{1}{2}$ centered at $(\frac{1}{2},0)$. The limits describe its right half.

## Solution

The region is the right half of the disk bounded by $r=\cos\theta$, a disk of radius $\frac{1}{2}$ centered at $(\frac{1}{2},0)$. $$\int_0^{\pi/2}\int_0^{\cos\theta} r\,dr\,d\theta = \frac{1}{2}\int_0^{\pi/2}\cos^2\theta\,d\theta = \frac{1}{2}\cdot\frac{\pi}{4} = \boxed{\frac{\pi}{8}}$$

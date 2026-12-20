---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q38"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 38
question_label: "13.4 Exercise 38"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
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

Recall the formula $A=\frac{1}{2}r^2\theta$ for the area of the sector of a circle of radius $r$ and central angle $\theta$ radians (Section 10.7). Use this to obtain the formula

$$A = \frac{r_1+r_2}{2}(r_2-r_1)(\theta_2-\theta_1)$$

for the area of the polar rectangle $\{(r,\theta): r_1\le r\le r_2,\ \theta_1\le\theta\le\theta_2\}$.

## Hint

The polar rectangle is the sector of radius $r_2$ minus the sector of radius $r_1$, both with angle $\theta_2-\theta_1$.

## Solution

The polar rectangle is the part of the sector of radius $r_2$ and angle $\theta_2-\theta_1$ that lies outside the sector of radius $r_1$ and the same angle. By the sector formula its area is $$A = \frac{1}{2}r_2^2(\theta_2-\theta_1)-\frac{1}{2}r_1^2(\theta_2-\theta_1) = \frac{1}{2}(r_2^2-r_1^2)(\theta_2-\theta_1) = \frac{r_1+r_2}{2}(r_2-r_1)(\theta_2-\theta_1).$$

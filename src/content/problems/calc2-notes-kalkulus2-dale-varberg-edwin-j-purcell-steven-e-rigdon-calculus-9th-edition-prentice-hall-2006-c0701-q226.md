---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q226"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 3
question_label: "13.10 Sample Test Problem 3"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q226.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-4, evaluate each integral.
$$\int_0^{\pi/2}\int_0^{2\sin\theta} r\cos\theta\,dr\,d\theta$$

## Hint

Integrate in $r$ first, then use $\int\sin^2\theta\cos\theta\,d\theta = \frac{\sin^3\theta}{3}$.

## Solution

$$\int_0^{\pi/2}\int_0^{2\sin\theta} r\cos\theta\,dr\,d\theta = \int_0^{\pi/2}\cos\theta\left[\frac{r^2}{2}\right]_0^{2\sin\theta}d\theta = 2\int_0^{\pi/2}\sin^2\theta\cos\theta\,d\theta = 2\left[\frac{\sin^3\theta}{3}\right]_0^{\pi/2} = \boxed{\frac{2}{3}}$$

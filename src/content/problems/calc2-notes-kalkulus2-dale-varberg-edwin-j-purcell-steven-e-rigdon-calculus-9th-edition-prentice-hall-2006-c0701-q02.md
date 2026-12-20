---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q02"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 2
question_label: "13.4 Exercise 2"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q02.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 703)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-6, evaluate the iterated integrals.

$$\int_0^{\pi/2}\int_0^{\sin\theta} r\,dr\,d\theta$$

## Hint

The inner integral gives $\frac{1}{2}\sin^2\theta$. Then use $\int_0^{\pi/2}\sin^2\theta\,d\theta=\frac{\pi}{4}$.

## Solution

$$\int_0^{\pi/2}\int_0^{\sin\theta} r\,dr\,d\theta = \int_0^{\pi/2}\frac{\sin^2\theta}{2}\,d\theta = \frac{1}{2}\cdot\frac{\pi}{4} = \boxed{\frac{\pi}{8}}$$

---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q141"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 37
question_label: "13.7 Exercise 37"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q141.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 721)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the center of mass of the homogeneous solid in Figure 8.

## Hint

Divide the first moments by $V=4$.

## Solution

With $V=4$ and the solid of Problem 33, $$\bar z = \frac{1}{4}\int_0^1\int_0^1\int_0^{6-2x-2z}z\,dy\,dz\,dx = \frac{11/6}{4} = \frac{11}{24}, \qquad \bar x = \frac{1}{4}\int_0^1\int_0^1\int_0^{6-2x-2z}x\,dy\,dz\,dx = \frac{11/6}{4} = \frac{11}{24}.$$ $$\bar y = \frac{1}{4}\int_0^1\int_0^1\frac{(6-2x-2z)^2}{2}\,dz\,dx = \frac{1}{4}\cdot\frac{25}{3} = \frac{25}{12}.$$ The center of mass is $\boxed{\left(\frac{11}{24},\frac{25}{12},\frac{11}{24}\right)}$.

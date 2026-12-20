---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q107"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 3
question_label: "13.7 Exercise 3"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q107.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 720)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-10, evaluate the iterated integrals.

$$\int_1^4\int_{-1}^2\int_0^{y+2z} dx\,dy\,dz$$

## Hint

The inner integral is $y+2z$.

## Solution

$$\int_1^4\int_{-1}^2(y+2z)\,dy\,dz = \int_1^4\left[\frac{y^2}{2}+2zy\right]_{-1}^{2}dz = \int_1^4\left(\frac{3}{2}+6z\right)dz = \boxed{\frac{99}{2}}$$

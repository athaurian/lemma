---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q108"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 4
question_label: "13.7 Exercise 4"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q108.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 720)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-10, evaluate the iterated integrals.

$$\int_0^5\int_{-1}^4\int_{-2}^1 6xy^2z^3\,dx\,dy\,dz$$

## Hint

The integrand is a product, so the triple integral is the product of three single integrals.

## Solution

$$\int_0^5\int_{-1}^4\int_{-2}^1 6xy^2z^3\,dx\,dy\,dz = 6\left(\int_{-2}^1 x\,dx\right)\left(\int_{-1}^4 y^2\,dy\right)\left(\int_0^5 z^3\,dz\right)$$ $$= 6\cdot\left(-\frac{3}{2}\right)\cdot\frac{65}{3}\cdot\frac{625}{4} = \boxed{-\frac{121875}{4}}$$

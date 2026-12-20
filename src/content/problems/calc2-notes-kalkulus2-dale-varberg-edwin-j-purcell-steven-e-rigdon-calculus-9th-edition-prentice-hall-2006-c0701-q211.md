---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q211"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 5
question_label: "13.10 Concepts Test 5"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "T"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q211.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int_1^2\int_0^2 \sin^2(x/y)\,dx\,dy \le 2$$

## Hint

Bound the integrand by $1$ and compute the area of the rectangle of integration.

## Solution

The region is the rectangle $0\le x\le 2$, $1\le y\le 2$ of area $2$. Since $0\le\sin^2(x/y)\le 1$,
$$\int_1^2\int_0^2 \sin^2(x/y)\,dx\,dy \le \int_1^2\int_0^2 1\,dx\,dy = 2.$$
The assertion is **true**.

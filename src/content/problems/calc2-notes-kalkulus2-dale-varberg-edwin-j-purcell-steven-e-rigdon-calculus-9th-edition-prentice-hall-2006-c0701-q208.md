---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q208"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 2
question_label: "13.10 Concepts Test 2"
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
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q208.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int_0^1\int_0^x f(x,y)\,dy\,dx = \int_0^1\int_0^y f(x,y)\,dx\,dy$$

## Hint

Sketch both regions of integration. Both integrals run over the triangle $0\le y\le x\le 1$.

## Solution

The left side integrates over the triangle $0\le y\le x\le 1$, since for each $x\in[0,1]$ the inner variable runs from $0$ to $x$. The right side describes the same triangle: for each $y\in[0,1]$ the inner variable $x$ runs from $y$ to $1$. Fubini's Theorem then gives equality. The assertion is **true**.

---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q565"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 3
question_label: "7.7 Sample Test Problem 3"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q565.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 429)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-42, evaluate each integral.

$$\int_0^{\pi/2} e^{\cos x}\sin x\,dx$$

## Hint

Substitute $u = \cos x$.

## Solution

Let $u = \cos x$, so $du = -\sin x\,dx$. Then

$$\int_0^{\pi/2} e^{\cos x}\sin x\,dx = \int_1^0 -e^u\,du = \Big[e^u\Big]_0^1 = \boxed{e-1}$$

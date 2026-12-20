---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q372"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 372
question_label: "13.3 Exercise 27"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q372.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-32, sketch the indicated solid. Then find its volume by an iterated integration.

27. Solid in the first octant bounded by the cylinder $y=x^{2}$ and the planes $x=0$, $z=0$, and $y+z=1$

## Hint

For $0\le x\le 1$, $x^{2}\le y\le 1$ and $0\le z\le 1-y$.

## Solution

The solid consists of the points with $z$ between $0$ and $1-y$, where $y$ runs from $x^{2}$ to $1$ and $x$ runs from $0$ to $1$. Hence
$$V=\int_{0}^{1}\int_{x^{2}}^{1}(1-y)\,dy\,dx=\int_{0}^{1}\frac{(1-x^{2})^{2}}{2}dx=\frac{1}{2}\left(1-\frac{2}{3}+\frac{1}{5}\right)=\frac{4}{15}.$$

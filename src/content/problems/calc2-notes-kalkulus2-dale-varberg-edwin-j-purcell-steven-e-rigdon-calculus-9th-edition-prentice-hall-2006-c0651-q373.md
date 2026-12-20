---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q373"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 373
question_label: "13.3 Exercise 28"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q373.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 699)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-32, sketch the indicated solid. Then find its volume by an iterated integration.

28. Solid bounded by the parabolic cylinder $x^{2}=4y$ and the planes $z=0$ and $5y+9z-45=0$

## Hint

Here $0\le y\le 9$, $-2\sqrt{y}\le x\le 2\sqrt{y}$, and $0\le z\le(45-5y)/9$.

## Solution

The cylinder is $y=x^{2}/4$, that is $|x|\le 2\sqrt{y}$, with $0\le y\le 9$ from $5y+9z-45=0$. Thus
$$V=\int_{0}^{9}\int_{-2\sqrt{y}}^{2\sqrt{y}}\frac{45-5y}{9}\,dx\,dy=\int_{0}^{9}\frac{45-5y}{9}\cdot 4\sqrt{y}\,dy=\frac{4}{9}\left[30y^{3/2}-2y^{5/2}\right]_{0}^{9}=144.$$

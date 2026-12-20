---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q128"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 24
question_label: "13.7 Exercise 24"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q128.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 721)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 21-28, use triple iterated integrals to find the indicated quantities.

Volume of the solid bounded by the cylinder $y=x^2+2$ and the planes $y=4$, $z=0$, and $3y-4z=0$

## Hint

The projection is $-\sqrt2\le x\le\sqrt2$ with $x^2+2\le y\le 4$, and $0\le z\le\frac{3y}{4}$.

## Solution

Here $x^2+2\le y\le 4$ gives $|x|\le\sqrt 2$, and $0\le z\le\frac{3y}{4}$: $$V = \int_{-\sqrt2}^{\sqrt2}\int_{x^2+2}^{4}\frac{3y}{4}\,dy\,dx = \frac{3}{8}\int_{-\sqrt2}^{\sqrt2}\left[16-(x^2+2)^2\right]dx = \frac{3}{8}\int_{-\sqrt2}^{\sqrt2}(12-4x^2-x^4)\,dx$$ $$= \frac{3}{4}\left(12\sqrt 2-\frac{8\sqrt2}{3}-\frac{4\sqrt2}{5}\right) = \boxed{\frac{32\sqrt2}{5}}$$

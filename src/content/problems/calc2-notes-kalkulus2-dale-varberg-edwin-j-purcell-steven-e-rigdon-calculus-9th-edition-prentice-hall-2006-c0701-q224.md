---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q224"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 1
question_label: "13.10 Sample Test Problem 1"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q224.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-4, evaluate each integral.
$$\int_0^1\int_x^{\sqrt{x}} xy\,dy\,dx$$

## Hint

For fixed $x$, integrate $xy$ in $y$ from $x$ to $\sqrt{x}$.

## Solution

$$\int_0^1\int_x^{\sqrt{x}} xy\,dy\,dx = \int_0^1 x\left[\frac{y^2}{2}\right]_x^{\sqrt{x}}dx = \frac{1}{2}\int_0^1 x(x-x^2)\,dx = \frac{1}{2}\left(\frac{1}{3}-\frac{1}{4}\right) = \boxed{\frac{1}{24}}$$

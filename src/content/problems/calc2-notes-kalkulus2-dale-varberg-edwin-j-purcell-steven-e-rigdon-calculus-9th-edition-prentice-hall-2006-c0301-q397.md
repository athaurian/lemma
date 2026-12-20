---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q397"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.3, Problem Set 6.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps63"
question_number: 44
question_label: "44"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q397.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 350)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 37-44, find each integral.

$\int_1^2 \frac{e^{3/x}}{x^2}\,dx$

## Hint

Substitute $u = 3/x$ and change the limits.

## Solution

Let $u = \frac{3}{x}$. Then $du = -\frac{3}{x^2}\,dx$, so $\frac{dx}{x^2} = -\frac{1}{3}du$. When $x = 1$, $u = 3$, and when $x = 2$, $u = \frac{3}{2}$. Hence
$$\int_1^2 \frac{e^{3/x}}{x^2}\,dx = -\frac{1}{3}\int_3^{3/2} e^u\,du = \frac{1}{3}\int_{3/2}^{3} e^u\,du = \frac{1}{3}\left(e^3 - e^{3/2}\right).$$

$$\boxed{\frac{e^3 - e^{3/2}}{3}}$$


---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q742"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 42
question_label: "8.1 Exercise 42"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 437)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Use the concept of the linear approximation to a function (Section 2.9) to explain the geometric interpretation of l'Hôpital's Rule in the marginal box next to Theorem A.

## Hint

Near $x=a$, $f(x)\approx f(a)+f'(a)(x-a)$ and $g(x)\approx g(a)+g'(a)(x-a)$.

## Solution

The linear approximation of a differentiable function near $a$ is

$$f(x)\approx f(a)+f'(a)(x-a),\qquad g(x)\approx g(a)+g'(a)(x-a).$$

When $f(a)=g(a)=0$, these reduce to $f(x)\approx f'(a)(x-a)$ and $g(x)\approx g'(a)(x-a)$, so for $x$ near $a$,

$$\frac{f(x)}{g(x)}\approx\frac{f'(a)(x-a)}{g'(a)(x-a)}=\frac{f'(a)}{g'(a)}.$$

Geometrically, the graphs of $f$ and $g$ both pass through $(a,0)$ and near $a$ are almost their tangent lines. The quotient $f(x)/g(x)$ compares the heights of the two graphs above the same $x$, which is the same as comparing the heights of the two tangent lines, and that ratio approaches the ratio of the slopes $f'(a)/g'(a)$. Thus l'Hôpital's Rule says that the limit of a $0/0$ quotient is the ratio of the tangent-line slopes at the point where both curves cross the $x$-axis.

$$\boxed{\lim_{x\to a}\frac{f(x)}{g(x)}=\frac{f'(a)}{g'(a)}}$$
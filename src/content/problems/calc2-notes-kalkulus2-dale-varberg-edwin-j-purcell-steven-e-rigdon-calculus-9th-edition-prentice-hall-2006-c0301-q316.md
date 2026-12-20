---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q316"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 345)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 7-14, show that $f$ has an inverse by showing that it is strictly monotonic (see Example 1).

$$f(x) = \cot x = \frac{\cos x}{\sin x}, \quad 0 < x < \frac{\pi}{2}$$

## Hint

Differentiate the quotient, or use the known derivative of $\cot$, and check its sign on $(0, \pi/2)$.

## Solution

Differentiate:
$$f'(x) = -\csc^2 x = -\frac{1}{\sin^2 x}.$$
For every $x$ in $(0, \pi/2)$ the squared sine is positive, so $f'(x) < 0$. Hence $f$ is strictly decreasing on $(0, \pi/2)$, where $\cot x$ falls from $+\infty$ to $0$.

A strictly monotonic function is one-to-one, so $f$ has an inverse (it is $\operatorname{arccot}$ on $(0, \infty)$).

$$\boxed{f(x) = \cot x \text{ is strictly decreasing on } (0,\pi/2), \text{ so it is invertible.}}$$

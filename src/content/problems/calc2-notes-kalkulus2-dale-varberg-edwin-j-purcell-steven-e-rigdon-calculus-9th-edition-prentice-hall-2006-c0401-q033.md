---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q033"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 80
question_label: "7.2 Exercise 80"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 402)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Using Problem 79 and replacing $f$ by $f'$, show that

$$
\begin{aligned}
f(b) - f(a) &= \int_a^b f'(x)\,dx \\
&= f'(b)(b-a) - \int_a^b (x-a)f''(x)\,dx \\
&= f'(a)(b-a) - \int_a^b (x-b)f''(x)\,dx
\end{aligned}
$$

## Hint

Apply both forms of Problem 79 with $f$ replaced by $f'$, and use the Fundamental Theorem of Calculus for the first equality.

## Solution

By the Fundamental Theorem of Calculus, $f(b) - f(a) = \int_a^b f'(x)\,dx$.

Now apply Problem 79 with $f$ replaced by $f'$. The second form, with $v = x - a$, gives

$$\int_a^b f'(x)\,dx = [(x-a)f'(x)]_a^b - \int_a^b (x-a)f''(x)\,dx = f'(b)(b-a) - \int_a^b (x-a)f''(x)\,dx.$$

Applying Problem 79 again with $v = x - b$,

$$\int_a^b f'(x)\,dx = [(x-b)f'(x)]_a^b - \int_a^b (x-b)f''(x)\,dx = f'(a)(b-a) - \int_a^b (x-b)f''(x)\,dx,$$

since $(b-b)f'(b) = 0$ and $(a-b)f'(a) = -(b-a)f'(a)$.

$$\boxed{f(b) - f(a) = \int_a^b f'(x)\,dx = f'(b)(b-a) - \int_a^b (x-a)f''(x)\,dx = f'(a)(b-a) - \int_a^b (x-b)f''(x)\,dx}$$


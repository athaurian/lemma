---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q28"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 64
question_label: "4.3 Exercise 64"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 243)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that $f'$ is integrable and $|f'(x)| \le M$ for all $x$. Prove that $|f(x)| \le |f(a)| + M|x - a|$ for every $a$.

## Hint

Write $f(x) - f(a) = \int_a^x f'(t)\,dt$ (or $f(a) - f(x) = \int_x^a f'$ when $x < a$) and bound the integral with the triangle inequality for integrals.

## Solution

Fix $a$ and $x$. Since $f$ is differentiable, it is continuous, and $f'$ is integrable, so the Second Fundamental Theorem gives
$$f(x) - f(a) = \int_a^x f'(t)\,dt \quad (x \ge a), \qquad f(a) - f(x) = \int_x^a f'(t)\,dt \quad (x < a).$$
Using $\left|\int_p^q h\right| \le \left|\int_p^q |h|\right| = \int_p^q |h|$ for $p \le q$ (Problem 63) and $|f'(t)| \le M$,
$$|f(x) - f(a)| \le \left|\int_a^x |f'(t)|\,dt\right| \le M|x - a|$$
in both cases, since the interval between $a$ and $x$ has length $|x - a|$. Therefore, by the triangle inequality,
$$|f(x)| = |f(a) + (f(x) - f(a))| \le |f(a)| + |f(x) - f(a)| \le |f(a)| + M|x - a|. \qquad \blacksquare$$

---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q148
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 48
question_label: '48'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 363 / book p. 354)
has_diagram: false
---
## Problem

Let \(E\) be a differentiable function satisfying \(E(u+v) = E(u)E(v)\) for all \(u\) and \(v\). Find a formula for \(E(x)\). Hint: First find \(E'(x)\).

## Hint

Differentiate the functional equation with respect to $v$, set $v = 0$, and solve the resulting differential equation.

## Solution

Set $u = v = 0$: $E(0) = E(0)^2$, so $E(0) = 0$ or $E(0) = 1$.

If $E(0) = 0$, then $E(x) = E(x + 0) = E(x)E(0) = 0$ for all $x$, so $E \equiv 0$.

Otherwise $E(0) = 1$. Differentiate $E(u+v) = E(u)E(v)$ with respect to $v$:
$$E'(u+v) = E(u)E'(v).$$
Setting $v = 0$ gives
$$E'(u) = E(u)E'(0) = cE(u), \qquad c = E'(0).$$
This is the exponential differential equation, so
$$E(u) = E(0)e^{cu} = e^{cx}.$$
Hence $E(x) = e^{cx}$ for some constant $c$, or $E \equiv 0$.

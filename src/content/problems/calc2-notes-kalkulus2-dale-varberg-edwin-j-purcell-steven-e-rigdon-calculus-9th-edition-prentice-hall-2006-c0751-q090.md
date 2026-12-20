---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q090"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps145"
question_number: 29
question_label: "14.5 Exercise 29"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q090.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 773)"
rubric_files: []
has_diagram: false
---

## Problem

Let $G$ be the sphere $x^2 + y^2 + z^2 = a^2$. Evaluate each of the following.
(a) $\iint_G z\,dS$ (b) $\iint_G \dfrac{x + y^3 + \sin z}{1 + z^4}\,dS$ (c) $\iint_G (x^2 + y^2 + z^2)\,dS$ (d) $\iint_G x^2\,dS$ (e) $\iint_G (x^2 + y^2)\,dS$
Hint: Use symmetry properties to make this a trivial problem.

## Hint

Each of $x$, $y$, $z$ is odd on the symmetric sphere. Also $\iint_G x^2\,dS = \iint_G y^2\,dS = \iint_G z^2\,dS$.

## Solution

The sphere is symmetric under $x \mapsto -x$ (and the same for $y$, $z$), and its area is $4\pi a^2$.

(a) $z$ is odd in $z$, so $\iint_G z\,dS = 0$.

(b) Each of $x$, $y^3$, $\sin z$ is odd in its own variable, and $1 + z^4$ is unchanged by $z \mapsto -z$, so the integral is $0$.

(c) On $G$, $x^2 + y^2 + z^2 = a^2$, so $\iint_G a^2\,dS = 4\pi a^4$.

(d) By symmetry, $\iint x^2 = \iint y^2 = \iint z^2$, and their sum is $4\pi a^4$. Hence $\iint_G x^2\,dS = \frac{4\pi a^4}{3}$.

(e) $\iint_G (x^2 + y^2)\,dS = 2\cdot\frac{4\pi a^4}{3} = \frac{8\pi a^4}{3}$.

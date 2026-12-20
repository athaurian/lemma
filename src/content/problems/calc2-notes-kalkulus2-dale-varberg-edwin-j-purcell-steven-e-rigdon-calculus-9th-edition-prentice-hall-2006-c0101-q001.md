---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q001
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Review and Preview Problems"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-review
question_number: 1
question_label: '1'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q001.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 101 / book p. 92)"
has_diagram: false
---

## Problem

Let $f(x) = x^2$. Find and simplify each of the following.

(a) $f(2)$
(b) $f(2.1)$
(c) $f(2.1) - f(2)$
(d) $\dfrac{f(2.1) - f(2)}{2.1 - 2}$
(e) $f(a + h)$
(f) $f(a + h) - f(a)$
(g) $\dfrac{f(a + h) - f(a)}{(a + h) - a}$
(h) $\lim_{h \to 0} \dfrac{f(a + h) - f(a)}{(a + h) - a}$

## Hint

Evaluate the function at each input, and expand $(a + h)^2$ before simplifying the difference quotients.

## Solution

With $f(x) = x^2$:

(a) $f(2) = 2^2 = 4$.

(b) $f(2.1) = (2.1)^2 = 4.41$.

(c) $f(2.1) - f(2) = 4.41 - 4 = 0.41$.

(d) $\dfrac{f(2.1) - f(2)}{2.1 - 2} = \dfrac{0.41}{0.1} = 4.1$.

(e) $f(a + h) = (a + h)^2 = a^2 + 2ah + h^2$.

(f) $f(a + h) - f(a) = (a^2 + 2ah + h^2) - a^2 = 2ah + h^2 = h(2a + h)$.

(g) $\dfrac{f(a + h) - f(a)}{(a + h) - a} = \dfrac{h(2a + h)}{h} = 2a + h$ for $h \neq 0$.

(h) $\lim_{h \to 0} \dfrac{f(a + h) - f(a)}{(a + h) - a} = \lim_{h \to 0}(2a + h) = 2a$.

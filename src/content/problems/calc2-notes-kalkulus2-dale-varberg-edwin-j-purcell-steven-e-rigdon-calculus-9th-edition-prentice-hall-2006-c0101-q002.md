---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q002
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: "Varberg Calculus 9e - Review and Preview Problems"
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-review
question_number: 2
question_label: '2'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q002.py
rubric_files: []
source_files:
- "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 101 / book p. 92)"
references:
- kind: problem
  label: "Problem 1"
  id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0101-q001
has_diagram: false
---

## Problem

Repeat (a) through (h) of Problem 1 for the function $f(x) = 1/x$.

## Hint

Write each difference quotient as a single fraction, cancel the common factor $h$, then let $h \to 0$.

## Solution

With $f(x) = 1/x$:

(a) $f(2) = \dfrac{1}{2}$.

(b) $f(2.1) = \dfrac{1}{2.1} = \dfrac{10}{21}$.

(c) $f(2.1) - f(2) = \dfrac{10}{21} - \dfrac{1}{2} = \dfrac{20 - 21}{42} = -\dfrac{1}{42}$.

(d) $\dfrac{f(2.1) - f(2)}{2.1 - 2} = \dfrac{-1/42}{1/10} = -\dfrac{10}{42} = -\dfrac{5}{21}$.

(e) $f(a + h) = \dfrac{1}{a + h}$.

(f) $f(a + h) - f(a) = \dfrac{1}{a + h} - \dfrac{1}{a} = \dfrac{a - (a + h)}{a(a + h)} = -\dfrac{h}{a(a + h)}$.

(g) $\dfrac{f(a + h) - f(a)}{(a + h) - a} = \dfrac{-h/[a(a + h)]}{h} = -\dfrac{1}{a(a + h)}$ for $h \neq 0$.

(h) $\lim_{h \to 0} \dfrac{f(a + h) - f(a)}{(a + h) - a} = \lim_{h \to 0}\left(-\dfrac{1}{a(a + h)}\right) = -\dfrac{1}{a^2}$.

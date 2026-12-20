---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q332"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.6"
paper_slug: "varberg-calculus-9e-ps06"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q332.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 48)"
rubric_files: []
has_diagram: false
---

## Problem

For $\Phi(u) = u^3 + 1$ and $\Psi(v) = 1/v$, find each value.

(a) $(\Phi + \Psi)(t)$
(b) $(\Phi \cdot \Psi)(r)$
(c) $(\Psi \circ \Phi)(r)$
(d) $\Phi^3(z)$
(e) $(\Phi - \Psi)(5t)$
(f) $((\Phi - \Psi) \circ \Psi)(t)$

## Hint

Use the definitions of sum, product, and composition of functions. Remember that $\Phi^3(z) = [\Phi(z)]^3$.

## Solution

(a) $(\Phi + \Psi)(t) = \Phi(t) + \Psi(t) = t^3 + 1 + \dfrac{1}{t}$.

(b) $(\Phi \cdot \Psi)(r) = \Phi(r)\,\Psi(r) = (r^3 + 1)\dfrac{1}{r} = \dfrac{r^3 + 1}{r}$.

(c) $(\Psi \circ \Phi)(r) = \Psi(\Phi(r)) = \Psi(r^3 + 1) = \dfrac{1}{r^3 + 1}$.

(d) $\Phi^3(z) = [\Phi(z)]^3 = (z^3 + 1)^3$.

(e) $(\Phi - \Psi)(5t) = \Phi(5t) - \Psi(5t) = (125t^3 + 1) - \dfrac{1}{5t}$.

(f) $((\Phi - \Psi) \circ \Psi)(t) = (\Phi - \Psi)(\Psi(t)) = \Phi(1/t) - \Psi(1/t) = \left(\dfrac{1}{t^3} + 1\right) - t = \dfrac{1}{t^3} + 1 - t$.

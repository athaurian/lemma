---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q159"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 53
question_label: "4.5 Exercise 53"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 259)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Assuming that $u$ and $v$ can be integrated over the interval $[a,b]$ and that the average values over the interval are denoted by $\bar u$ and $\bar v$, prove or disprove that

(a) $\bar u+\bar v = \overline{u+v}$;

(b) $k\bar u = \overline{ku}$, where $k$ is any constant;

(c) if $u\le v$ then $\bar u\le\bar v$.

## Hint

Write each average as $\frac{1}{b-a}\int$ and use linearity or monotonicity of the integral.

## Solution

All three are **true**. Let $\Delta = b-a$.

(a) $\bar u+\bar v = \frac1\Delta\int u+\frac1\Delta\int v = \frac1\Delta\int(u+v) = \overline{u+v}$.

(b) $k\bar u = k\cdot\frac1\Delta\int u = \frac1\Delta\int ku = \overline{ku}$.

(c) If $u\le v$ then $\int_a^b u\le\int_a^b v$ (Comparison Property), and dividing by $\Delta>0$ gives $\bar u\le\bar v$. $\blacksquare$

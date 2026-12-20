---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q136
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 36
question_label: '36'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q136.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 363 / book p. 354)
has_diagram: false
---
## Problem

Find each of the following limits.

(a) $\lim_{x\to 0}(1+x)^{1000}$

(b) $\lim_{x\to 0}(1)^{1/x}$

(c) $\lim_{x\to 0^{+}}(1+\varepsilon)^{1/x}$, $\varepsilon > 0$

(d) $\lim_{x\to 0^{-}}(1+\varepsilon)^{1/x}$, $\varepsilon > 0$

(e) $\lim_{x\to 0}(1+x)^{1/x}$

## Hint

These are all of the form $\lim (1 + \text{small})^{1/x}$, related to $e$. For (c) and (d) note $1/x \to +\infty$ from the right and $1/x \to -\infty$ from the left.

## Solution

(a) $\lim_{x\to 0}(1+x)^{1000} = 1^{1000} = 1$.

(b) $\lim_{x\to 0}(1)^{1/x} = 1$, since $1$ raised to any power is $1$.

(c) As $x \to 0^{+}$, $1/x \to +\infty$. Since $1 + \varepsilon > 1$,
$$\lim_{x\to 0^{+}}(1+\varepsilon)^{1/x} = +\infty.$$

(d) As $x \to 0^{-}$, $1/x \to -\infty$, so
$$\lim_{x\to 0^{-}}(1+\varepsilon)^{1/x} = 0.$$

(e) $\lim_{x\to 0}(1+x)^{1/x} = e$, the standard limit for $e$.

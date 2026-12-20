---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q440
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 18
question_label: '18'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q440.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

In each of the Problems 1-21, a function is defined and a closed interval is given. Decide whether the Mean Value Theorem applies to the given function on the given interval. If it does, find all possible values of $c$; if not, state the reason. In each problem, sketch the graph of the given function on the given interval.

$$f(x) = x + \frac{1}{x}; \quad \left[-1, \tfrac12\right]$$

## Hint

Where is $x + \frac1x$ undefined inside this interval?

## Solution

$f(x) = x + \frac1x$ is undefined at $x = 0 \in \left[-1, \tfrac12\right]$, so it is not continuous on the closed interval (vertical asymptote at $0$). The Mean Value Theorem does not apply.

Sketch: two branches with asymptote $x = 0$: on $[-1,0)$ the curve rises from $(-1,-2)$ to $-\infty$... careful: $f(x) \to -\infty$ as $x \to 0^-$ and $f\left(\tfrac12\right) = \tfrac52$ on the right branch, which comes from $+\infty$.

$$\boxed{\text{MVT does not apply: } f \text{ is not continuous at } x = 0}$$

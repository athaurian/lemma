---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q442
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.6
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps36
question_number: 20
question_label: '20'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q442.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 198 / book p. 189)
has_diagram: false
---

## Problem

In each of the Problems 1-21, a function is defined and a closed interval is given. Decide whether the Mean Value Theorem applies to the given function on the given interval. If it does, find all possible values of $c$; if not, state the reason. In each problem, sketch the graph of the given function on the given interval.

$$f(x) = [x]; \quad [1,2]$$

## Hint

$[x]$ denotes the greatest integer $\le x$. Check continuity at $x = 2$.

## Solution

$[x]$ is the greatest-integer (floor) function: on $[1,2)$ it equals $1$, while $[2] = 2$. Hence
$$\lim_{x \to 2^-} [x] = 1 \ne 2 = f(2),$$
so $f$ is not continuous on the closed interval $[1,2]$ (it jumps at $x=2$). The Mean Value Theorem does not apply.

Sketch: a horizontal segment at height $1$ from $x=1$ up to (but not including) $x=2$, with a dot at $(2,2)$.

$$\boxed{\text{MVT does not apply: } [x] \text{ is not continuous at } x = 2}$$

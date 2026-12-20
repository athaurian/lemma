---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q389"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 32
question_label: "4.3 Exercise 32"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q389.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 250)"
rubric_files: []
references:
  - kind: problem
    label: "Problem 8"
    id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q365"
has_diagram: false
has_illegible: false
---

## Problem

In Problems 27-32, find the interval(s) on which the graph of $y = f(x)$, $x \ge 0$, is (a) increasing and (b) concave up.

$f(x)$ is the accumulation function $A(x)$ in Problem 8.

## Hint

From Problem 8, $f'(x)$ is the triangle wave; $f' \ge 0$ and $f'' = \pm 1$.

## Solution

From Problem 8, $f'(x)$ is the triangle wave of period 2 (peaks 1 at odd integers, 0 at even integers), which is $\ge 0$. Hence $f$ is increasing on $(0,\infty)$ (strictly on each interval between even integers).

Also $f''(x) = f'(x)' = \pm 1$: it is $+1$ where the triangle wave is rising, i.e. on
$$(0,1), \quad (2,3), \quad (4,5), \quad \ldots$$
so these are exactly the intervals where $f$ is concave up.

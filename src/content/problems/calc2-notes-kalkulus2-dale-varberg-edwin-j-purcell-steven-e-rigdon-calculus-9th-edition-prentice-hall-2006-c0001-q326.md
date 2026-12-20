---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q326"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 47
question_label: "47"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q326.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 43)"
rubric_files: []
has_diagram: false
---

## Problem

Draw the graph of $f(x) = x^{3} - 5x^{2} + x + 8$ on the domain $[-2, 5]$.

(a) Determine the range of $f$.

(b) Where on this domain is $f(x) \ge 0$?

## Hint

Find the critical points from $f'(x) = 3x^{2} - 10x + 1 = 0$, evaluate $f$ there and at the endpoints, then locate the zeros of $f$.

## Solution

$f'(x) = 3x^{2} - 10x + 1$, which is zero at

$$x = \frac{10 \pm \sqrt{100 - 12}}{6} = \frac{5 \pm \sqrt{22}}{3} \approx 0.1032 \text{ or } 3.2301$$

The local maximum is $f(0.1032) \approx 8.0511$ and the local minimum is $f(3.2301) \approx -7.2362$. At the endpoints, $f(-2) = -22$ and $f(5) = 13$.

Graph: on $[-2, 5]$ the curve rises from $(-2, -22)$ to the local peak $(0.103, 8.051)$, falls to the local valley $(3.230, -7.236)$, and rises to $(5, 13)$.

(a) The smallest value is $-22$ at $x = -2$ and the largest is $13$ at $x = 5$, so the range is $[-22, 13]$.
(b) The zeros of $f$ are approximately $-1.0687$, $1.7223$, and $4.3465$. Testing the sign of $f$ on each interval gives

$$f(x) \ge 0 \iff x \in [-1.0687,\ 1.7223] \cup [4.3465,\ 5]$$

  approximately, since the sign of $f$ alternates at its zeros (for example $f(0) > 0$ while $f(2) < 0$).

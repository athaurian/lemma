---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q88"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 60
question_label: "4.4 Exercise 60"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 251)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Figure 5 shows the graph of a function $f$ that has a continuous third derivative. The dashed lines are tangent to the graph of $y = f(x)$ at the points $(0, 2)$ and $(4, 1)$. Based on what is shown, tell, if possible,
whether the following integrals are positive, negative, or zero.

(a) $\int_0^4 f(x)\,dx$

(b) $\int_0^4 f'(x)\,dx$

(c) $\int_0^4 f''(x)\,dx$

(d) $\int_0^4 f'''(x)\,dx$

## Hint

Again $\int f'' = f'(4) - f'(0)$, so compare the slopes of the two tangent lines, and remember that $f'''$ is not pinned down by them.

## Solution

**(a) Positive.** The graph stays above the $x$-axis on $[0,4]$ (its lowest dips are still positive), so the signed area is positive.

**(b) Negative.** $\int_0^4 f'(x)\,dx = f(4) - f(0) = 1 - 2 = -1$.

**(c) Positive.** $\int_0^4 f''(x)\,dx = f'(4) - f'(0)$. The tangent at $(0,2)$ falls steeply (it meets the $x$-axis near $x = 1$), so $f'(0) < 0$. The tangent at $(4,1)$ rises, so $f'(4) > 0$. The difference is positive.

**(d) Cannot be determined.** $\int_0^4 f'''(x)\,dx = f''(4) - f''(0)$, and the two tangents do not determine the curvature at the endpoints.

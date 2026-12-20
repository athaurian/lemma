---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q057"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 26
question_label: "14.4 Exercise 26"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q057.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 764)"
rubric_files: []
audit_notes:
  - "Problem 26(a) as printed ends (y1 + y0), but the edge integral is ½(x1 + x0)(y1 − y0), as part (b) also uses."
has_diagram: false
---

## Problem

**Area of a Polygon.** Let $V_0(x_0, y_0)$, $V_1(x_1, y_1)$, $\ldots$, $V_n(x_n, y_n)$, be the vertices of a simple polygon $P$, labeled counterclockwise and with $V_0 = V_n$. Show each of the following:
(a) $\int_C x\,dy = \frac{1}{2}(x_1 + x_0)(y_1 + y_0)$, where $C$ is the edge $V_0V_1$
(b) $\operatorname{Area}(P) = \sum_{i=1}^n \dfrac{x_i + x_{i-1}}{2}(y_i - y_{i-1})$
(c) The area of a polygon with vertices having integral coordinates is always a multiple of $\frac{1}{2}$.
(d) The formula in part (b) gives the correct answer for the polygon with vertices $(2, 0)$, $(2, -2)$, $(6, -2)$, $(6, 0)$, $(10, 4)$, and $(-2, 4)$.

## Hint

For (a) parametrize the edge linearly in $t$. For (b) sum (a) over all edges.

## Solution

(a) Parametrize the edge $V_0V_1$ by $x = x_0 + t(x_1 - x_0)$, $y = y_0 + t(y_1 - y_0)$, $0 \le t \le 1$. Then $dy = (y_1 - y_0)\,dt$ and
$$\int_C x\,dy = (y_1 - y_0)\int_0^1\left(x_0 + t(x_1 - x_0)\right)dt = \frac{1}{2}(x_1 + x_0)(y_1 - y_0).$$
Note the minus sign: the book prints $(y_1 + y_0)$, but the computation gives $y_1 - y_0$ (see part (b), which uses the minus sign).

(b) By Problem 21, $\operatorname{Area}(P) = \oint x\,dy$. Summing the result of (a) over the edges, with $V_0 = V_n$,
$$\operatorname{Area}(P) = \sum_{i=1}^n \frac{x_i + x_{i-1}}{2}(y_i - y_{i-1}).$$

(c) If all coordinates are integers, each factor $x_i + x_{i-1}$ and $y_i - y_{i-1}$ is an integer, so every term is half of an integer. Their sum is therefore a multiple of $\frac{1}{2}$.

(d) Applying (b) to $(2, 0)$, $(2, -2)$, $(6, -2)$, $(6, 0)$, $(10, 4)$, $(-2, 4)$:
$$\sum = (-4) + 0 + 12 + 32 + 0 + 0 = 40.$$
The shoelace formula confirms $\frac{1}{2}\left|\sum(x_iy_{i+1} - x_{i+1}y_i)\right| = 40$.

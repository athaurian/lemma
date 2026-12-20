---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q365"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.6"
paper_slug: "varberg-calculus-9e-ps06"
question_number: 36
question_label: "36"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q365.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 49)"
rubric_files: []
has_diagram: false
---

## Problem

Let $f_1(x) = x$, $f_2(x) = 1/x$, $f_3(x) = 1 - x$, $f_4(x) = 1/(1 - x)$, $f_5(x) = (x - 1)/x$, and $f_6(x) = x/(x - 1)$. Note that $f_3(f_4(x)) = f_3(1/(1 - x)) = 1 - 1/(1 - x) = x/(x - 1) = f_6(x)$; that is, $f_3 \circ f_4 = f_6$. In fact, the composition of any two of these functions is another one in the list. Fill in the composition table in Figure 11.

| $\circ$ | $f_1$ | $f_2$ | $f_3$ | $f_4$ | $f_5$ | $f_6$ |
| --- | --- | --- | --- | --- | --- | --- |
| $f_1$ |  |  |  |  |  |  |
| $f_2$ |  |  |  |  |  |  |
| $f_3$ |  |  |  | $f_6$ |  |  |
| $f_4$ |  |  |  |  |  |  |
| $f_5$ |  |  |  |  |  |  |
| $f_6$ |  |  |  |  |  |  |

Then use this table to find each of the following. From Problem 35, you know that the associative law holds.

(a) $f_3 \circ f_3 \circ f_3 \circ f_3 \circ f_3$
(b) $f_1 \circ f_2 \circ f_3 \circ f_4 \circ f_5 \circ f_6$
(c) $F$ if $F \circ f_6 = f_1$
(d) $G$ if $G \circ f_3 \circ f_6 = f_1$
(e) $H$ if $f_2 \circ f_5 \circ H = f_5$

## Hint

The entry in row $f_i$ and column $f_j$ of the table is $f_i \circ f_j$, that is $f_i(f_j(x))$. Use the table (or the associative law) to combine the products in (a)-(e) two factors at a time.

## Solution

Completing the table, with the entry in row $f_i$, column $f_j$ equal to $f_i \circ f_j$:

| $\circ$ | $f_1$ | $f_2$ | $f_3$ | $f_4$ | $f_5$ | $f_6$ |
| --- | --- | --- | --- | --- | --- | --- |
| $f_1$ | $f_1$ | $f_2$ | $f_3$ | $f_4$ | $f_5$ | $f_6$ |
| $f_2$ | $f_2$ | $f_1$ | $f_4$ | $f_3$ | $f_6$ | $f_5$ |
| $f_3$ | $f_3$ | $f_5$ | $f_1$ | $f_6$ | $f_2$ | $f_4$ |
| $f_4$ | $f_4$ | $f_6$ | $f_2$ | $f_5$ | $f_1$ | $f_3$ |
| $f_5$ | $f_5$ | $f_3$ | $f_6$ | $f_1$ | $f_4$ | $f_2$ |
| $f_6$ | $f_6$ | $f_4$ | $f_5$ | $f_2$ | $f_3$ | $f_1$ |

For example, $f_2 \circ f_3 = f_2(1 - x) = 1/(1 - x) = f_4$ and $f_4 \circ f_4 = 1/(1 - 1/(1 - x)) = (x - 1)/x = f_5$.

(a) $f_3 \circ f_3 = f_1$, so $f_3 \circ f_3 \circ f_3 \circ f_3 \circ f_3 = (f_3 \circ f_3)^2 \circ f_3 = f_1 \circ f_3 = f_3$.

(b) Combining from the right: $f_5 \circ f_6 = f_2$, $f_4 \circ f_2 = f_6$, $f_3 \circ f_6 = f_4$, $f_2 \circ f_4 = f_3$, $f_1 \circ f_3 = f_3$. So the product is $f_3$.

(c) Since $f_6 \circ f_6 = f_1$, $F = f_6$.

(d) Since $f_3 \circ f_6 = f_4$, the equation is $G \circ f_4 = f_1$, and $f_5 \circ f_4 = f_1$, so $G = f_5$.

(e) Since $f_2 \circ f_5 = f_6$, the equation is $f_6 \circ H = f_5$, and $f_6 \circ f_3 = f_5$, so $H = f_3$.

---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q320"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 6.2, Problem Set 6.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps62"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 345)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 7-14, show that $f$ has an inverse by showing that it is strictly monotonic (see Example 1).

$$f(r) = \int_r^1 \cos^4 t\,dt$$

## Hint

Differentiate with respect to the lower limit (the derivative picks up a minus sign), then check the sign of $\cos^4 r$.

## Solution

Rewrite $f(r) = -\int_1^r \cos^4 t\,dt$ and differentiate:
$$f'(r) = -\cos^4 r.$$
Since $\cos^4 r \ge 0$, we have $f'(r) \le 0$, with equality only where $\cos r = 0$.

To rule out flat intervals, take $r_1 < r_2$. Then
$$f(r_2) - f(r_1) = -\int_{r_1}^{r_2} \cos^4 t\,dt < 0,$$
because $\cos^4 t \ge 0$ and is positive except at isolated points, so its integral over an interval of positive length is positive.

Hence $f$ is strictly decreasing on $(-\infty, \infty)$. A strictly monotonic function is one-to-one, so $f$ has an inverse.

$$\boxed{f(r) = \int_r^1 \cos^4 t\,dt \text{ is strictly decreasing, so it is invertible.}}$$

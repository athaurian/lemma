---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q371
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.5
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps35
question_number: 5
question_label: '5'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q371.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 192 / book p. 183)
has_diagram: false
---

## Problem

In Problems 1-27, make an analysis as suggested in the summary above and then sketch the graph.

$$G(x) = (x-1)^4$$

## Hint

An even power has a flat minimum: $G'(x) = 4(x-1)^3$ changes from negative to positive at $x = 1$, while $G''(x) = 12(x-1)^2$ never changes sign.

## Solution

$G$ is a polynomial, so its domain is $(-\infty, \infty)$ with no asymptotes. Since $G(1+t) = t^4$ is even in $t$, the graph is symmetric about the line $x = 1$. The $y$-intercept is $G(0) = 1$ and the $x$-intercept is $x = 1$. $G(x) \to \infty$ at both ends.

$$G'(x) = 4(x-1)^3,$$

which is negative for $x < 1$ and positive for $x > 1$. So $G$ is decreasing on $(-\infty, 1)$ and increasing on $(1, \infty)$, with a local (in fact absolute) minimum $G(1) = 0$ at $x = 1$.

$$G''(x) = 12(x-1)^2 \ge 0,$$

so $G$ is concave up everywhere and there is no inflection point (although $G''(1) = 0$, the concavity does not change).

Sketch: a U-shaped curve, symmetric about $x = 1$, touching the $x$-axis at $(1,0)$ and rising steeply on both sides, passing through $(0,1)$.

$$\boxed{\text{minimum } (1,0), \text{ concave up on } (-\infty, \infty), \text{ no inflection point}}$$

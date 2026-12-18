---
id: "calc1-notes-varberg-calculus-c0329-q25"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.1"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 35
question_label: "6.1 Exercise 35"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q25.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 333)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Starting at $s = 0$ when $t = 0$, an object moves along a line so that its velocity at time $t$ is $v(t) = 2t - 4$ centimeters per second. How long will it take to get to $s = 12$? To travel a total distance of $12$ centimeters?

## Hint

$s(t) = t^2 - 4t$. The displacement equation gives the first time; for distance, account for the motion leftward on $[0,2]$ before moving right.

## Solution

$s(t) = \int_0^t (2u - 4)\,du = t^2 - 4t$.

To reach $s = 12$: $t^2 - 4t = 12$, so $(t-6)(t+2) = 0$ and $t = \boxed{6}$ s (the negative root is discarded).

For total distance: the object moves left from $t = 0$ to $t = 2$ (velocity negative), traveling $|s(2)| = 4$ cm, then moves right. For $t \ge 2$ the total distance traveled is
$$4 + (s(t) - s(2)) = 4 + (t^2 - 4t + 4) = t^2 - 4t + 8.$$
Setting this equal to $12$: $t^2 - 4t - 4 = 0$, so $t = \boxed{2 + 2\sqrt2} \approx 4.83$ s.

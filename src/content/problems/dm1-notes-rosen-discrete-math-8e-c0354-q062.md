---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q062"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 62
question_label: "62*"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 353)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that $n$ lines separate the plane into $(n^2 + n + 2)/2$ regions if no two of these lines are parallel and no three pass through a common point.

## Hint

Basis $n = 1$ gives 2 regions. The $k$th line added meets the previous $k-1$ lines in $k-1$ distinct points, is cut into $k$ segments, and each segment splits one existing region in two, adding $k$ regions.

## Solution

Let $R(n)$ be the number of regions and let $P(n)$ be the statement $R(n) = (n^2 + n + 2)/2$.

**Basis step ($n = 1$).** One line separates the plane into 2 regions and $(1 + 1 + 2)/2 = 2$.

**Inductive step.** Assume $P(k)$: $k$ lines in general position give $(k^2+k+2)/2$ regions. Add a $(k+1)$st line. It meets each of the $k$ existing lines exactly once, and no two of these $k$ intersection points coincide (no three lines pass through a common point), so the new line is divided into $k+1$ parts. Each part lies inside one existing region and splits it into two, so exactly $k+1$ new regions are created:
$$R(k+1) = R(k) + (k+1) = \frac{k^2+k+2}{2} + (k+1) = \frac{k^2 + 3k + 4}{2} = \frac{(k+1)^2 + (k+1) + 2}{2},$$
which is $P(k+1)$.

**Conclusion.** By mathematical induction, $n$ lines in general position separate the plane into $(n^2+n+2)/2$ regions.

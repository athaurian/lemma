---
id: "calc1-notes-varberg-calculus-c0318-q098"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals 5.7 - Sample Test Problems"
paper_slug: "varberg-calculus-5-7-sample-test"
question_number: 17
question_label: "17"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0318-q098.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 325)"
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

17. Let $P$ be a regular partition of the interval $[0,2]$ into four equal subintervals, and let $f(x)=x^2-1$. Write out the Riemann sum for $f$ on $P$, in which $x_i$ is the right end point of each subinterval of $P$, $i=1,2,3,4$. Find the value of this Riemann sum and make a sketch.

## Hint

The subintervals are $[0,0.5],[0.5,1],[1,1.5],[1.5,2]$; use their right endpoints.

## Solution

Here $\Delta x=0.5$ and the right endpoints are $0.5, 1, 1.5, 2$:

$$\sum_{i=1}^4 f(x_i)\Delta x = 0.5\left[(0.25-1)+(1-1)+(2.25-1)+(4-1)\right] = 0.5(-0.75+0+1.25+3) = \frac74 = \boxed{1.75}.$$

The sketch shows four rectangles of heights $-0.75, 0, 1.25, 3$ and width $0.5$ sitting on $[0,2]$ (the first below the axis), inscribed in the sense that each height is the value of $f$ at the right end of its subinterval. For comparison the exact integral is $\int_0^2(x^2-1)dx = \frac23$.

---
id: "calc1-notes-varberg-calculus-c0329-q140"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.5 - Work and Fluid Force"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 8
question_label: "6.5 Exercise 8"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q140.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 359)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: figure
    label: Figure 17
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 359

---

## Problem

Two similar springs $S_1$ and $S_2$, each $3$ feet long, are such that the force required to keep either of them stretched a distance of $s$ feet is $F = 6s$ pounds. One end of one spring is fastened to an end of the other, and the combination is stretched between the walls of a room $10$ feet wide (Figure 17). What work is done in moving the midpoint, $P$, $1$ foot to the right?

## Hint

The room is $10$ ft wide but the springs total $6$ ft, so each is initially stretched $2$ ft. Moving $P$ by $u$ changes the stretches to $2+u$ and $2-u$; integrate the net force $6(2+u) - 6(2-u) = 12u$.

## Solution

Initially the two springs together span $10$ ft but have natural length $6$ ft, so each is stretched $2$ ft. Let $P$ move $u$ feet to the right; then the left spring is stretched $2 + u$ and the right one $2 - u$. The force the mover must exert to the right balances the springs' pull:
$$F(u) = 6(2 + u) - 6(2 - u) = 12u.$$
Hence
$$W = \int_0^1 12u\,du = \left[6u^2\right]_0^1 = \boxed{6} \text{ ft-lb}.$$
Equivalently, the stored energy $\frac12\cdot 6\left[(2+u)^2 + (2-u)^2\right]$ increases from $24$ to $30$ ft-lb.

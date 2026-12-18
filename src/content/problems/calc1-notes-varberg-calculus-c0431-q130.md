---
id: "calc1-notes-varberg-calculus-c0431-q130"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 130
question_label: "Problem Set 8.3 #39"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q130.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 449)"
rubric_files: []
references: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Give an example of a region in the first quadrant that gives a solid of finite volume when revolved about the $x$-axis, but gives a solid of infinite volume when revolved about the $y$-axis.

## Hint

Try the region under $y=1/x^2$ for $x\ge 1$: the disk method about the $x$-axis and cylindrical shells about the $y$-axis give different power integrals.

## Solution

Take the region $R$ in the first quadrant bounded by $y=1/x^2$ and $y=0$ for $x\ge 1$.

About the $x$-axis (disks):

$$V_x=\pi\int_1^{\infty}\frac{dx}{x^4}=\frac{\pi}{3}<\infty.$$

About the $y$-axis (cylindrical shells):

$$V_y=2\pi\int_1^{\infty}x\cdot\frac{1}{x^2}\,dx=2\pi\int_1^{\infty}\frac{dx}{x}=\infty.$$

So $V_x$ is finite while $V_y$ is infinite.

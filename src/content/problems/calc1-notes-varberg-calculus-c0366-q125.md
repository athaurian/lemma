---
id: "calc1-notes-varberg-calculus-c0366-q125"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 23
question_label: "6.8 Sample Test 23"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 371)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: Problem 19
    id: calc1-notes-varberg-calculus-c0366-q121
  - kind: figure
    label: Figure 2
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 371

---

## Problem

The total surface area of the solid of Problem 19.

In Problems 18-23, write an expression involving integrals that represents the required concept. Refer to Figure 2, where $R$ is bounded by $y = f(x)$ above and $y = g(x)$ below for $a \le x \le b$.

## Hint

The surface is swept by the two curves, plus the annular ends at $x=a$ and $x=b$.

## Solution

$$S = \boxed{2\pi\int_a^b f(x)\sqrt{1+[f'(x)]^2}\,dx + 2\pi\int_a^b g(x)\sqrt{1+[g'(x)]^2}\,dx + \pi\left[f(a)^2-g(a)^2\right] + \pi\left[f(b)^2-g(b)^2\right]}.$$
The first two terms are the surfaces swept by the upper and lower curves; the last two are the flat annuli at the ends (zero if the curves meet there).

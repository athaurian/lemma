---
id: "calc1-notes-varberg-calculus-c0366-q124"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 22
question_label: "6.8 Sample Test 22"
points: null
language: "en"
topics:
  - "integral-applications"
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
  - kind: figure
    label: Figure 2
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 371

---

## Problem

The total length of the boundary of $R$.

In Problems 18-23, write an expression involving integrals that represents the required concept. Refer to Figure 2, where $R$ is bounded by $y = f(x)$ above and $y = g(x)$ below for $a \le x \le b$.

## Hint

The boundary consists of the two arcs plus the vertical segments at $x=a$ and $x=b$ (which vanish if the curves meet there).

## Solution

$$L = \boxed{\int_a^b \sqrt{1+[f'(x)]^2}\,dx + \int_a^b \sqrt{1+[g'(x)]^2}\,dx + [f(a)-g(a)] + [f(b)-g(b)]}.$$
If $f(a) = g(a)$ and $f(b) = g(b)$, the last two terms are zero.

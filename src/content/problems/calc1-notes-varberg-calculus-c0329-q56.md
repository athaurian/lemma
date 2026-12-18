---
id: "calc1-notes-varberg-calculus-c0329-q56"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 29
question_label: "6.2 Exercise 29"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q56.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 340)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: figure
    label: Figure 16
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 340

---

## Problem

Find the volume inside the  in Figure 16, assuming that both cylinders have radius $r$ and length $L$.

## Hint

Generalize Problem 28: $2\pi r^2 L - \frac{16}{3}r^3$.

## Solution

By the same inclusion-exclusion argument as Problem 28, each cylinder contributes $\pi r^2 L$ and the common Steinmetz region has volume $\frac{16}{3}r^3$:
$$V = 2\pi r^2 L - \frac{16}{3}r^3 = \boxed{r^2\left(2\pi L - \frac{16}{3}r\right)}.$$
For $r = 2$, $L = 12$ this gives $96\pi - \frac{128}{3}$, matching Problem 28.

---
id: "calc1-notes-varberg-calculus-c0329-q55"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 28
question_label: "6.2 Exercise 28"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q55.py"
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
  - kind: problem
    label: Problem 27
    id: calc1-notes-varberg-calculus-c0329-q54

---

## Problem

Find the volume inside the “+” shown in Figure 16. Assume that both cylinders have radius $2$ inches and length $12$ inches. Hint: The volume is equal to the volume of the first cylinder plus the volume of the second cylinder minus the volume of the region common to both. Use the result of Problem 27.

## Hint

Each cylinder has volume $\pi r^2 L$; the common region has volume $\frac{16}{3}r^3$ (eight octants of Problem 27).

## Solution

Each cylinder has volume $\pi r^2 L = \pi\cdot 4\cdot 12 = 48\pi$. The common region is the Steinmetz solid of Problem 27, with total volume $8\cdot\frac{2}{3}r^3 = \frac{16}{3}r^3 = \frac{16}{3}\cdot 8 = \frac{128}{3}$. Hence
$$V = 2\cdot 48\pi - \frac{128}{3} = \boxed{96\pi - \frac{128}{3}} \approx 259.0\ \text{in}^3.$$
(Including both full lengths and subtracting the double-counted common part is the inclusion-exclusion step in the hint.)

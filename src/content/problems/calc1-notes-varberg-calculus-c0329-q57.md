---
id: "calc1-notes-varberg-calculus-c0329-q57"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 30
question_label: "6.2 Exercise 30"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q57.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 340)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: figure
    label: Figure 17
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 340

---

## Problem

Find the volume inside the “T” in Figure 17, assuming that each cylinder has radius $r = 2$ inches and that the lengths are $L_1 = 12$ inches and $L_2 = 8$ inches.

## Hint

Sum both cylinder volumes and subtract the common Steinmetz part once.

## Solution

The two cylinders have volumes $\pi r^2 L_1$ and $\pi r^2 L_2$, and their intersection is again the Steinmetz solid of volume $\frac{16}{3}r^3$:
$$
V = \pi r^2(L_1 + L_2) - \frac{16}{3}r^3 = \pi\cdot 4\cdot 20 - \frac{128}{3}
= \boxed{80\pi - \frac{128}{3}} \approx 208.7\ \text{in}^3.
$$

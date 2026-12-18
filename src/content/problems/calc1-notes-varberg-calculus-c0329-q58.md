---
id: "calc1-notes-varberg-calculus-c0329-q58"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 31
question_label: "6.2 Exercise 31"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q58.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 340)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: Problem 30
    id: calc1-notes-varberg-calculus-c0329-q57

---

## Problem

Repeat Problem 30 for arbitrary $r$, $L_1$, and $L_2$.

## Hint

$V = \pi r^2(L_1 + L_2) - \frac{16}{3}r^3$.

## Solution

As in Problem 30, add the two cylinder volumes and subtract the common Steinmetz volume once:
$$V = \pi r^2 L_1 + \pi r^2 L_2 - \frac{16}{3}r^3 = \boxed{\pi r^2(L_1 + L_2) - \frac{16}{3}r^3}.$$
For $r = 2$, $L_1 = 12$, $L_2 = 8$ this gives $80\pi - \frac{128}{3}$, matching Problem 30.

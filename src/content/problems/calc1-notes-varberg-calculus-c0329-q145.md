---
id: "calc1-notes-varberg-calculus-c0329-q145"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.5 - Work and Fluid Force"
paper_slug: "calc1-notes-varberg-calculus-c0329"
question_number: 17
question_label: "6.5 Exercise 17"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0329-q145.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: Problem 16
    id: calc1-notes-varberg-calculus-c0329-q144

---

## Problem

Find the work done by the piston in Problem 16 if the area of the face of the piston is $2$ square inches.

## Hint

Work is $\int p\,dv$; the gas, its volumes, and its pressures are unchanged by the piston area.

## Solution

The work done on the gas depends only on the pressure-volume process, $W = \int_2^{16}p\,dv$, not on the piston area (the area changes the force and the displacement oppositely: force $= pA$, displacement $= dv/A$). Hence the answer is the same as in Problem 16,
$$W = \boxed{1600\left(2^{6/5} - 1\right)} \approx 2075.8 \text{ in-lb} \approx 173 \text{ ft-lb}.$$

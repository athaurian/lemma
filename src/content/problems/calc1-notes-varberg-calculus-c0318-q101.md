---
id: "calc1-notes-varberg-calculus-c0318-q101"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals 5.7 - Sample Test Problems"
paper_slug: "varberg-calculus-5-7-sample-test"
question_number: 20
question_label: "20"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0318-q101.py"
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

20. If $f(x) = 3x^2\sqrt{2x^3-4}$, find the average value of $f$ on $[2,5]$.

## Hint

Average value is $\frac{1}{b-a}\int_a^b f(x)\,dx$; substitute $u=2x^3-4$.

## Solution

$$\frac{1}{5-2}\int_2^5 3x^2\sqrt{2x^3-4}\,dx = \frac13\left[\frac13(2x^3-4)^{3/2}\right]_2^5 = \frac19\left(246^{3/2}-12^{3/2}\right) = \boxed{\frac{82\sqrt{246}-8\sqrt3}{3}} \approx 424.09.$$

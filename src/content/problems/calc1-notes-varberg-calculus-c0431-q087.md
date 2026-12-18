---
id: "calc1-notes-varberg-calculus-c0431-q087"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 87
question_label: "Problem Set 8.2 #45"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q087.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 440)"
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

For $k\ge 0$, find

$$\lim_{n\to\infty}\frac{1^k+2^k+\cdots+n^k}{n^{k+1}}.$$

Hint: Though this has the $\infty/\infty$ form, l'Hôpital's Rule is not helpful. Think of a Riemann sum.

## Hint

Divide numerator and denominator by $n^{k+1}$ to recognize a Riemann sum for $\int_0^1 x^k\,dx$.

## Solution

Write

$$\frac{1^k+2^k+\cdots+n^k}{n^{k+1}}=\frac{1}{n}\sum_{i=1}^{n}\left(\frac{i}{n}\right)^k.$$

This is a right-endpoint Riemann sum for $\displaystyle\int_0^1 x^k\,dx$ on $n$ equal subintervals. Since $x^k$ is continuous on $[0,1]$,

$$\lim_{n\to\infty}\frac{1^k+2^k+\cdots+n^k}{n^{k+1}}=\int_0^1 x^k\,dx=\boxed{\frac{1}{k+1}}.$$

---
id: "calc1-notes-varberg-calculus-c0318-q121"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals 5.7 - Sample Test Problems"
paper_slug: "varberg-calculus-5-7-sample-test"
question_number: 40
question_label: "40"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0318-q121.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 326)"
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

40. How large must $n$ be for the Parabolic Rule in order to approximate $\int_0^4\frac{1}{1+2x}\,dx$ with an error no larger than $0.0001$?

## Hint

Use $|E_n|\le\frac{(b-a)^5}{180n^4}\max|f^{(4)}|$ with maximum $384$.

## Solution

$$\frac{1024\cdot 384}{180n^4}\le 0.0001 \Rightarrow n^4 \ge 21{,}845{,}333 \Rightarrow n \ge 68.35,$$

so the smallest even $n$ is $\boxed{70}$.

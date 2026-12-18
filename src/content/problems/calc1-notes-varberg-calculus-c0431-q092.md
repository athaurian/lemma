---
id: "calc1-notes-varberg-calculus-c0431-q092"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 92
question_label: "Problem Set 8.3 #1"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q092.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 448)"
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

Evaluate the improper integral or show that it diverges.

$$\int_{100}^{\infty} e^x\,dx$$

## Hint

The integrand grows without bound, so the area is infinite.

## Solution

$$\int_{100}^{b} e^x\,dx=e^b-e^{100}\longrightarrow \boxed{\infty} \quad (b\to\infty).$$

The integral diverges.

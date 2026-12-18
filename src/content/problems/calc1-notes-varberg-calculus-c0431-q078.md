---
id: "calc1-notes-varberg-calculus-c0431-q078"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 78
question_label: "Problem Set 8.2 #36"
points: null
language: "en"
topics:
  - "limits-and-continuity"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q078.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 439)"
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

$$\lim_{x \to \infty} \left[\ln(x+1) - \ln(x-1)\right]$$

## Hint

Combine the logarithms: $\ln\dfrac{x+1}{x-1}$.

## Solution

$$\ln(x+1)-\ln(x-1)=\ln\frac{x+1}{x-1}.$$

Since $\dfrac{x+1}{x-1}\to 1$ and $\ln$ is continuous at 1,

$$\lim_{x\to\infty}\left[\ln(x+1)-\ln(x-1)\right]=\ln 1=\boxed{0}.$$

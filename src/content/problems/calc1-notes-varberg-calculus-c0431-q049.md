---
id: "calc1-notes-varberg-calculus-c0431-q049"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 49
question_label: "Problem Set 8.2 #7"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q049.py"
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

$$\lim_{x \to \infty} \frac{\ln(\ln x^{1000})}{\ln x}$$

## Hint

$\ln x^{1000}=1000\ln x$, so the numerator is $\ln 1000 + \ln(\ln x)$.

## Solution

Since $\ln x^{1000}=1000\ln x$,

$$\frac{\ln(\ln x^{1000})}{\ln x}=\frac{\ln 1000+\ln(\ln x)}{\ln x}\longrightarrow 0,$$

because $\ln(\ln x)/\ln x\to 0$ as $x\to\infty$. Hence the limit is $\boxed{0}$.

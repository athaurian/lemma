---
id: "calc1-notes-varberg-calculus-c0431-q153"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 153
question_label: "Problem Set 8.4 #19"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q153.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 452)"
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

$$\int_0^{\pi/4} \tan 2x\,dx$$

## Hint

$\tan 2x$ is infinite at $x=\pi/4$.

## Solution

An antiderivative is $-\dfrac12\ln|\cos 2x|$. As $x\to(\pi/4)^-$, $\cos 2x\to 0^+$, so

$$\int_0^{\pi/4}\tan 2x\,dx=\left[-\frac12\ln|\cos 2x|\right]_0^{\pi/4}=\boxed{\infty}.$$

The integral diverges.

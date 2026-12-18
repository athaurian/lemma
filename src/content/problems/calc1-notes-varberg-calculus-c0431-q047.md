---
id: "calc1-notes-varberg-calculus-c0431-q047"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 47
question_label: "Problem Set 8.2 #5"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q047.py"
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

$$\lim_{x \to \pi/2^+} \frac{3\sec x + 5}{\tan x}$$

## Hint

Rewrite in terms of $\sin x$ and $\cos x$: $(3/\cos x + 5)/(\sin x/\cos x)$.

## Solution

Multiply numerator and denominator by $\cos x$:

$$\frac{3\sec x+5}{\tan x}=\frac{3+5\cos x}{\sin x}.$$

As $x\to\pi/2$, $\cos x\to 0$ and $\sin x\to 1$, so

$$\lim_{x\to\pi/2^+}\frac{3\sec x+5}{\tan x}=\boxed{3}.$$

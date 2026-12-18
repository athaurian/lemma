---
id: "calc1-notes-varberg-calculus-c0431-q255"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 255
question_label: "Problem Set 8.5 Sample Test #38"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q255.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 454)"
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

$$\int_{\pi/3}^{\pi/2}\frac{\tan x}{(\ln\cos x)^2}\,dx$$

## Hint

Substitute $u=\ln\cos x$, $du=-\tan x\,dx$.

## Solution

With $u=\ln\cos x$, $du=-\tan x\,dx$:

$$\int\frac{\tan x}{(\ln\cos x)^2}dx=-\int\frac{du}{u^2}=\frac1u=\frac{1}{\ln\cos x}.$$

Hence

$$\int_{\pi/3}^{\pi/2}\frac{\tan x}{(\ln\cos x)^2}dx=\lim_{x\to\pi/2^-}\frac{1}{\ln\cos x}-\frac{1}{\ln(1/2)}=0+\frac{1}{\ln2}=\boxed{\frac{1}{\ln 2}}.$$

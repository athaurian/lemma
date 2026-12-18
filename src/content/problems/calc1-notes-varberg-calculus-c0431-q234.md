---
id: "calc1-notes-varberg-calculus-c0431-q234"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 234
question_label: "Problem Set 8.5 Sample Test #17"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q234.py"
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

$$\lim_{x\to\pi/2^-}(\sin x)^{\tan x}$$

## Hint

This is a $1^\infty$ form. Take logarithms: $\ln y=\tan x\,\ln(\sin x)$.

## Solution

Let $y=(\sin x)^{\tan x}$, so $\ln y=\tan x\,\ln(\sin x)$. Near $\pi/2$, with $u=x-\pi/2$: $\tan x\sim-1/u$ and $\ln(\sin x)\sim\ln(1-u^2/2)\sim -u^2/2$. Thus $\ln y\sim(-1/u)(-u^2/2)=u/2\to0$, so

$$\lim_{x\to\pi/2^-}(\sin x)^{\tan x}=e^0=\boxed{1}.$$

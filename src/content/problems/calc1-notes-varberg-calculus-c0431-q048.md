---
id: "calc1-notes-varberg-calculus-c0431-q048"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 48
question_label: "Problem Set 8.2 #6"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q048.py"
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

$$\lim_{x \to 0^+} \frac{\ln(\sin^2 x)}{3\ln(\tan x)}$$

## Hint

Write $\ln(\sin^2 x)=2\ln(\sin x)$ and $\ln(\tan x)=\ln(\sin x)-\ln(\cos x)$.

## Solution

The form is $\infty/\infty$ (both logarithms tend to $-\infty$). Write

$$\frac{\ln(\sin^2 x)}{3\ln(\tan x)}=\frac{2\ln(\sin x)}{3(\ln(\sin x)-\ln(\cos x))}=\frac{2}{3\left(1-\dfrac{\ln(\cos x)}{\ln(\sin x)}\right)}.$$

Since $\ln(\cos x)\to 0$ and $\ln(\sin x)\to -\infty$, the ratio $\ln(\cos x)/\ln(\sin x)\to 0$. Hence the limit is $\boxed{\dfrac{2}{3}}$.

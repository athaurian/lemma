---
id: "calc1-notes-varberg-calculus-c0431-q026"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 26
question_label: "Problem Set 8.1 #26"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q026.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 434)"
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

$$\lim_{x \to 0} \frac{x^2 \sin(1/x)}{\tan x}$$

Hint: Begin by deciding why l'Hôpital's Rule is not applicable. Then find the limit by other means.

## Hint

After differentiating, the quotient has no limit because of the oscillating term $\cos(1/x)$; instead use $|\sin(1/x)|\le 1$ and $\tan x \sim x$.

## Solution

Applying l'Hôpital's Rule would give a numerator containing $2x\sin(1/x)-\cos(1/x)$, and $\cos(1/x)$ has no limit as $x\to 0$, so the rule is not applicable.

Instead bound the quotient. For small $x\neq 0$,

$$\left|\frac{x^2\sin(1/x)}{\tan x}\right|\le \frac{x^2}{|\tan x|}=|x|\cdot\left|\frac{x}{\tan x}\right|.$$

Since $\dfrac{x}{\tan x}\to 1$ and $|x|\to 0$, the squeeze theorem gives

$$\lim_{x\to 0}\frac{x^2\sin(1/x)}{\tan x}=\boxed{0}.$$

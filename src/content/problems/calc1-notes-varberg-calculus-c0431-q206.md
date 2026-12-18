---
id: "calc1-notes-varberg-calculus-c0431-q206"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 206
question_label: "Problem Set 8.5 Concepts Test #14"
points: null
language: "en"
topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "T"
verification: "self-derived"
verification_script: null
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

Respond with true or false: If $f(x)\neq0$ for $x\neq a$ and $\lim_{x\to a}f(x)=0$, then $\lim_{x\to a}[1+f(x)]^{1/f(x)}=e$.

## Hint

This is the standard limit $(1+u)^{1/u}\to e$ as $u\to0$.

## Solution

**True.** With $u=f(x)\to0$ ($u\neq0$), $\lim_{u\to0}(1+u)^{1/u}=e$: taking logarithms, $\dfrac{\ln(1+u)}{u}\to1$.

---
id: "calc1-notes-varberg-calculus-c0431-q173"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 173
question_label: "Problem Set 8.4 #39"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "self-derived"
verification_script: null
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

If $\lim_{x\to0^+} f(x)=\infty$, we define

$$\int_0^{\infty} f(x)\,dx=\lim_{c\to0^+}\int_c^1 f(x)\,dx+\lim_{b\to\infty}\int_1^b f(x)\,dx,$$

provided both limits exist. Otherwise, we say that $\int_0^{\infty} f(x)\,dx$ diverges. Show that $\displaystyle\int_0^{\infty}\frac{dx}{x^p}$ diverges for all $p$.

## Hint

For $p<1$ the part at infinity diverges; for $p\ge1$ the part near 0 diverges.

## Solution

Case $p<1$: $\int_1^b x^{-p}dx=\dfrac{b^{1-p}-1}{1-p}\to\infty$, so the integral at infinity diverges. Case $p=1$: $\int_1^b\dfrac{dx}{x}=\ln b\to\infty$, diverges. Case $p>1$: $\int_c^1 x^{-p}dx=\dfrac{1-c^{1-p}}{p-1}\to\infty$ as $c\to0^+$ (since $1-p<0$), so the part near 0 diverges. Case $p=1$ near 0: $\int_c^1\dfrac{dx}{x}=-\ln c\to\infty$. Hence for every $p$ at least one of the two limits is infinite, and the integral diverges.

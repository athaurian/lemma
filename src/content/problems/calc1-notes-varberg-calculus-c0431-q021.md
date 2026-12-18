---
id: "calc1-notes-varberg-calculus-c0431-q021"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 21
question_label: "Problem Set 8.1 #21"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 3
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q021.py"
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

$$\lim_{x \to 0^+} \frac{1 - \cos x - x\sin x}{2 - 2\cos x - \sin^2 x}$$

## Hint

The form is $0/0$. Expand numerator and denominator to leading order: the numerator is $\sim -x^2/2$ and the denominator is $\sim x^4/4$.

## Solution

Using $\cos x = 1 - x^2/2 + x^4/24 + O(x^6)$ and $\sin x = x - x^3/6 + O(x^5)$:

$$1-\cos x - x\sin x = -\frac{x^2}{2}+\frac{x^4}{8}+O(x^6),$$

$$2-2\cos x - \sin^2 x = 2-2\left(1-\frac{x^2}{2}+\frac{x^4}{24}\right)-\left(x^2-\frac{x^4}{3}\right)+O(x^6)=\frac{x^4}{4}+O(x^6).$$

Hence the quotient is $\sim \dfrac{-x^2/2}{x^4/4}=-\dfrac{2}{x^2}$, so

$$\lim_{x\to 0^+}\frac{1-\cos x-x\sin x}{2-2\cos x-\sin^2 x}=\boxed{-\infty}.$$

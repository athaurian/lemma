---
id: "calc1-notes-varberg-calculus-c0431-q012"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 12
question_label: "Problem Set 8.1 #12"
points: null
language: "en"
topics:
  - "limits-and-continuity"
  - "derivative-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q012.py"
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

$$\lim_{x \to 0^+} \frac{7^{1/x} - 1}{2^{1/x} - 1}$$

## Hint

Both terms tend to infinity, so the form is $\infty/\infty$. Apply l'Hôpital's Rule, or substitute $u = 1/x$.

## Solution

The form is $\infty/\infty$. With $u=1/x\to\infty$,

$$\frac{7^u-1}{2^u-1}=\frac{7^u(1-7^{-u})}{2^u(1-2^{-u})}=\left(\frac{7}{2}\right)^u\frac{1-7^{-u}}{1-2^{-u}}.$$

Since $(7/2)^u\to\infty$ and the second factor tends to 1,

$$\lim_{x\to 0^+}\frac{7^{1/x}-1}{2^{1/x}-1}=\boxed{\infty}.$$

---
id: "calc1-notes-varberg-calculus-c0268-q301"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 50
question_label: "50"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q301.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 312 / book p. 307)"
references:
  - kind: problem
    label: Problem 49
    id: calc1-notes-varberg-calculus-c0268-q300

---

## Problem

Use the result in Problem 49 to calculate

$$\int_2^{2+\pi/2}|\sin 2x|\,dx.$$

## Hint

$|\sin 2x|$ has period $\frac{\pi}{2}$ and $\int_0^{\pi/2}\sin 2x\,dx = 1$.

## Solution

$$\int_2^{2+\pi/2}|\sin 2x|dx = \int_0^{\pi/2}|\sin 2x|dx = \int_0^{\pi/2}\sin 2x\,dx = \left[-\frac{\cos 2x}{2}\right]_0^{\pi/2} = \boxed{1}.$$

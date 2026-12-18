---
id: "calc1-notes-varberg-calculus-c0428-q29"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Review & Preview Problems"
paper_slug: "calc1-notes-varberg-calculus-c0428"
question_number: 19
question_label: "Review & Preview Problem 19"
points: null
language: "en"
topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0428-q29.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 429)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "PDF page 429 is printed page 424."
  - "The book prints no answer key for the review problems, so the limit was checked with SymPy."
---

## Problem

Plot a graph of $y = x^{10}e^{-x}$ over some domain that allows you to make a conjecture about $\lim_{x\to\infty} x^{10}e^{-x}$.

## Hint

Use a window wide enough to see the single large hump, for example $0 \le x \le 30$, and note that the polynomial factor is eventually overwhelmed by $e^x$.

## Solution

On $[0,30]$ the graph rises to a maximum at $x=10$ (since $y' = x^9(10-x)e^{-x}$), where $y = 10^{10}e^{-10}\approx 4.54\times10^{5}$, and then falls: at $x=30$, $y = 30^{10}e^{-30}\approx 55.3$. The decay continues, suggesting
$$\lim_{x\to\infty} x^{10}e^{-x} = \boxed{0}.$$
Indeed, l'Hôpital's Rule applied ten times to $x^{10}/e^x$ reduces the numerator to the constant $10!$, so the limit is $10!/e^x \to 0$. More generally, $e^x$ grows faster than any polynomial.

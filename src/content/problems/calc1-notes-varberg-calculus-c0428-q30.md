---
id: "calc1-notes-varberg-calculus-c0428-q30"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Review & Preview Problems"
paper_slug: "calc1-notes-varberg-calculus-c0428"
question_number: 20
question_label: "Review & Preview Problem 20"
points: null
language: "en"
topics:
  - "limits-and-continuity"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 429)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "PDF page 429 is printed page 424."
---

## Problem

Experiment with several positive integers $n$ and make a conjecture about $\lim_{x\to\infty} x^{n}e^{-x}$.

## Hint

Compute the limit for $n=1,2,3,\dots$ and look for a pattern. The key fact is that $e^x$ outgrows every power of $x$.

## Solution

For $n=1,2,3,4$ the previous problems give $0$, and repeating l'Hôpital's Rule $n$ times reduces $x^n/e^x$ to $n!/e^x$. The conjecture is
$$\lim_{x\to\infty} x^{n}e^{-x} = \boxed{0} \qquad \text{for every positive integer } n.$$
Proof: for $x \ge 0$, the exponential series gives $e^x \ge \dfrac{x^{n+1}}{(n+1)!}$. Hence
$$0 \le x^n e^{-x} \le \frac{x^n (n+1)!}{x^{n+1}} = \frac{(n+1)!}{x}.$$
The right side tends to $0$ as $x\to\infty$, so by the Squeeze Theorem the limit is $0$.

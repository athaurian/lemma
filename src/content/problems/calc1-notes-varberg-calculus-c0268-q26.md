---
id: "calc1-notes-varberg-calculus-c0268-q26"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.1"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps51"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 275 / book p. 270)"
---

## Problem

Prove the following formula for a geometric sum:

$$\sum_{k=0}^{n} ar^k = a+ar+ar^2+\dots+ar^n = \frac{a-ar^{n+1}}{1-r} \qquad (r \neq 1)$$

Hint: Let $S = a+ar+\dots+ar^n$. Simplify $S-rS$ and solve for $S$.

## Hint

Subtract $rS$ from $S$ and observe that all intermediate terms cancel.

## Solution

Let $S = a+ar+ar^2+\dots+ar^n$. Then

$$rS = ar+ar^2+\dots+ar^n+ar^{n+1}.$$

Subtracting term by term, every term from $ar$ to $ar^n$ cancels:

$$S-rS = a-ar^{n+1}.$$

Since $r \neq 1$, divide by $1-r$:

$$S = \frac{a-ar^{n+1}}{1-r}.$$

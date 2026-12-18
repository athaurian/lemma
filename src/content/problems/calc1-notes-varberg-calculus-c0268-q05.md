---
id: "calc1-notes-varberg-calculus-c0268-q05"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.1"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps51"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
rubric_typo_suspected: true
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 275 / book p. 270)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 809, answers to odd-numbered problems)"
audit_notes:
  - "The printed answer key (85/2) does not match any reading of the sum that is consistent with the span dump. The statement is transcribed as printed, digit by digit."
---

## Problem

Find the value of the indicated sum.

$$\sum_{m=1}^{8}(-1)^m 2^m - 2$$

## Hint

Split the sum into the geometric part $\sum(-2)^m$ and the constant part.

## Solution

Because $(-1)^m 2^m = (-2)^m$,

$$\sum_{m=1}^{8}\left((-2)^m - 2\right) = \sum_{m=1}^{8}(-2)^m - 16.$$

The geometric sum is $\sum_{m=1}^{8}(-2)^m = \frac{(-2)\left(1-(-2)^{8}\right)}{1-(-2)} = \frac{(-2)(1-256)}{3} = 170$, so the total is $170-16 = \boxed{154}$.

## Rubric Notes

Official answer key: $\frac{85}{2}$.

[Verification Note: the key gives $\frac{85}{2}$, which disagrees with the value $154$ computed from the sum as transcribed. The glyphs were checked against the span dump; the discrepancy is unresolved because the source line is ambiguous without the printed page image.]

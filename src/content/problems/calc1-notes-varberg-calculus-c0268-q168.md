---
id: "calc1-notes-varberg-calculus-c0268-q168"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.3"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps53"
question_number: 63
question_label: "63"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 296 / book p. 291)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 809, answers to odd-numbered problems)"
---

## Problem

Let $f$ be continuous on $[a,b]$ and thus integrable there. Show that

$$\left|\int_a^b f(x)\,dx\right| \le \int_a^b |f(x)|\,dx.$$

Hint: $-|f(x)| \le f(x) \le |f(x)|$, use Theorem B.

## Hint

Apply the Comparison Property to $-|f| \le f \le |f|$.

## Solution

Because $-|f(x)| \le f(x) \le |f(x)|$ for all $x$, the Comparison Property gives

$$-\int_a^b |f(x)|\,dx \le \int_a^b f(x)\,dx \le \int_a^b |f(x)|\,dx.$$

This double inequality says exactly that $\left|\int_a^b f(x)\,dx\right| \le \int_a^b |f(x)|\,dx$.

## Rubric Notes

Official answer key: the inequality $\left|\int_a^b f\right| \le \int_a^b |f|$.

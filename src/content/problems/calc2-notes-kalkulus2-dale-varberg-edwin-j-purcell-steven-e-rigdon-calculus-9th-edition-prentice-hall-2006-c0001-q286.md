---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q286"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "derivative-and-integral-review"
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 42)"
rubric_files: []
has_diagram: false
---

## Problem

Which of the following determine a function $f$ with formula $y = f(x)$? For those that do, find $f(x)$. Hint: Solve for $y$ in terms of $x$ and note that the definition of a function requires a single $y$ for each $x$.

- (a) $x^{2} + y^{2} = 1$
- (b) $xy + y + x = 1$, $x \neq -1$
- (c) $x = \sqrt{2y + 1}$
- (d) $x = \frac{y}{y + 1}$

## Hint

Solve each relation for $y$ and check whether every admissible $x$ gives exactly one value of $y$.

## Solution

- (a) From $y^{2} = 1 - x^{2}$ we get $y = \pm\sqrt{1 - x^{2}}$. For $-1 < x < 1$ there are two values of $y$ (the upper and lower semicircles), which rules out a function.
- (b) $y(x + 1) = 1 - x$ gives $y = \frac{1 - x}{x + 1}$. This is single-valued for $x \neq -1$, so $f(x) = \frac{1 - x}{x + 1}$ with domain $x \neq -1$.
- (c) Squaring gives $x^{2} = 2y + 1$, hence $y = \frac{x^{2} - 1}{2}$. The original relation forces $x \ge 0$ (and then $y \ge -\frac{1}{2}$), and the formula is single-valued, so $f(x) = \frac{x^{2} - 1}{2}$ with domain $x \ge 0$.
- (d) $x(y + 1) = y$ expands to $xy + x = y$ and $y(x - 1) = -x$, giving $y = \frac{x}{1 - x}$. This is single-valued for $x \neq 1$, so $f(x) = \frac{x}{1 - x}$ with domain $x \neq 1$.

Thus (b), (c), and (d) determine functions, while (a) does not.

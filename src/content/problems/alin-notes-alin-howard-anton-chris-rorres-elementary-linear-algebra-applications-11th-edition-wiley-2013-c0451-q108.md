---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q108"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex82"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q108.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 478 / book p. 464)"
rubric_files: []
has_diagram: false
---

## Problem

Show that the linear transformation $T : P_2 \to \mathbb{R}^2$ defined by $T(p(x)) = (p(-1), p(1))$ is not one-to-one by finding a nonzero polynomial that maps into $0 = (0, 0)$. Do you think that this transformation is onto?

## Hint

Look for a nonzero polynomial of degree at most 2 that vanishes at both $x = -1$ and $x = 1$, such as $(x + 1)(x - 1)$. For the onto question, count dimensions or solve for a polynomial with prescribed values at $-1$ and $1$.

## Solution

The polynomial $p(x) = x^2 - 1$ is nonzero, yet $p(-1) = 0$ and $p(1) = 0$, so $T(p) = (0, 0)$. A linear transformation with a nonzero vector in its kernel is not one-to-one.

$T$ is onto. Given $(a, b)$ in $\mathbb{R}^2$, take $p(x) = c_0 + c_1x$ with $p(-1) = c_0 - c_1 = a$ and $p(1) = c_0 + c_1 = b$. Solving, $c_0 = (a + b)/2$ and $c_1 = (b - a)/2$, so $T(c_0 + c_1x) = (a, b)$.

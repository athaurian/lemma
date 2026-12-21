---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q190"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.3 (Spanning Sets)"
paper_slug: "alin-anton-12e-es43"
question_number: 190
question_label: "14"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 241)"
rubric_files: []
has_diagram: false
---

## Problem

Let $f = \cos^2 x$ and $g = \sin^2 x$. Which of the following lie in the space spanned by $f$ and $g$?

(a) $\cos 2x$

(b) $3 + x^2$

(c) $1$

(d) $\sin x$

(e) $0$

## Hint

Every vector in the span has the form $a\cos^2 x + b\sin^2 x$, hence is periodic and bounded. Use identities for the ones that do lie in the span.

## Solution

(a) $\cos 2x = \cos^2 x - \sin^2 x = f - g$, so it lies in the span.

(b) $3 + x^2$ does not: $a\cos^2 x + b\sin^2 x = a + (b - a)\sin^2 x$ is bounded and periodic, while $3 + x^2$ is neither.

(c) $1 = f + g$, so it lies in the span.

(d) $\sin x$ does not: if $\sin x = a\cos^2 x + b\sin^2 x$, then $x = 0$ gives $a = 0$ and $x = \pi/2$ gives $b = 1$, but at $x = \pi/4$ the left side is $\tfrac{\sqrt{2}}{2}$ while the right side is $\tfrac{1}{2}$.

(e) $0 = 0f + 0g$, so it lies in the span.

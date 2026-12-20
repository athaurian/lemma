---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q59"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch1sup"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q59.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 116)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) Find values of $a$, $b$, and $c$ such that the graph of $p(x) = ax^2 + bx + c$ passes through the point $(-1, 0)$ and has a horizontal tangent at $(2, 9)$.

## Hint

Translate the two conditions into equations: $p(-1) = 0$, $p(2) = 9$, and $p'(2) = 0$.

## Solution

The graph passes through $(-1, 0)$ and $(2, 9)$, and the tangent is horizontal at $x = 2$, so

$$\begin{aligned} a - b + c &= 0 \\ 4a + 2b + c &= 9 \\ 4a + b &= 0 \end{aligned}$$

where the last equation is $p'(2) = 0$ for $p'(x) = 2ax + b$.

The last equation gives $b = -4a$. Then the first equation gives $c = -a + b = -5a$, and the second becomes $4a - 8a - 5a = 9$, so $-9a = 9$ and $a = -1$. Hence $b = 4$ and $c = 5$.

The polynomial is $p(x) = -x^2 + 4x + 5$. Indeed $p(-1) = 0$, $p(2) = 9$, and $p'(2) = -4 + 4 = 0$.
